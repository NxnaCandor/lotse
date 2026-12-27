// Zyklusrechnung. Läuft im Browser und auf dem Server, ohne Abhängigkeiten.
// Alle Daten sind Kalendertage als "JJJJ-MM-TT".

export const num = d => Math.round(Date.parse(d + 'T00:00:00Z') / 864e5);
export const iso = n => new Date(n * 864e5).toISOString().slice(0, 10);
export const addDays = (d, n) => iso(num(d) + n);
export const isDate = d => /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(num(d)) && iso(num(d)) === d;

// Kalendertag und Stunde an einem Ort, z. B. "Europe/Berlin"
export function localDay(now, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23'
  }).formatToParts(new Date(now)).map(x => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, hour: +p.hour };
}

// Nach so vielen Tagen ohne neue Eintragung macht die App keine Aussage mehr.
export const STALE = 10;
// Eisprung bis nächste Periode: im Mittel 12,4 Tage (Bull et al. 2019, 612.613 Zyklen)
const LUTEAL = 13;

const gaps = starts => {
  const s = [...starts].sort(), g = [];
  for (let i = 1; i < s.length; i++) {
    const d = num(s[i]) - num(s[i - 1]);
    if (d >= 18 && d <= 50) g.push(d);          // sonst vermutlich eine vergessene Eintragung
  }
  return g.slice(-6);
};

// Eigene Messwerte schlagen die Schätzung, sobald zwei Abstände vorliegen.
export function cycleLength(data) {
  const g = gaps(data.starts || []);
  return g.length >= 2 ? Math.round(g.reduce((a, b) => a + b, 0) / g.length) : data.length || 28;
}
export function varies(data) {
  const g = gaps(data.starts || []);
  return g.length >= 2 && Math.max(...g) - Math.min(...g) > 7;
}

export function phaseOfDay(data, day, L = cycleLength(data)) {
  if (day <= data.period) return 'periode';
  if (day > L - data.lead) return 'vor';
  if (data.hormones === 'pause') return 'gleich';
  const ov = L - LUTEAL;
  if (day < ov - 3) return 'aufbau';
  if (day <= ov + 1) return 'mitte';
  return 'ruhig';
}

export function status(data, today) {
  if (data.hormones === 'dauer') return { phase: 'gleich', day: null };
  const last = (data.starts || []).filter(s => s <= today).sort().pop();
  if (!last) return { phase: null, day: null };
  const day = num(today) - num(last) + 1, L = cycleLength(data);
  if (day > L + STALE) return { phase: null, day, L, late: day - L };
  // Ist die Periode über der Zeit, bleibt es bei der letzten Phase vor den Tagen.
  const phase = day > L ? (data.lead ? 'vor' : phaseOfDay(data, L, L)) : phaseOfDay(data, day, L);
  return { phase, day, L, late: Math.max(0, day - L), last };
}

// Der Zyklus als Abfolge [{phase, from, len}], from = Zyklustag
export function segments(data) {
  const L = cycleLength(data), out = [];
  for (let d = 1; d <= L; d++) {
    const p = phaseOfDay(data, d, L), l = out[out.length - 1];
    if (l && l.phase === p) l.len++; else out.push({ phase: p, from: d, len: 1 });
  }
  return out;
}

// Die nächsten Phasenwechsel. Über der Zeit gibt es keine Vorhersage.
export function forecast(data, today, n = 4) {
  const s = status(data, today);
  if (!s.phase || !s.day || s.late) return [];
  const out = []; let prev = s.phase;
  for (let i = 1; i <= s.L && out.length < n; i++) {
    const p = phaseOfDay(data, ((s.day - 1 + i) % s.L) + 1, s.L);
    if (p !== prev) out.push({ phase: p, date: addDays(today, i) });
    prev = p;
  }
  return out;
}
