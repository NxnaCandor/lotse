// Edge Function "lotse". POST {action, ...} für die App, {action: "push"} mit x-cron-secret für den Zeitplan.
// core.js, tips.js und api.js sind Kopien aus dem Hauptordner (npm run sync).
// @ts-nocheck
import postgres from 'npm:postgres@3.4.5';
import webpush from 'npm:web-push@3.6.7';
import { ApiError, createApi, runPush } from './api.js';

const SUBJECT = 'https://nxnacandor.github.io/lotse/';     // Kontaktadresse für die Push-Dienste
const sql = postgres(Deno.env.get('LOTSE_DB_URL') || Deno.env.get('SUPABASE_DB_URL'), { prepare: false, max: 3 });
const TABLES = ['hosts', 'profiles', 'praise'];
const table = t => { if (!TABLES.includes(t)) throw new Error('Tabelle'); return sql(`lotse.${t}`); };
const where = q => Object.entries(q).reduce((w, [k, v]) => sql`${w} and ${sql(k)} = ${v}`, sql`true`);
const JSONB = ['data', 'subs', 'kinds'];
const enc = row => Object.fromEntries(Object.entries(row).map(([k, v]) => [k, JSONB.includes(k) && v !== null ? sql.json(v) : v]));
const dec = row => ({ ...row, created_at: row.created_at.toISOString() });

const db = {
  select: async (t, q) => (await sql`select * from ${table(t)} where ${where(q)}`).map(dec),
  insert: (t, row) => sql`insert into ${table(t)} ${sql(enc(row))}`,
  update: (t, q, ch) => sql`update ${table(t)} set ${sql(enc(ch))} where ${where(q)}`,
  remove: (t, q) => sql`delete from ${table(t)} where ${where(q)}`
};
const api = createApi(db);

const config = async () => Object.fromEntries((await sql`select key, value from lotse.config`).map(r => [r.key, r.value]));
let vapid;
async function vapidKeys() {
  if (vapid) return vapid;
  let c = await config();
  if (!c.vapid) {
    await sql`insert into lotse.config values ('vapid', ${JSON.stringify(webpush.generateVAPIDKeys())}) on conflict do nothing`;
    c = await config();
  }
  return vapid = JSON.parse(c.vapid);
}

async function send(sub, msg) {
  try {
    const keys = await vapidKeys();
    const r = webpush.generateRequestDetails(sub, JSON.stringify(msg), {
      TTL: 43200,
      vapidDetails: { subject: SUBJECT, ...keys }
    });
    const res = await fetch(r.endpoint, { method: 'POST', headers: r.headers, body: r.body });
    await res.body?.cancel();
    if (res.status === 404 || res.status === 410) return false;
    if (!res.ok) console.error('push', res.status);
  } catch (e) { console.error('push', e.message); }
}

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST', 'Cache-Control': 'no-store' };
const reply = (body, status = 200) => Response.json(body, { status, headers: CORS });

export async function handle(req) {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
  if (req.method !== 'POST') return reply({ error: 'Nur POST' }, 405);
  try {
    const raw = await req.text();
    if (raw.length > 20000) return reply({ error: 'Zu groß' }, 413);
    const { action, ...body } = JSON.parse(raw);
    if (action === 'push') {
      const { cron_secret } = await config();
      if (!cron_secret || req.headers.get('x-cron-secret') !== cron_secret) return reply({ error: 'Nein' }, 401);
      return reply({ sent: await runPush(db, send) });
    }
    if (action === 'push.key') return reply({ key: (await vapidKeys()).publicKey });
    if (action === 'host.create' || action === 'guest.create' || action === 'host.join') {                       // Bremse gegen automatisches Anlegen
      const [{ n }] = await sql`select (select count(*) from lotse.hosts where created_at > now() - interval '1 hour')::int
        + (select count(*) from lotse.profiles where own and created_at > now() - interval '1 hour')::int as n`;
      if (n >= 60) return reply({ error: 'Gerade melden sich sehr viele an. Versuch es in einer Stunde noch einmal.' }, 429);
    }
    return reply(await api(action, body));
  } catch (e) {
    if (e instanceof ApiError) return reply({ error: e.message }, e.code);
    console.error(e.message);
    return reply({ error: 'Da ist etwas schiefgegangen.' }, 500);
  }
}
Deno.serve(handle);
