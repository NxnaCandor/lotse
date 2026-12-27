// Verbindung zum Server oder, ohne Server, die Vorschau mit Beispieldaten im Browser.
import { API_URL } from './config.js';
import { createApi, runPush, newCode, hash } from './api.js';
import { memoryDb } from './memory.js';
import { addDays } from './core.js';

export const DEMO = !API_URL;
const ls = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { /* ohne Speicher läuft es für diese Sitzung */ } } };
export const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Berlin';
const localToday = () => { const d = new Date(); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };

export let call;
export const session = {
  get: () => ls.get('lotse'), set: v => ls.set('lotse', v)
};

export let demo = null;
if (!DEMO) {
  call = async (action, body = {}) => {
    let r;
    try { r = await fetch(API_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, tz, ...body }) }); }
    catch { throw Object.assign(new Error('Keine Verbindung. Versuch es gleich noch einmal.'), { offline: true }); }
    const j = await r.json().catch(() => ({ error: 'Unerwartete Antwort vom Server.' }));
    if (!r.ok) throw Object.assign(new Error(j.error), { status: r.status });
    return j;
  };
} else {
  const KEY = 'lotse-demo-1';
  async function seed() {
    const t = localToday(), at = n => new Date(Date.now() - n * 864e5).toISOString();
    const him = newCode(), lena = newCode(), mia = newCode();
    const starts = (first, ...gaps) => gaps.reduce((a, g) => [...a, addDays(a[a.length - 1], -g)], [addDays(t, -first)]).sort();
    const base = { invite_hash: null, consent_at: at(90), ended: false };
    return { offset: 0, host: him, guests: { p1: lena, p2: mia }, tables: {
      hosts: [{ id: 'h', token_hash: await hash(him), name: 'Tom', tz, discreet: false, subs: [{ endpoint: 'demo' }], created_at: at(90) }],
      profiles: [
        { ...base, id: 'p1', host_id: 'h', label: 'Lena', relation: 'zusammen', guest_hash: await hash(lena), last_phase: 'vor', created_at: at(90),
          data: { starts: starts(24, 28, 29, 28), length: 28, period: 5, lead: 6, hormones: 'nein', showDates: true, paused: false,
            ratings: { reiz: 8, traurig: 6, spannen: 5, schlaf: 6, hunger: 9, kopf: 3, krampf: 7, matt: 6, ruhe: 4, aktiv: 8, lust: 7, ziehen: 2 },
            crave: ['schoko', 'obst'], help: ['waerme', 'umarmung', 'serie', 'haushalt'], nogo: ['tage', 'beruhig'],
            like: 'Einfach Tee hinstellen und kurz den Rücken kraulen.', avoid: 'Fragen, was es zu essen gibt.' } },
        { ...base, id: 'p2', host_id: 'h', label: 'Mia', relation: 'freundin', guest_hash: await hash(mia), last_phase: 'mitte', created_at: at(60),
          data: { starts: starts(15, 30, 31), length: 30, period: 4, lead: 4, hormones: 'nein', showDates: false, paused: false,
            ratings: { reiz: 3, traurig: 7, spannen: 3, schlaf: 5, hunger: 5, kopf: 7, krampf: 4, matt: 5, ruhe: 8, aktiv: 9, ziehen: 2 },
            crave: ['salzig'], help: ['spazieren', 'reden'], nogo: ['ratschlag'], like: '', avoid: '' } }],
      praise: [
        { id: 'a', profile_id: 'p1', phase: 'vor', kinds: ['sorgen', 'raum'], note: 'Die Schokolade stand schon da, bevor ich gefragt habe. Und du hast mich einfach in Ruhe gelassen.', seen: false, pushed: true, created_at: at(1) },
        { id: 'b', profile_id: 'p1', phase: 'periode', kinds: ['packen'], note: 'Danke für die Küche!', seen: true, pushed: true, created_at: at(23) },
        { id: 'c', profile_id: 'p2', phase: 'vor', kinds: ['hoeren'], note: '', seen: true, pushed: true, created_at: at(16) }]
    } };
  }
  let s, api, db;
  const save = () => ls.set(KEY, s);
  const now = () => Date.now() + s.offset * 864e5;
  const open = () => { db = memoryDb(s.tables, save); api = createApi(db, now); };
  const boot = (async () => { s = ls.get(KEY) || await seed(); open(); save(); })();
  call = async (action, body = {}) => {
    await boot;
    const r = await api(action, { tz, ...body });
    if (action === 'guest.accept') { s.guests[db.tables.profiles.find(p => !Object.hasOwn(s.guests, p.id) && p.data)?.id] = r.token; save(); }
    return r;
  };
  demo = {
    ready: boot,
    host: () => s.host, guests: () => s.guests, offset: () => s.offset,
    async nextDay(n, onPush) {
      s.offset += n; save();
      const noon = Math.floor(now() / 864e5) * 864e5 + 11 * 36e5;
      await runPush(db, async (_, m) => onPush(m), noon);
    },
    async reset() { s = await seed(); open(); save(); }
  };
}
