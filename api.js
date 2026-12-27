// Freigabelogik. Derselbe Code läuft in der Edge Function (Supabase) und in der Vorschau im Browser.
// db braucht vier Funktionen: select(tabelle, gleich), insert(tabelle, zeile), update(tabelle, gleich, werte), remove(tabelle, gleich).
//
// Grundsatz: Er bekommt nie ihre Rohdaten, nur Phase und Tipps, und Daten nur, wenn sie das erlaubt.

import { status, segments, forecast, varies, isDate, localDay, num } from './core.js';
import { PHASES, RATING_KEYS, CRAVE, HELP, NOGO, PRAISE, RELATIONS, pickTips, headline } from './tips.js';

export class ApiError extends Error { constructor(msg, code = 400) { super(msg); this.code = code; } }
const fail = (m, c) => { throw new ApiError(m, c); };

const ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';           // ohne I, L, O, U
export function newCode() {                                // 20 Zeichen = 100 Bit
  return [...crypto.getRandomValues(new Uint8Array(20))].map(b => ABC[b & 31]).join('');
}
export const cleanCode = s => String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/[IL]/g, '1').replace(/O/g, '0');
export const showCode = s => s.match(/.{1,4}/g).join('-');
export async function hash(code) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(cleanCode(code)));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

const text = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const pick = (a, allowed) => [...new Set(Array.isArray(a) ? a : [])].filter(x => Object.hasOwn(allowed, x));
const int = (v, lo, hi, def) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : def; };
const zone = tz => { try { localDay(0, tz); return String(tz).slice(0, 60); } catch { return 'Europe/Berlin'; } };

export function cleanData(d = {}, today) {
  const ratings = {};
  for (const k of RATING_KEYS) if (d.ratings?.[k]) ratings[k] = int(d.ratings[k], 1, 10, 1);
  return {
    starts: [...new Set((Array.isArray(d.starts) ? d.starts : []).filter(s => typeof s === 'string' && isDate(s) && s <= today && num(today) - num(s) < 800))].sort().slice(-24),
    length: int(d.length, 20, 45, 28), period: int(d.period, 1, 10, 5), lead: int(d.lead, 0, 14, 5),
    hormones: ['nein', 'pause', 'dauer'].includes(d.hormones) ? d.hormones : 'nein',
    ratings, crave: pick(d.crave, CRAVE), help: pick(d.help, HELP), nogo: pick(d.nogo, NOGO),
    like: text(d.like, 200), avoid: text(d.avoid, 200),
    showDates: d.showDates === true, paused: d.paused === true
  };
}

// Genau das, was er sieht. Sie bekommt dieselbe Ansicht zur Kontrolle.
export function hisView(profile, praise, today) {
  const base = { id: profile.id, label: profile.label, relation: profile.relation, own: !!profile.own };
  if (profile.ended) return { ...base, state: 'beendet' };
  if (!profile.data) return { ...base, state: 'offen' };
  const d = profile.data;
  if (d.paused) return { ...base, state: 'pause' };
  const s = status(d, today);
  if (!s.phase) return { ...base, state: 'unklar' };
  const v = { ...base, state: 'aktiv', phase: s.phase, headline: headline(d, s.phase, profile.relation),
    tips: pickTips(d, s.phase, profile.relation, profile.label, today, praise),
    like: d.like, avoid: d.avoid, hormones: d.hormones !== 'nein' };
  // Dass die Periode über der Zeit ist, erfährt er nicht. Das zu sagen ist ihre Sache.
  if (d.showDates && s.day && !s.late) {
    v.dates = { day: s.day, length: s.L, segments: segments(d), forecast: forecast(d, today), varies: varies(d) };
  }
  return v;
}

const PUSH_HOSTS = /(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)$/;
function cleanSub(s) {
  let u; try { u = new URL(s?.endpoint); } catch { fail('Ungültiges Push-Abo'); }
  if (u.protocol !== 'https:' || !PUSH_HOSTS.test(u.hostname) || !s.keys?.p256dh || !s.keys?.auth) fail('Ungültiges Push-Abo');
  return { endpoint: u.href.slice(0, 1000), keys: { p256dh: String(s.keys.p256dh).slice(0, 200), auth: String(s.keys.auth).slice(0, 100) } };
}

export function createApi(db, clock = () => Date.now()) {
  const one = async (t, q) => (await db.select(t, q))[0];
  const host = async code => await one('hosts', { token_hash: await hash(code) }) || fail('Dieser Zugang ist nicht bekannt.', 401);
  const guest = async code => await one('profiles', { guest_hash: await hash(code) }) || fail('Dieser Zugang ist nicht bekannt.', 401);
  const mine = async (h, id) => (await db.select('profiles', { host_id: h.id })).find(p => p.id === id) || fail('Profil nicht gefunden.', 404);
  const now = () => new Date(clock()).toISOString();
  const praiseOf = async id => (await db.select('praise', { profile_id: id })).sort((a, b) => b.created_at < a.created_at ? -1 : 1);
  const day = tz => localDay(clock(), zone(tz)).day;

  const rel = r => Object.hasOwn(RELATIONS, r) ? r : 'freundin';
  const room = async h => { if ((await db.select('profiles', { host_id: h.id })).length >= 10) fail('Mehr als zehn Profile gehen nicht.'); };
  // Trennt ihn vom Profil. Ihre Angaben bleiben bei ihr, sie kann neu einladen.
  const unlink = (p, name) => db.update('profiles', { id: p.id }, { host_id: null, partner_name: name, partner_hash: null, last_phase: null, own: true });
  async function newHost(name, tz) {
    const code = newCode(), row = { id: crypto.randomUUID(), token_hash: await hash(code), name: text(name, 40) || fail('Bitte gib deinen Namen ein.'), tz: zone(tz), discreet: true, subs: [], created_at: now() };
    await db.insert('hosts', row);
    return { row, code };
  }

  async function invite(h, label, relation) {
    const code = newCode();
    const row = { id: crypto.randomUUID(), host_id: h.id, label, relation, invite_hash: await hash(code), guest_hash: null,
      partner_hash: null, partner_name: '', own: false, data: null, consent_at: null, ended: false, last_phase: null, created_at: now() };
    await db.insert('profiles', row);
    return { id: row.id, invite: code };
  }

  const actions = {
    async 'code.check'({ code }) {
      const h = await hash(code);
      if (await one('hosts', { token_hash: h })) return { kind: 'host' };
      if (await one('profiles', { guest_hash: h })) return { kind: 'guest' };
      const w = await one('profiles', { partner_hash: h });
      if (w) return { kind: 'partner', label: w.label, hostName: w.partner_name };
      const p = await one('profiles', { invite_hash: h });
      if (!p) fail('Dieser Code ist nicht gültig. Ein Einladungscode funktioniert nur einmal.', 404);
      const o = await one('hosts', { id: p.host_id });
      return { kind: 'invite', hostName: o.name, relation: p.relation };
    },

    // Er
    async 'host.create'({ name, tz }) {
      return { token: (await newHost(name, tz)).code };
    },
    // Er nimmt ihre Einladung an, mit neuem oder bestehendem Konto
    async 'host.join'({ invite: code, token, name, tz }) {
      const p = await one('profiles', { partner_hash: await hash(code) }) || fail('Dieser Code ist nicht gültig. Ein Einladungscode funktioniert nur einmal.', 404);
      let h, fresh;
      if (token) { h = await host(token); await room(h); } else ({ row: h, code: fresh } = await newHost(name, tz));
      await db.update('profiles', { id: p.id }, { host_id: h.id, partner_hash: null, last_phase: null });
      return { id: p.id, token: fresh ?? null };
    },
    async 'host.view'({ token, tz }) {
      const h = await host(token);
      if (tz && zone(tz) !== h.tz) await db.update('hosts', { id: h.id }, { tz: zone(tz) });
      const today = day(tz || h.tz), profiles = [], log = [];
      for (const p of (await db.select('profiles', { host_id: h.id })).sort((a, b) => a.created_at < b.created_at ? -1 : 1)) {
        const pr = p.ended ? [] : await praiseOf(p.id);
        profiles.push(hisView(p, pr, today));
        log.push(...pr.map(x => ({ id: x.id, profile: p.id, label: p.label, phase: x.phase, kinds: x.kinds, note: x.note, at: x.created_at, seen: x.seen })));
      }
      return { name: h.name, discreet: h.discreet, push: h.subs.length > 0, today, profiles, log: log.sort((a, b) => a.at < b.at ? 1 : -1) };
    },
    async 'host.invite'({ token, label, relation }) {
      const h = await host(token);
      await room(h);
      return invite(h, text(label, 30) || fail('Bitte gib einen Namen ein.'), rel(relation));
    },
    async 'host.reinvite'({ token, id }) {
      const p = await mine(await host(token), id);
      if (p.data || p.ended) fail('Diese Einladung wurde schon angenommen.');
      const code = newCode();
      await db.update('profiles', { id }, { invite_hash: await hash(code) });
      return { id, invite: code };
    },
    async 'host.edit'({ token, id, label, relation }) {
      await mine(await host(token), id);
      await db.update('profiles', { id }, { label: text(label, 30) || fail('Bitte gib einen Namen ein.'), relation: Object.hasOwn(RELATIONS, relation) ? relation : fail('Unbekannte Beziehung.') });
      return {};
    },
    async 'host.remove'({ token, id }) {
      const h = await host(token), p = await mine(h, id);
      if (p.own) await unlink(p, h.name); else await db.remove('profiles', { id });
      return {};
    },
    async 'host.seen'({ token }) {
      for (const p of await db.select('profiles', { host_id: (await host(token)).id })) await db.update('praise', { profile_id: p.id }, { seen: true });
      return {};
    },
    async 'host.push'({ token, subscription, off, discreet }) {
      const h = await host(token), ch = {};
      if (subscription) { const s = cleanSub(subscription); ch.subs = [...h.subs.filter(x => x.endpoint !== s.endpoint), s].slice(-5); }
      if (off) ch.subs = [];
      if (typeof discreet === 'boolean') ch.discreet = discreet;
      if (Object.keys(ch).length) await db.update('hosts', { id: h.id }, ch);
      return {};
    },
    async 'host.delete'({ token }) {
      const h = await host(token);
      for (const p of await db.select('profiles', { host_id: h.id })) if (p.own) await unlink(p, h.name);
      await db.remove('hosts', { id: h.id });
      return {};
    },

    // Sie
    // Sie startet selbst, ohne Einladung. Niemand sieht etwas, bis er ihre Einladung annimmt.
    async 'guest.create'({ name, partner, relation, consent, data, tz }) {
      if (consent !== true) fail('Ohne deine Zustimmung wird nichts gespeichert.');
      const code = newCode();
      await db.insert('profiles', { id: crypto.randomUUID(), host_id: null, label: text(name, 30) || fail('Bitte gib deinen Namen ein.'), relation: rel(relation), invite_hash: null,
        guest_hash: await hash(code), partner_hash: null, partner_name: text(partner, 40) || fail('Bitte gib seinen Namen ein.'), own: true, data: cleanData(data, day(tz)), consent_at: now(), ended: false, last_phase: null, created_at: now() });
      return { token: code };
    },
    // Ein neuer Link macht den alten ungültig.
    async 'guest.invite'({ token }) {
      const p = await guest(token), code = newCode();
      if (p.host_id) fail('Es ist schon jemand verbunden.');
      await db.update('profiles', { id: p.id }, { partner_hash: await hash(code) });
      return { invite: code };
    },
    async 'guest.unlink'({ token }) {
      const p = await guest(token), h = p.host_id && await one('hosts', { id: p.host_id });
      if (h) await unlink(p, h.name); else await db.update('profiles', { id: p.id }, { partner_hash: null });
      return {};
    },
    async 'guest.accept'({ invite: code, consent, data, tz }) {
      if (consent !== true) fail('Ohne deine Zustimmung wird nichts gespeichert.');
      const p = await one('profiles', { invite_hash: await hash(code) }) || fail('Dieser Code ist nicht gültig. Ein Einladungscode funktioniert nur einmal.', 404);
      const mineCode = newCode();
      // Die Einladung ist danach wertlos. Ihren neuen Code kennt nur sie.
      await db.update('profiles', { id: p.id }, { invite_hash: null, guest_hash: await hash(mineCode), consent_at: now(), data: cleanData(data, day(tz)) });
      return { token: mineCode };
    },
    async 'guest.view'({ token, tz }) {
      const p = await guest(token), h = p.host_id && await one('hosts', { id: p.host_id }), today = day(tz), pr = await praiseOf(p.id);
      const s = status(p.data, today);
      return { label: p.label, relation: p.relation, hostName: h ? h.name : p.partner_name, linked: !!h, invited: !!p.partner_hash, data: p.data, today, status: s, segments: segments(p.data), forecast: forecast(p.data, today),
        varies: varies(p.data), sees: hisView(p, pr, today), praise: pr.map(x => ({ id: x.id, phase: x.phase, kinds: x.kinds, note: x.note, at: x.created_at, seen: x.seen })) };
    },
    async 'guest.save'({ token, data, tz }) {
      const p = await guest(token);
      await db.update('profiles', { id: p.id }, { data: cleanData({ ...p.data, ...data }, day(tz)) });
      return {};
    },
    async 'guest.praise'({ token, phase, kinds, note }) {
      const p = await guest(token), k = pick(kinds, PRAISE), n = text(note, 300);
      if (!Object.hasOwn(PHASES, phase)) fail('Bitte wähle eine Phase.');
      if (!k.length && !n) fail('Wähl mindestens ein Lob aus oder schreib etwas.');
      if ((await db.select('praise', { profile_id: p.id })).length >= 500) fail('Das Logbuch ist voll. Lösche zuerst ältere Einträge.');
      await db.insert('praise', { id: crypto.randomUUID(), profile_id: p.id, phase, kinds: k, note: n, seen: false, pushed: false, created_at: now() });
      return {};
    },
    async 'guest.unpraise'({ token, id }) {
      const p = await guest(token);
      if ((await db.select('praise', { profile_id: p.id })).some(x => x.id === id)) await db.remove('praise', { id });
      return {};
    },
    // Löscht alle ihre Angaben sofort. Er sieht nur, dass die Freigabe beendet ist.
    async 'guest.delete'({ token }) {
      const p = await guest(token);
      if (!p.host_id) { await db.remove('profiles', { id: p.id }); return {}; }
      await db.remove('praise', { profile_id: p.id });
      await db.update('profiles', { id: p.id }, { data: null, guest_hash: null, invite_hash: null, partner_hash: null, own: false, consent_at: null, last_phase: null, ended: true });
      return {};
    }
  };
  return async (action, body = {}) => {
    if (!Object.hasOwn(actions, action)) fail('Unbekannte Aktion.', 404);
    return actions[action](body);
  };
}

// Läuft alle 15 Minuten. send(sub, {title, body}) meldet false, wenn das Abo erloschen ist.
export async function runPush(db, send, now = Date.now()) {
  let sent = 0;
  for (const h of await db.select('hosts', {})) {
    if (!h.subs.length) continue;
    // Ein Fehler bei einem Konto darf die anderen nicht aufhalten.
    try { sent += await pushHost(db, h, send, now); } catch (e) { console.error('push', e.message); }
  }
  return sent;
}
async function pushHost(db, h, send, now) {
  let sent = 0;
  const { day, hour } = localDay(now, h.tz);
  if (hour < 8 || hour >= 21) return 0;                  // nachts bleibt das Handy still
  const msgs = [];
  for (const p of await db.select('profiles', { host_id: h.id })) {
    if (p.ended || !p.data || p.data.paused) continue;
    const { phase } = status(p.data, day);
    if (phase !== p.last_phase) {
      await db.update('profiles', { id: p.id }, { last_phase: phase });
      if (phase) msgs.push(message('phase', p, phase, h.discreet));
    }
    for (const x of (await db.select('praise', { profile_id: p.id })).filter(x => !x.pushed)) {
      await db.update('praise', { id: x.id }, { pushed: true });
      if (!x.seen) msgs.push(message('praise', p, x.phase, h.discreet));
    }
  }
  let subs = h.subs;
  for (const m of msgs) for (const s of [...subs]) {
    if (await send(s, m) === false) subs = subs.filter(x => x !== s); else sent++;
  }
  if (subs !== h.subs) await db.update('hosts', { id: h.id }, { subs });
  return sent;
}
export function message(kind, profile, phase, discreet) {
  if (discreet) return { title: 'Neuigkeiten', body: kind === 'phase' ? 'Es gibt etwas Neues für dich.' : 'Neuer Eintrag im Logbuch.' };
  return kind === 'phase'
    ? { title: `${profile.label}: ${PHASES[phase].name}`, body: headline(profile.data, phase, profile.relation) }
    : { title: `${profile.label} hat dich gelobt`, body: 'Schau ins Logbuch.' };
}
