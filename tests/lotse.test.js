import test from 'node:test';
import assert from 'node:assert/strict';
import { status, segments, forecast, cycleLength, addDays, varies } from '../core.js';
import { pickTips, ALL_TIPS, PHASES, RELATIONS, RATING_KEYS, CRAVE, HELP, NOGO } from '../tips.js';
import { createApi, runPush, cleanData, hisView } from '../api.js';
import { memoryDb } from '../memory.js';

const T = '2026-12-27';
const D = (x = {}) => ({ starts: [T], length: 28, period: 5, lead: 5, hormones: 'nein', ratings: {}, crave: [], help: [], nogo: [], like: '', avoid: '', ...x });

test('28-Tage-Zyklus: Phasen liegen richtig', () => {
  assert.deepEqual(segments(D()).map(s => [s.phase, s.from, s.len]),
    [['periode', 1, 5], ['aufbau', 6, 6], ['mitte', 12, 5], ['ruhig', 17, 7], ['vor', 24, 5]]);
});
test('Jede Länge ergibt lückenlose Phasen, die mit der Periode beginnen', () => {
  for (let length = 20; length <= 45; length++) for (const period of [1, 5, 10]) for (const lead of [0, 5, 14]) for (const hormones of ['nein', 'pause']) {
    const s = segments(D({ length, period, lead, hormones }));
    assert.equal(s[0].phase, 'periode');
    assert.equal(s.reduce((a, x) => a + x.len, 0), length);
    if (hormones === 'pause') assert.ok(!s.some(x => x.phase === 'mitte'));
  }
});
test('Eigene Messwerte ersetzen die Schätzung, vergessene Eintragungen zählen nicht', () => {
  assert.equal(cycleLength(D({ starts: ['2026-09-01', '2026-10-01', '2026-10-31'] })), 30);
  assert.equal(cycleLength(D({ starts: ['2026-05-01', '2026-10-01', '2026-10-31'] })), 28);
  assert.equal(varies(D({ starts: ['2026-09-01', '2026-09-25', '2026-10-31'] })), true);
});
test('Über der Zeit: Phase bleibt, danach keine Aussage mehr', () => {
  const at = n => status(D({ starts: [addDays(T, -n + 1)] }), T);
  assert.equal(at(28).phase, 'vor'); assert.equal(at(31).phase, 'vor'); assert.equal(at(38).phase, 'vor'); assert.equal(at(39).phase, null);
  assert.deepEqual(forecast(D({ starts: [addDays(T, -30)] }), T), []);
});
test('Vorhersage nennt die nächsten Wechsel', () => {
  assert.deepEqual(forecast(D(), T).map(f => [f.phase, f.date]),
    [['aufbau', '2027-01-01'], ['mitte', '2027-01-07'], ['ruhig', '2027-01-12'], ['vor', '2027-01-19']]);
});
test('Er erfährt nicht, dass die Periode überfällig ist, und ohne Erlaubnis keine Daten', () => {
  const p = x => ({ id: '1', label: 'Lena', relation: 'zusammen', data: D(x) });
  assert.equal(hisView(p({ showDates: true, starts: [addDays(T, -30)] }), [], T).dates, undefined);
  assert.equal(hisView(p({ showDates: false }), [], T).dates, undefined);
  assert.ok(hisView(p({ showDates: true }), [], T).dates);
  const flat = JSON.stringify(hisView(p({ showDates: false }), [], T));
  assert.ok(!/starts|ratings|\d{4}-\d\d-\d\d/.test(flat));
});
test('Heißhunger führt zum Einkaufstipp mit ihren Vorlieben', () => {
  const tips = pickTips(D({ ratings: { hunger: 9 }, crave: ['schoko', 'obst'] }), 'vor', 'zusammen', 'Lena', T);
  const t = tips.find(t => t.id === 'einkauf');
  assert.match(t.t, /Lieblingsschokolade und frisches Obst/);
  assert.ok(!pickTips(D({ ratings: { hunger: 1 } }), 'vor', 'zusammen', 'Lena', T).some(t => t.id === 'einkauf'));
});
test('Freundinnen: nichts zu Lust, Verhütung, Massage oder Bettruhe', () => {
  const all = Object.fromEntries(RATING_KEYS.map(k => [k, 10]));
  for (let i = 0; i < 30; i++) for (const ph of Object.keys(PHASES)) {
    const tips = pickTips(D({ ratings: all, help: Object.keys(HELP) }), ph, 'freundin', 'Mia', addDays(T, i));
    assert.ok(!tips.some(t => ['lust', 'verhuetung', 'spannen', 'schlaf'].includes(t.id) || /massage|massieren|kuscheln/i.test(t.t + t.s.join())));
  }
});
test('Jede Phase liefert für jede Beziehung und Ausprägung brauchbare Tipps', () => {
  for (const ph of Object.keys(PHASES)) for (const rel of Object.keys(RELATIONS)) for (const v of [0, 1, 5, 10]) {
    const d = D({ ratings: Object.fromEntries(RATING_KEYS.map(k => [k, v])), crave: v > 4 ? Object.keys(CRAVE) : [], nogo: v > 4 ? Object.keys(NOGO) : [] });
    const tips = pickTips(d, ph, rel, 'Lena', T);
    assert.ok(tips.length >= 2, `${ph} ${rel} ${v}: ${tips.length}`);
    for (const t of tips) { assert.ok(!/undefined|null|NaN/.test(t.t + t.y + t.s.join()), t.id); assert.ok(t.s.length >= 2 && t.y.length > 90, `${t.id} ist zu dünn`); }
  }
  assert.equal(new Set(ALL_TIPS.map(t => t.id)).size, ALL_TIPS.length);
});
test('Eingaben werden begrenzt', () => {
  const c = cleanData({ starts: ['2099-01-01', 'x', T, 5], length: 900, ratings: { reiz: 99, fremd: 3 }, crave: ['schoko', '__proto__', 'constructor'], like: 'a'.repeat(999) }, T);
  assert.deepEqual([c.starts, c.length, c.ratings, c.crave, c.like.length, c.showDates], [[T], 45, { reiz: 10 }, ['schoko'], 200, false]);
});

export async function flow(api) {
  const tz = 'Europe/Berlin';
  const { token: him } = await api('host.create', { name: 'Tom', tz });
  const { id, invite } = await api('host.invite', { token: him, label: 'Lena', relation: 'zusammen' });
  assert.equal((await api('host.view', { token: him, tz })).profiles[0].state, 'offen');
  assert.deepEqual(await api('code.check', { code: invite.toLowerCase() }), { kind: 'invite', hostName: 'Tom', relation: 'zusammen' });
  await assert.rejects(api('guest.accept', { invite, data: {}, tz }), /Zustimmung/);
  const today = (await api('host.view', { token: him, tz })).today;
  const { token: her } = await api('guest.accept', { invite, consent: true, data: { starts: [today], ratings: { krampf: 8 } }, tz });
  // Einladung verbraucht, sein Code öffnet ihre Seite nicht
  await assert.rejects(api('guest.accept', { invite, consent: true, data: {}, tz }), /nur einmal/);
  await assert.rejects(api('guest.view', { token: invite, tz }), /nicht bekannt/);
  await assert.rejects(api('guest.view', { token: him, tz }), /nicht bekannt/);
  await assert.rejects(api('host.view', { token: her, tz }), /nicht bekannt/);
  const g = await api('guest.view', { token: her, tz });
  assert.equal(g.status.phase, 'periode');
  await api('guest.save', { token: her, data: { showDates: true }, tz });
  assert.equal((await api('guest.view', { token: her, tz })).data.ratings.krampf, 8);
  await api('guest.praise', { token: her, phase: 'periode', kinds: ['sorgen'], note: 'Danke' });
  let v = await api('host.view', { token: him, tz });
  assert.equal(v.log[0].note, 'Danke'); assert.equal(v.log[0].seen, false); assert.ok(v.profiles[0].dates);
  assert.ok(v.profiles[0].tips.some(t => t.liked));
  await api('host.seen', { token: him });
  assert.equal((await api('guest.view', { token: her, tz })).praise[0].seen, true);
  await api('guest.save', { token: her, data: { paused: true }, tz });
  assert.equal((await api('host.view', { token: him, tz })).profiles[0].state, 'pause');
  // Ein anderer Nutzer kommt nicht an das Profil
  const { token: other } = await api('host.create', { name: 'X', tz });
  await assert.rejects(api('host.remove', { token: other, id }), /nicht gefunden/);
  await api('guest.delete', { token: her });
  v = await api('host.view', { token: him, tz });
  assert.equal(v.profiles[0].state, 'beendet'); assert.equal(v.log.length, 0);
  await assert.rejects(api('guest.view', { token: her, tz }), /nicht bekannt/);
  await assert.rejects(api('host.push', { token: him, subscription: { endpoint: 'https://evil.example/x', keys: { p256dh: 'a', auth: 'b' } } }), /Push/);
  await api('host.delete', { token: him }); await api('host.delete', { token: other });
}
export async function flowHer(api) {
  const tz = 'Europe/Berlin', make = { name: 'Lena', partner: 'Tom', relation: 'zusammen', data: { starts: [], ratings: { hunger: 9 } }, tz };
  await assert.rejects(api('guest.create', make), /Zustimmung/);
  const { token: her } = await api('guest.create', { ...make, consent: true });
  let g = await api('guest.view', { token: her, tz });
  assert.deepEqual([g.hostName, g.linked, g.invited, g.label], ['Tom', false, false, 'Lena']);
  await api('guest.save', { token: her, data: { starts: [g.today] }, tz });
  const old = (await api('guest.invite', { token: her })).invite, { invite } = await api('guest.invite', { token: her });
  await assert.rejects(api('code.check', { code: old }), /nicht gültig/);
  assert.deepEqual(await api('code.check', { code: invite }), { kind: 'partner', label: 'Lena', hostName: 'Tom' });
  // Ihr Link öffnet weder ihre Seite noch den Weg für Frauen
  await assert.rejects(api('guest.view', { token: invite, tz }), /nicht bekannt/);
  await assert.rejects(api('guest.accept', { invite, consent: true, data: {}, tz }), /nicht gültig/);
  const { token: him, id } = await api('host.join', { invite, name: 'Thomas', tz });
  await assert.rejects(api('host.join', { invite, name: 'Fremder', tz }), /nur einmal/);
  assert.equal((await api('host.view', { token: him, tz })).profiles[0].phase, 'periode');
  g = await api('guest.view', { token: her, tz });
  assert.deepEqual([g.hostName, g.linked], ['Thomas', true]);
  await assert.rejects(api('guest.invite', { token: her }), /schon jemand/);
  // Er entfernt das Profil: ihre Angaben bleiben, er sieht nichts mehr
  await api('host.remove', { token: him, id });
  assert.equal((await api('host.view', { token: him, tz })).profiles.length, 0);
  g = await api('guest.view', { token: her, tz });
  assert.deepEqual([g.linked, g.data.ratings.hunger], [false, 9]);
  // Wieder verbinden mit bestehendem Konto, dann trennt sie, dann löscht er sein Konto
  const again = async () => api('host.join', { invite: (await api('guest.invite', { token: her })).invite, token: him, tz });
  assert.equal((await again()).token, null);
  await api('guest.unlink', { token: her });
  assert.equal((await api('host.view', { token: him, tz })).profiles.length, 0);
  await again(); await api('host.delete', { token: him });
  assert.equal((await api('guest.view', { token: her, tz })).data.ratings.hunger, 9);
  await api('guest.delete', { token: her });
  await assert.rejects(api('guest.view', { token: her, tz }), /nicht bekannt/);
}
test('Sie startet, lädt ihn ein und behält ihre Angaben', () => flowHer(createApi(memoryDb())));
test('Ablauf von Einladung bis Löschung', () => flow(createApi(memoryDb())));

test('Push: einmal je Phasenwechsel, nachts still, erloschene Abos fliegen raus', async () => {
  const db = memoryDb(); let now = Date.parse('2026-12-27T10:00:00Z');
  const api = createApi(db, () => now), tz = 'Europe/Berlin', got = [];
  const { token } = await api('host.create', { name: 'Tom', tz });
  const { invite } = await api('host.invite', { token, label: 'Lena', relation: 'zusammen' });
  const { token: her } = await api('guest.accept', { invite, consent: true, data: { starts: [T] }, tz });
  await api('host.push', { token, subscription: { endpoint: 'https://web.push.apple.com/abc', keys: { p256dh: 'a', auth: 'b' } } });
  const send = async (s, m) => { got.push(m); };
  await runPush(db, send, now); await runPush(db, send, now);
  assert.equal(got.length, 1);
  assert.ok(!/Lena|Periode/.test(JSON.stringify(got)), 'diskret verrät nichts');
  now = Date.parse('2027-01-01T02:00:00Z'); await runPush(db, send, now); assert.equal(got.length, 1);
  await api('host.push', { token, discreet: false });
  now = Date.parse('2027-01-01T09:00:00Z'); await runPush(db, send, now);
  assert.equal(got[1].title, 'Lena: Aufbauphase');
  await api('guest.praise', { token: her, phase: 'periode', kinds: ['denken'] });
  await runPush(db, send, now); assert.equal(got[2].title, 'Lena hat dich gelobt');
  await api('guest.save', { token: her, data: { paused: true }, tz });
  now = Date.parse('2027-01-08T09:00:00Z'); await runPush(db, send, now); assert.equal(got.length, 3);
  await api('guest.save', { token: her, data: { paused: false }, tz });
  await runPush(db, async () => false, now);
  assert.equal((await api('host.view', { token, tz })).push, false);
});
