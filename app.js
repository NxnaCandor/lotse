import { DEMO, call, demo, session, tz } from './store.js';
import { PHASES, ORDER, factOfDay, RATINGS, CRAVE, HELP, NOGO, PRAISE, RELATIONS } from './tips.js';
import { showCode, cleanCode } from './api.js';
import { num, addDays, segments } from './core.js';

// ---------- Hilfen ----------
class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const val = v => v instanceof Raw ? v.s : Array.isArray(v) ? v.map(val).join('') : v === false || v == null ? '' : esc(v);
const html = (s, ...v) => new Raw(s.reduce((a, x, i) => a + val(v[i - 1]) + x));
const $ = (q, el = document) => el.querySelector(q);
const app = $('#app');
const fmt = (d, o = { weekday: 'short', day: 'numeric', month: 'long' }) => new Date(d + 'T00:00:00Z').toLocaleDateString('de-DE', { ...o, timeZone: 'UTC' });
const days = n => n === 1 ? '1 Tag' : `${n} Tage`;
const inDays = n => n === 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`;
const mem = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* egal */ } } };
const iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

let toastT;
function toast(title, body = '') {
  const t = $('#toast'); t.innerHTML = html`<b>${title}</b>${body}`; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 4500);
}
function confirmBox(title, text, ok) {
  const d = $('#dlg');
  d.innerHTML = html`<form method="dialog"><h2>${title}</h2><p>${text}</p><div class="row"><button class="btn bad" value="ja">${ok}</button><button class="btn alt" value="" autofocus>Abbrechen</button></div></form>`;
  d.returnValue = ''; d.showModal();
  return new Promise(r => d.addEventListener('close', () => r(d.returnValue === 'ja'), { once: true }));
}

function infoBox(title, text) {
  const d = $('#dlg'); d.innerHTML = html`<form method="dialog"><h2>${title}</h2><p>${text}</p><button class="btn">Verstanden</button></form>`; d.showModal();
}

// ---------- Zustand ----------
// ui überlebt ein Neuladen der Vorschau, enthält aber keine Codes.
let ui = { role: 'er', tab: 'heute', sel: null, setup: null, praise: { phase: null, kinds: [], note: '' }, f: {} };
let me = null;        // {kind:'host'|'guest', code}
let H = null, G = null;
let invite = null;    // offene Einladung {code, hostName, relation}
let shown = null;     // gerade erzeugter Einladungscode {id, code}
const freshSetup = own => ({ step: 0, own, name: '', partner: '', relation: 'zusammen', consent: false, last: '', data: { length: 28, period: 5, lead: 5, hormones: 'nein', ratings: {}, crave: [], help: [], nogo: [], like: '', avoid: '', showDates: false } });

// ---------- Bausteine ----------
const mark = new Raw('<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12.5" fill="none" stroke="#efece5" stroke-width="3" stroke-dasharray="58 20.5" stroke-dashoffset="-10"/><path d="M16 6l4.2 13.5L16 17l-4.2 2.5z" fill="#efece5" transform="rotate(38 16 16)"/></svg>');
const ICON = {
  heute: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>', logbuch: '<path d="M6 3h12v18l-6-4-6 4z"/>', wissen: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>',
  mehr: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>', lob: '<path d="M12 20s-8-4.6-8-10.3A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.7C20 15.4 12 20 12 20z"/>',
  ich: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>', freigabe: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
};
const icon = k => new Raw(`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`);
const tabs = list => html`<nav class="tabs"><div class="in">${list.map(([k, l, dot]) => html`<button data-a="tab" data-v="${k}" ${ui.tab === k ? new Raw('aria-current="page"') : ''}>${icon(k)}${l}${dot ? html`<span class="dot" role="img" aria-label="neu"></span>` : ''}</button>`)}</div></nav>`;

// Kursscheibe: ein Zyklus als Ring, die Nadel steht auf heute.
const COL = { periode: '#ea8a73', aufbau: '#7cc0b4', mitte: '#e6c074', ruhig: '#9ab4dc', vor: '#d29cc0', gleich: '#b9c0c2' };
function dial({ segs, len, day, phase, mid }) {
  const pt = (r, a) => { const t = (a - 90) * Math.PI / 180; return `${(160 + r * Math.cos(t)).toFixed(1)} ${(160 + r * Math.sin(t)).toFixed(1)}`; };
  const deg = d => d / len * 360;
  const arcs = segs.map(s => {
    const on = s.phase === phase, a = deg(s.from - 1) + 1.6, b = Math.max(a + .5, deg(s.from - 1 + s.len) - 1.6), r = on ? 131 : 128;
    return `<path d="M${pt(r, a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${pt(r, b)}" fill="none" stroke="${COL[s.phase]}" stroke-width="${on ? 22 : 10}" opacity="${on ? 1 : .5}"/>`;
  }).join('');
  const ticks = day ? Array.from({ length: len }, (_, i) => `<path d="M${pt(150, deg(i + .5))}L${pt(i % 7 ? 154 : 159, deg(i + .5))}" stroke="#efece5" stroke-width="1.6" opacity="${i + 1 === day ? 0 : .55}"/>`).join('') : '';
  const cur = segs.find(s => s.phase === phase), at = day ? deg(Math.min(day, len) - .5) : cur ? deg(cur.from - 1 + cur.len / 2) : null;
  const needle = at == null ? '' : `<g transform="rotate(${at.toFixed(1)} 160 160)"><path d="M160 ${day ? 8 : 18}V48" stroke="#efece5" stroke-width="4" stroke-linecap="round"/><path d="M160 45l11 24h-22z" fill="#efece5"/></g>`;
  return html`<div class="dial"><svg viewBox="0 0 320 320" aria-hidden="true">${new Raw(ticks + arcs + needle)}</svg><div class="mid">${mid || ''}</div></div>`;
}
const plain = hormones => segments({ starts: [], length: 28, period: 5, lead: 5, hormones: hormones ? 'pause' : 'nein' });

const chips = (group, opts, on, single) => html`<div class="pickr">${Object.entries(opts).map(([k, l]) => html`<button type="button" data-a="${single ? 'set' : 'toggle'}" data-g="${group}" data-v="${k}" aria-pressed="${single ? on === k : on.includes(k)}">${l}</button>`)}</div>`;

// ---------- Er ----------
function hisHero(v) {
  const p = PHASES[v.phase], d = v.dates, left = d?.forecast[0] ? num(d.forecast[0].date) - num(H?.today ?? G.today) : null;
  return html`<section class="hero"><div class="in">
    ${dial({ segs: d ? d.segments : plain(v.hormones), len: d ? d.length : 28, day: d?.day, phase: v.phase, mid: html`<b>${p.name}</b>${left ? html`<span>noch etwa ${days(left)}</span>` : ''}` })}
    <div class="say"><h1>${v.headline}</h1><p class="soft">${p.spuerbar}</p>
      ${v.like ? html`<p class="quote"><b>Das hilft ${v.label} wirklich</b>${v.like}</p>` : ''}
      ${v.avoid ? html`<p class="quote"><b>Darauf kann ${v.label} verzichten</b>${v.avoid}</p>` : ''}</div>
  </div></section>`;
}
const wrongWay = () => DEMO || H.profiles.some(p => p.state !== 'offen') ? '' : html`<p class="soft">Du bist die Frau und wolltest deinen eigenen Zyklus eintragen?</p><button class="link" data-a="switchher" style="justify-self:start">Als Frau neu starten</button>`;
function pageHeute() {
  const v = H.profiles.find(p => p.id === ui.sel);
  if (!v) return html`<div class="in sect"><div class="empty"><h2>Noch kein Profil</h2><p>Leg ein Profil an und schick ihr die Einladung. Zyklus und Vorlieben trägt sie selbst ein.</p><button class="btn" data-a="tab" data-v="mehr">Profil anlegen</button>${wrongWay()}</div></div>`;
  const msg = {
    offen: ['Einladung ist offen', `Sobald ${v.label} zustimmt und ihre Angaben macht, erscheinen hier deine Tipps.`],
    pause: ['Gerade pausiert', `${v.label} hat die Freigabe pausiert. Das ist ihr gutes Recht. Frag nicht nach dem Grund, frag, wie es ihr geht.`],
    unklar: ['Gerade kein Stand', `Es liegen keine aktuellen Angaben vor. Bis es weitergeht, hilft das Einfachste: ${v.label} fragen, wie es ihr geht.`],
    beendet: ['Freigabe beendet', `${v.label} hat die Freigabe beendet und ihre Angaben gelöscht. Du kannst das Profil unter „Mehr“ entfernen.`]
  }[v.state];
  if (msg) return html`<div class="in sect"><div class="empty"><h2>${msg[0]}</h2><p>${msg[1]}</p>${v.state === 'offen' ? html`<button class="btn" data-a="tab" data-v="mehr">Zur Einladung</button>${wrongWay()}` : ''}</div></div>`;
  const done = mem.get('lotse-done', {}), key = H.today + v.id;
  return html`${hisHero(v)}${todoHim()}<div class="in sect"><section class="know"><div><h2>Das passiert in ihrem Körper</h2><p>${PHASES[v.phase].koerper}</p></div><div><h2>Wissen des Tages</h2><p>${factOfDay(v.phase, num(H.today))}</p></div></section></div>
    <div class="in sect cols"><section class="stack"><h2>Tipps für heute</h2><ul class="tips">${v.tips.map((t, i) => {
      const on = (done[key] || []).includes(t.id);
      return html`<li class="${on ? 'done' : ''}"><div><span class="k">${t.k}</span>${t.liked ? html`<span class="liked">Kam schon gut an</span>` : ''}<p class="t">${t.t}</p><p class="y"><b>Was dahintersteckt</b> ${t.y}</p>
        ${t.s?.length ? html`<details class="how" ${i < 1 ? new Raw('open') : ''}><summary>So machst du es</summary><ol>${t.s.map(x => html`<li>${x}</li>`)}</ol></details>` : ''}</div>
        <button class="tick" data-a="tick" data-v="${t.id}" aria-pressed="${on}" aria-label="Erledigt"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button></li>`; })}</ul></section>
    <section class="stack"><h2>Ausblick</h2>${v.dates?.forecast.length ? html`<ul class="next">${v.dates.forecast.map(f => html`<li data-p="${f.phase}"><i></i><span>${PHASES[f.phase].name}<br><span class="soft small">${fmt(f.date)}</span></span><span class="soft">${inDays(num(f.date) - num(H.today))}</span></li>`)}</ul>
      <p class="soft small">${v.dates.varies ? 'Ihr Zyklus schwankt, die Daten sind nur ein grober Anhalt.' : 'Geschätzt. Ein paar Tage Abweichung sind normal.'} Nicht zur Verhütung geeignet.</p>`
      : html`<p class="soft">Hier stehen gerade keine Termine. Kommt eine neue Phase, erfährst du es.</p>`}
      <p class="soft small">Die Tipps folgen ihren eigenen Angaben. Wie es ihr heute wirklich geht, weiß nur sie.</p></section></div>`;
}
const logList = (list, own) => html`<ul class="stack log">${list.map(x => html`<li data-p="${x.phase}"><span class="soft">${own ? '' : `${x.label}, `}${PHASES[x.phase].name}, ${fmt(localDate(x.at), { day: 'numeric', month: 'long' })}</span>
  ${x.note ? html`<p class="note">${x.note}</p>` : ''}${x.kinds.length ? html`<div class="tags">${x.kinds.map(k => html`<span>${PRAISE[k]}</span>`)}</div>` : ''}
  ${own ? html`<div class="row"><span class="soft small">${x.seen ? 'Gelesen' : 'Noch nicht gelesen'}</span><button class="link" data-a="unpraise" data-v="${x.id}">Löschen</button></div>` : ''}</li>`)}</ul>`;
const localDate = at => new Date(at).toLocaleDateString('en-CA');
function pageLogbuch() {
  if (!H.log.length) return html`<div class="in sect"><div class="empty"><h2>Das Logbuch ist noch leer</h2><p>Wenn du in einer Phase etwas richtig gut gemacht hast, kann sie es dir hier schreiben.</p></div></div>`;
  const count = {}; H.log.flatMap(x => x.kinds).forEach(k => count[k] = (count[k] || 0) + 1);
  const top = Object.entries(count).sort((a, b) => b[1] - a[1]);
  return html`<div class="in sect cols"><section class="stack"><h1>Logbuch</h1>${logList(H.log)}</section>
    <section class="stack"><h2>Was gut ankommt</h2><ul class="next">${top.map(([k, n]) => html`<li><i></i><span>${PRAISE[k]}</span><b>${n}×</b></li>`)}</ul><p class="soft small">Gelobtes taucht in derselben Phase öfter in deinen Tipps auf.</p></section></div>`;
}
function pageWissen() {
  const cur = H?.profiles.find(p => p.id === ui.sel)?.phase;
  return html`<div class="in sect cols"><section class="stack"><h1>So läuft ein Zyklus</h1><p class="soft">Ein Zyklus beginnt am ersten Tag der Periode. 28 Tage sind nur ein Richtwert, bei Erwachsenen gelten etwa 21 bis 35 Tage als üblich.</p>
    <div>${[...ORDER, 'gleich'].map(k => { const p = PHASES[k]; return html`<details data-p="${k}" ${k === (cur || 'periode') ? new Raw('open') : ''}><summary><span class="swatch"></span>${k === 'gleich' ? 'Bei hormoneller Verhütung' : p.name}</summary><div class="body"><p><b>Im Körper</b><br>${p.koerper}</p><p><b>Was sie merken kann</b><br>${p.spuerbar}</p><div><b>Was du tun kannst</b><ul class="dots">${p.tun.map(x => html`<li>${x}</li>`)}</ul></div><div><b>Gut zu wissen</b><ul class="dots">${[p.fakt, ...p.fakten].map(x => html`<li>${x}</li>`)}</ul></div></div></details>`; })}</div></section>
    <section class="stack"><div class="warn"><h2>Wann ärztliche Hilfe wichtig ist</h2><ul class="stack">
      <li>Schmerzen, die trotz Schmerzmittel den Alltag lahmlegen</li><li>Binde oder Tampon sind über mehrere Stunden jede Stunde durchgeblutet</li><li>Die Blutung dauert länger als acht Tage</li><li>Plötzliche, sehr starke Unterleibsschmerzen, Fieber oder Ohnmacht: sofort handeln, im Notfall 112</li><li>Verzweiflung oder Suizidgedanken: TelefonSeelsorge 0800 1110111, bei akuter Gefahr 112</li></ul></div>
      <h3>Grenzen dieser App</h3><p class="soft">SupportHer rechnet mit Durchschnittswerten und den Angaben, die sie macht. Die App stellt keine Diagnose und taugt weder zur Verhütung noch zur Familienplanung.</p>
      <h3>Quellen</h3><ul class="stack small"><li><a style="color:inherit" href="https://pubmed.ncbi.nlm.nih.gov/31482137/">Zykluslängen aus 612.613 Zyklen, Bull u. a. 2019</a></li><li><a style="color:inherit" href="https://www.aafp.org/pubs/afp/issues/2016/0801/p236.html">PMS und PMDS, American Family Physician 2016</a></li><li><a style="color:inherit" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12876241/">Wärme bei Regelschmerzen, Metaanalyse</a></li><li><a style="color:inherit" href="https://www.cochrane.org/evidence/CD004142">Bewegung bei Regelschmerzen, Cochrane 2019</a></li><li><a style="color:inherit" href="https://pubmed.ncbi.nlm.nih.gov/28419170">Therapie mit Partner bei PMS, Ussher und Perz 2017</a></li><li><a style="color:inherit" href="https://pubmed.ncbi.nlm.nih.gov/39008822/">Appetit im Zyklus, Tucker u. a. 2024</a></li><li><a style="color:inherit" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10512516/">Migräne und Periode, Übersicht 2023</a></li><li><a style="color:inherit" href="https://www.aerzteblatt.de/nachrichten/149018/Diagnose-Endometriose-wird-haeufiger">Endometriose in Deutschland, Ärzteblatt</a></li></ul></section></div>`;
}
const linkOf = code => `${location.origin}${location.pathname}#ein=${code}`;
function inviteBox(id, code, label) {
  const link = linkOf(code);
  return html`<div class="panel"><h3>Einladung für ${label}</h3>${DEMO ? html`<p>In der fertigen App schickst du ihr hier einen Link. In der Vorschau kannst du ihn selbst öffnen und sehen, was sie sieht.</p><button class="btn" data-a="openinvite" data-v="${code}">Als ${label} öffnen</button>`
    : html`<p class="code">${showCode(code)}</p><p class="soft">Der Link funktioniert einmal. Dahinter wartet eine kurze Erklärung, dann füllt sie alles selbst aus. Zugang zu ihren Angaben hat nur sie.</p><div class="row">${navigator.share ? html`<button class="btn" data-a="share" data-v="${link}">Link senden</button>` : ''}<button class="btn ${navigator.share ? 'alt' : ''}" data-a="copy" data-v="${link}">Link kopieren</button></div>`}</div>`;
}
function pageMehr() {
  const f = ui.f;
  const canPush = 'serviceWorker' in navigator && 'PushManager' in window;
  return html`<div class="in sect cols even"><section class="stack"><h1>Profile</h1>
    <div>${H.profiles.map(p => html`<div class="item"><span><b>${p.label}</b><br><span class="soft small">${RELATIONS[p.relation]}</span></span><span class="row">${p.state === 'offen' ? html`<button class="link" data-a="reinvite" data-v="${p.id}">Einladung</button>` : ''}<button class="link" data-a="remove" data-v="${p.id}">Entfernen</button></span></div>${shown?.id === p.id ? inviteBox(p.id, shown.code, p.label) : ''}`)}</div>
    <form class="panel" data-f="invite"><h3>Neues Profil</h3><label class="field"><span>Name oder Spitzname</span><input id="n-label" data-u="label" value="${f.label || ''}" maxlength="30" autocomplete="off" required></label>
      <fieldset><legend>Wer ist sie für dich?</legend>${chips('relation', RELATIONS, f.relation || 'zusammen', true)}</fieldset><button class="btn">Einladung erstellen</button>
      <p class="soft small">Ihre Angaben macht sie selbst auf ihrem Gerät. Heimlich mitschreiben ist hier nicht vorgesehen.</p></form>
      ${DEMO ? '' : html`<form class="panel" data-f="code"><h3>Hat sie dich eingeladen?</h3><label class="field"><span>Code oder Link von ihr</span><input id="c-code" autocomplete="off" autocapitalize="characters" spellcheck="false" required></label><button class="btn alt">Verbinden</button></form>`}</section>
    <section class="stack big"><div class="stack"><h2>Benachrichtigungen</h2>
      ${DEMO ? html`<p class="soft">Tipp oben auf „Nächster Tag“, bis eine neue Phase beginnt. Dann erscheint die Nachricht, die sonst auf dem Sperrbildschirm landet.</p>`
        : H.push ? html`<p>Aktiv. Du bekommst eine Nachricht, wenn eine neue Phase beginnt oder du gelobt wirst, aber nie zwischen 21 und 8 Uhr.</p><button class="btn alt" data-a="pushoff">Ausschalten</button>`
        : canPush ? html`<p>Du bekommst eine Nachricht, wenn eine neue Phase beginnt oder du gelobt wirst, aber nie zwischen 21 und 8 Uhr.</p><button class="btn" data-a="pushon">Einschalten</button>`
        : html`<p>${iOS ? 'Auf dem iPhone geht das nur, wenn die App auf dem Home-Bildschirm liegt: Teilen antippen, dann „Zum Home-Bildschirm“. Öffne sie danach von dort und melde dich mit deinem Zugangscode an.' : 'Dieser Browser unterstützt keine Push-Nachrichten.'}</p>`}
      <label class="check"><input type="checkbox" id="discreet" data-c="discreet" ${H.discreet ? new Raw('checked') : ''}><span><b>Diskrete Nachrichten</b><br><span class="soft">Auf dem Sperrbildschirm steht nur „Es gibt etwas Neues für dich“, ohne Namen und Phase.</span></span></label></div>
      ${DEMO ? '' : html`<div class="stack"><h2>Dein Zugang</h2><p class="soft">Mit diesem Code kommst du auf einem anderen Gerät wieder in dein Konto. Heb ihn sicher auf und zeig ihn niemandem.</p>${codeBox()}
      <button class="link" data-a="logout" style="justify-self:start">Auf diesem Gerät abmelden</button><button class="btn bad" data-a="hostdelete" style="justify-self:start">Konto löschen</button></div>`}</section></div>`;
}
const codeBox = () => ui.f.showcode ? html`<p class="code">${showCode(me.code)}</p><button class="btn alt" data-a="copy" data-v="${showCode(me.code)}" style="justify-self:start">Code kopieren</button>` : html`<button class="btn alt" data-a="showcode" style="justify-self:start">Zugangscode anzeigen</button>`;

// ---------- Sie ----------
const cycleForm = d => html`<div class="stack"><fieldset><legend>Verhütest du hormonell?</legend>${chips('hormones', { nein: 'Nein', pause: 'Ja, mit Pause und Blutung', dauer: 'Ja, ohne regelmäßige Blutung' }, d.hormones, true)}</fieldset>
  <div class="cols even" style="gap:14px"><label class="field"><span>Zykluslänge in Tagen</span><input id="d-length" type="number" inputmode="numeric" min="20" max="45" data-d="length" value="${d.length}"></label>
  <label class="field"><span>So lange dauert deine Periode</span><input id="d-period" type="number" inputmode="numeric" min="1" max="10" data-d="period" value="${d.period}"></label></div>
  <label class="field"><span>So viele Tage vorher spürst du etwas (0 = gar nicht)</span><input id="d-lead" type="number" inputmode="numeric" min="0" max="14" data-d="lead" value="${d.lead}"></label>
  <p class="soft small">Schätzen reicht. Sobald du drei Perioden eingetragen hast, rechnet die App mit deinen echten Abständen.</p></div>`;
const ratingForm = (d, rel) => html`<div class="stack big">${RATINGS.map((g, i) => html`<section data-p="${['vor', 'ruhig', 'periode', 'mitte'][i]}"><h3 style="color:var(--p)">${g.group}</h3>${g.items.filter(x => !x[4] || rel !== 'freundin').map(([k, l, lo, hi]) => { const v = d.ratings[k] || 1; return html`<div class="rate"><label for="r-${k}">${l}</label><output for="r-${k}">${v}</output><input id="r-${k}" type="range" min="1" max="10" data-r="${k}" value="${v}" style="--v:${(v - 1) / 9 * 100}%"><small>${lo}</small><small>${hi}</small></div>`; })}</section>`)}</div>`;
const likeForm = (d, rel, name) => html`<div class="stack big"><fieldset><legend>Worauf hast du bei Heißhunger Lust?</legend>${chips('crave', CRAVE, d.crave)}</fieldset>
  <fieldset><legend>Was tut dir gut?</legend>${chips('help', Object.fromEntries(Object.entries(HELP).filter(([k]) => rel !== 'freundin' || k !== 'massage')), d.help)}</fieldset><fieldset><legend>Was nervt?</legend>${chips('nogo', NOGO, d.nogo)}</fieldset>
  <label class="field"><span>Das hilft mir wirklich</span><textarea id="d-like" data-d="like" maxlength="200">${d.like}</textarea></label><label class="field"><span>Darauf kann ich verzichten</span><textarea id="d-avoid" data-d="avoid" maxlength="200">${d.avoid}</textarea></label><p class="soft small">Diese beiden Sätze liest ${name} wörtlich.</p></div>`;
const dateChoice = (d, name) => html`<label class="check"><input type="checkbox" id="d-dates" data-c="showDates" ${d.showDates ? new Raw('checked') : ''}><span><b>Ausblick mit Terminen teilen</b><br><span class="soft">${name} sieht dann auch den Zyklustag und wann die nächsten Phasen ungefähr beginnen. Bleibt deine Periode aus, kann er sich das dann selbst ausrechnen. Ohne Haken sieht er nur die aktuelle Phase.</span></span></label>`;

const HISREL = { zusammen: 'Partner, wir wohnen zusammen', getrennt: 'Partner, getrennte Wohnungen', freundin: 'Guter Freund' };
function pageSetup() {
  const s = ui.setup, d = s.data, n = invite?.hostName || s.partner || 'Er', relation = invite?.relation || s.relation, max = new Date().toLocaleDateString('en-CA');
  const body = [
    () => html`<h1>${s.own ? 'So funktioniert SupportHer' : `${n} möchte dich besser verstehen`}</h1><p>${s.own ? 'Du trägst ein, wie dein Zyklus für dich ist. Dein Partner oder ein guter Freund bekommt dazu passende Tipps.' : `Mit SupportHer bekommt ${n} Tipps, die zu dir und deinem Zyklus passen. Eintragen kannst nur du.`}</p>
      ${steps([['Du füllst drei kurze Seiten aus', 'Zyklus, Einschätzungen von 1 bis 10 und was dir guttut. Schätzen reicht, ändern geht immer.'],
        s.own ? ['Du lädst ihn ein', 'Am Ende bekommst du einen Link zum Verschicken. Vorher sieht niemand etwas.'] : [`${n} bekommt Tipps`, 'Sie richten sich nach deinen Angaben und der aktuellen Phase.'],
        ['Du trägst deine Periode ein', 'Einmal antippen, wenn sie beginnt. Mehr braucht die App nicht, um die Phase zu kennen.'],
        ['Du kannst loben', 'Was gut war, bekommt er in seinen Tipps öfter zu sehen.']])}
      <p class="soft">Kein Konto, kein Passwort. Du kannst jederzeit pausieren oder alles löschen.</p>`,
    () => html`<h1>${s.own ? 'Mit wem möchtest du teilen?' : 'Was geteilt wird'}</h1>${s.own ? html`<div class="stack"><label class="field"><span>Dein Vorname</span><input id="s-name" data-s="name" value="${s.name}" maxlength="30" autocomplete="given-name"></label>
      <label class="field"><span>Sein Vorname</span><input id="s-partner" data-s="partner" value="${s.partner}" maxlength="40" autocomplete="off"></label>
      <fieldset><legend>Wer ist er für dich?</legend>${chips('hisrel', HISREL, s.relation, true)}</fieldset></div>` : ''}
      <div class="cols even"><div class="panel"><h3>${n} sieht</h3><ul class="stack"><li>deine aktuelle Phase</li><li>Tipps, die sich auf deine Angaben beziehen, auch mit einzelnen Werten</li><li>dein Lob und deine beiden persönlichen Sätze</li></ul></div>
      <div class="panel"><h3>${n} sieht nicht</h3><ul class="stack"><li>die Liste deiner Perioden</li><li>einen Hinweis, wenn deine Periode überfällig ist</li><li>die Liste deiner Einschätzungen</li></ul></div></div>
      ${dateChoice(d, n)}<label class="check"><input type="checkbox" id="consent" data-s="consent" ${s.consent ? new Raw('checked') : ''}><span><b>Ich stimme zu</b><br><span class="soft">Meine Angaben zu Zyklus und Befinden sind Gesundheitsdaten. Sie dürfen gespeichert und wie oben beschrieben für ${n} ausgewertet werden. Ich kann das jederzeit widerrufen.</span></span></label>`,
    () => html`<h1>Dein Zyklus</h1><label class="field"><span>Erster Tag deiner letzten Periode</span><input id="s-last" type="date" data-s="last" value="${s.last}" max="${max}"></label>${cycleForm(d)}`,
    () => html`<h1>Wie stark merkst du es?</h1><p class="soft">Schätz dich von 1 bis 10 ein. Danach richten sich die Tipps.</p>${ratingForm(d, relation)}`,
    () => html`<h1>Was dir guttut</h1>${likeForm(d, relation, n)}`
  ][s.step]();
  return html`<main><div class="in sect" style="max-width:720px"><div class="stack big" data-p="vor"><div class="steps" aria-label="Schritt ${s.step + 1} von 5">${[0, 1, 2, 3, 4].map(i => html`<i class="${i <= s.step ? 'on' : ''}"></i>`)}</div>${body}
    <div class="row"><button class="btn" data-a="next">${s.step === 4 ? 'Fertig' : s.step ? 'Weiter' : 'Los geht’s'}</button>${s.step ? html`<button class="btn alt" data-a="back">Zurück</button>` : html`<button class="link" data-a="decline">${s.own ? 'Zurück' : 'Nein danke'}</button>`}</div></div></div></main>`;
}
// Hilfe für die ersten Schritte, bis sie erledigt oder ausgeblendet ist
const share = code => html`<p class="code">${showCode(code)}</p><div class="row">${navigator.share ? html`<button class="btn" data-a="share" data-v="${linkOf(code)}">Link senden</button>` : ''}<button class="btn ${navigator.share ? 'alt' : ''}" data-a="copy" data-v="${linkOf(code)}">Link kopieren</button></div>`;
const shareHim = () => { const n = G.hostName; return html`<div class="panel" id="share"><h3>${n} einladen</h3>${shown?.id === 'him' ? html`<p>Schick ${n} diesen Link. Er funktioniert einmal, und ${n} muss nichts ausfüllen.</p>${share(shown.code)}`
  : G.invited ? html`<p>Deine Einladung ist noch offen. Ist der Link verloren gegangen, erstell einen neuen. Der alte gilt dann nicht mehr.</p><button class="btn alt" data-a="invitehim">Neuen Link erstellen</button>`
  : html`<p>${n} sieht noch nichts. Mit dem Link verbindet er sich mit dir und bekommt ab dann Tipps.</p><button class="btn" data-a="invitehim">Link für ${n} erstellen</button>`}</div>`; };
const hidden = k => mem.get('lotse-ok', {})[k];
const saveCode = () => html`<div class="panel"><h3>Zugangscode sichern</h3><p>Damit kommst du nach einem Handywechsel wieder hinein. Ein Passwort gibt es nicht. Speichere ihn zum Beispiel in deinen Notizen und zeig ihn niemandem.${iOS && !installed() ? ' Auf dem iPhone brauchst du ihn auch, wenn du die App später auf den Home-Bildschirm legst.' : ''}</p>${codeBox()}<button class="link" data-a="seen" data-v="code" style="justify-self:start">Ist gesichert</button></div>`;
const todoHer = () => { const a = [!G.linked && shareHim(), !DEMO && !hidden('code') && saveCode()].filter(Boolean); return a.length ? html`<div class="in sect"><section class="stack"><h2>Nächste Schritte</h2><div class="cols even todo">${a}</div></section></div>` : ''; };
const todoHim = () => { const a = DEMO ? [] : [!hidden('code') && saveCode(), !H.push && !hidden('push') && html`<div class="panel"><h3>Benachrichtigungen einschalten</h3><p>Dann erfährst du, wenn eine neue Phase beginnt oder sie dich lobt.${iOS && !installed() ? ' Auf dem iPhone brauchst du dafür die App auf dem Home-Bildschirm und deinen Zugangscode.' : ''}</p><button class="btn" data-a="tab" data-v="mehr">Einrichten</button><button class="link" data-a="seen" data-v="push" style="justify-self:start">Nicht jetzt</button></div>`].filter(Boolean);
  return a.length ? html`<div class="in sect"><section class="stack"><h2>Nächste Schritte</h2><div class="cols even todo">${a}</div></section></div>` : ''; };
function pageIhrHeute() {
  const s = G.status, d = G.data, p = s.phase && PHASES[s.phase], v = G.sees, n = G.hostName;
  const sub = s.late > 0 ? `Tag ${s.day}, Periode erwartet` : s.day ? `Tag ${s.day} von etwa ${s.L}` : '';
  const f = G.forecast.find(x => x.phase === 'periode');
  return html`<section class="hero"><div class="in">${dial({ segs: G.segments, len: s.L || G.segments.reduce((a, x) => a + x.len, 0), day: s.day && s.phase ? s.day : null, phase: s.phase, mid: p ? html`<b>${p.name}</b><span>${sub}</span>` : html`<b>Kein aktueller Stand</b>` })}
    <div class="say"><h1>${!p ? 'Trag deine letzte Periode ein' : s.late > 0 ? 'Deine Periode lässt sich Zeit' : f ? `Nächste Periode ${inDays(num(f.date) - num(G.today))}` : 'Schön, dass du da bist'}</h1>
      <p class="soft">${s.late > 0 ? `Ein paar Tage Abweichung sind normal. SupportHer sagt ${n} nichts davon. Wenn eine Schwangerschaft möglich ist, bringt ein Test Klarheit.` : p ? (G.varies ? 'Dein Zyklus schwankt, die Schätzung ist grob.' : p.spuerbar) : `Solange nichts Aktuelles vorliegt, sieht ${n} keine Phase und bekommt keine Tipps.`}</p>
      <button class="btn" data-a="started" ${d.starts.includes(G.today) ? new Raw('disabled') : ''}>${d.starts.includes(G.today) ? 'Für heute eingetragen' : 'Periode hat heute begonnen'}</button></div></div></section>${todoHer()}
    <div class="in sect cols even"><section class="stack"><h2>${G.linked ? `Das sieht ${n} gerade` : `Das würde ${n} heute sehen`}</h2><div class="sees">${v.state === 'pause' ? html`<p>Du hast die Freigabe pausiert. ${n} sieht nur das.</p>` : v.state !== 'aktiv' ? html`<p>Keine Phase, keine Tipps.</p>` : html`<h3>${PHASES[v.phase].name}: ${v.headline}</h3><ul>${v.tips.map(t => html`<li>${t.t}<br><span class="soft small">${t.y}</span></li>`)}</ul><p class="soft small">${v.dates ? 'Dazu Zyklustag und Ausblick mit Terminen.' : 'Keine Termine und keinen Zyklustag.'}</p>`}</div></section>
    <section class="stack"><h2>Deine Perioden</h2><form class="row" data-f="start"><label class="field" style="flex:1 1 170px"><span>Beginn nachtragen</span><input id="p-date" type="date" max="${G.today}" required></label><button class="btn alt" style="align-self:end">Eintragen</button></form>
      <div>${[...d.starts].reverse().map((x, i, a) => html`<div class="item"><span>${fmt(x, { day: 'numeric', month: 'long', year: 'numeric' })}${a[i + 1] ? html`<br><span class="soft small">${days(num(x) - num(a[i + 1]))} nach der vorigen</span>` : ''}</span><button class="link" data-a="unstart" data-v="${x}" aria-label="${fmt(x)} löschen">Löschen</button></div>`)}</div></section></div>`;
}
function pageLob() {
  const q = ui.praise, n = G.hostName, ph = q.phase || G.status.phase || 'periode';
  const keys = G.data.hormones === 'nein' ? ORDER : ['periode', 'gleich', 'vor'];
  return html`<div class="in sect cols even"><form class="stack big" data-f="praise" data-p="${ph}"><div class="stack"><h1>Das hat ${n} gut gemacht</h1><p class="soft">Dein Lob landet im Logbuch. Was du lobst, kommt in dieser Phase öfter in den Tipps vor.</p></div>
    <fieldset><legend>In welcher Phase?</legend>${chips('phase', Object.fromEntries(keys.map(k => [k, PHASES[k].name])), ph, true)}</fieldset><fieldset><legend>Was war gut?</legend>${chips('kinds', PRAISE, q.kinds)}</fieldset>
    <label class="field"><span>Ein paar Worte dazu, wenn du magst</span><textarea id="q-note" data-q="note" maxlength="300">${q.note}</textarea></label><button class="btn" style="justify-self:start">Lob abschicken</button></form>
    <section class="stack"><h2>Dein bisheriges Lob</h2>${G.praise.length ? logList(G.praise, true) : html`<p class="soft">Noch nichts geschrieben.</p>`}</section></div>`;
}
const pageIch = () => html`<div class="in sect" data-p="vor"><div class="stack"><h1>Über mich</h1><p class="soft">Änderungen werden sofort gespeichert.</p></div><div class="cols even" style="margin-top:28px"><section class="stack big">${ratingForm(G.data, G.relation)}</section><section class="stack big"><div class="stack"><h2>Zyklus</h2>${cycleForm(G.data)}</div>${likeForm(G.data, G.relation, G.hostName)}</section></div></div>`;
const pageFreigabe = () => html`<div class="in sect cols even" data-p="ruhig"><section class="stack"><h1>Freigabe</h1>${G.linked ? html`<div class="item"><span><b>${G.hostName}</b><br><span class="soft small">Verbunden</span></span><button class="link" data-a="unlink">Trennen</button></div>` : shareHim()}${dateChoice(G.data, G.hostName)}
    <label class="check"><input type="checkbox" id="d-paused" data-c="paused" ${G.data.paused ? new Raw('checked') : ''}><span><b>Pausieren</b><br><span class="soft">${G.hostName} sieht keine Phase und bekommt keine Tipps. Sinnvoll zum Beispiel bei Schwangerschaft, in der Stillzeit oder wenn du einfach nicht magst.</span></span></label></section>
  <section class="stack big">${DEMO ? '' : html`<div class="stack"><h2>Dein Zugangscode</h2><p class="soft">Damit kommst du nach einem Handywechsel wieder an deine Angaben. Heb ihn sicher auf. ${G.hostName} kennt ihn nicht.</p>${codeBox()}</div>`}
    <div class="stack"><h2>Alles löschen</h2><p class="soft">Deine Angaben und dein Lob werden sofort gelöscht. ${G.linked ? `${G.hostName} sieht nur, dass die Freigabe beendet ist.` : ''}</p><button class="btn bad" data-a="guestdelete" style="justify-self:start">Freigabe beenden und löschen</button></div></section></div>`;

// ---------- Start ----------
const steps = list => html`<ol class="walk">${list.map(([t, x]) => html`<li><div><b>${t}</b><p class="soft">${x}</p></div></li>`)}</ol>`;
const HOW = [['Sie trägt ein', 'Sie gibt ihren Zyklus ein und schätzt von 1 bis 10 ein, was sie wann merkt.'],
  ['Er bekommt Tipps', 'Er sieht, in welcher Phase sie gerade ist, was dahintersteckt und was ihr jetzt guttut.'],
  ['Sie gibt Rückmeldung', 'Hat er etwas gut gemacht, lobt sie ihn. So werden seine Tipps mit der Zeit besser.']];
const installHint = () => iOS && !installed() && !DEMO ? html`<div class="panel"><p><b>Auf dem iPhone:</b> Leg die App am besten zuerst auf den Home-Bildschirm. Tipp unten auf „Teilen“, dann auf „Zum Home-Bildschirm“, und öffne sie von dort. Nur so kommen Benachrichtigungen an.</p></div>` : '';
function pageStart() {
  const way = ui.f.way, back = html`<button type="button" class="link" data-a="way" data-v="">Zurück</button>`;
  const wrap = x => html`<div class="start"><div class="in">${x}</div></div>`;
  if (way === 'code') return wrap(html`<div class="stack"><h1>Code eingeben</h1><p>Hast du einen Link bekommen, tipp ihn einfach an. Mit dem Code geht es auch hier weiter.</p>
    <form class="stack" data-f="code"><label class="field"><span>Einladung oder dein Zugangscode</span><input id="c-code" autocomplete="off" autocapitalize="characters" spellcheck="false" required></label><button class="btn">Weiter</button>${back}</form></div>`);
  if (way === 'er') return wrap(html`<div class="stack"><h1>So geht es für dich weiter</h1>${steps([['Gib deinen Vornamen ein', 'Damit sie weiß, von wem die Einladung kommt.'], ['Schick ihr eine Einladung', 'Du legst ein Profil für sie an und bekommst einen Link zum Verschicken.'], ['Sie füllt alles aus', 'Danach erscheinen hier deine Tipps. Vorher bleibt die Seite leer.']])}
    ${installHint()}<form class="stack" data-f="create"><label class="field"><span>Dein Vorname</span><input id="c-name" autocomplete="given-name" maxlength="40" required></label><button class="btn">Loslegen</button>${back}</form></div>`);
  return wrap(html`${dial({ segs: plain(false), len: 28, day: 25, phase: 'vor', mid: '' })}
    <div class="stack"><h1>Verstehen, was heute zählt</h1>${steps(HOW)}</div>
    <div class="stack">${installHint()}<h2 style="text-align:center">Wer nutzt die App auf diesem Handy?</h2>
      <button class="btn pick" data-a="startown"><b>Ich bin die Frau</b>Ich trage meinen Zyklus ein und lade ihn danach ein.</button>
      <button class="btn pick" data-a="way" data-v="er"><b>Ich bin der Mann</b>Ich möchte Tipps bekommen und lade sie ein.</button>
      <button class="btn alt" data-a="way" data-v="code">Ich habe einen Code</button></div>`);
}
// Er wurde von ihr eingeladen
const pageJoin = () => html`<div class="start"><div class="in"><div class="stack"><h1>${invite.label} lädt dich ein</h1><p>${invite.label} hat ihren Zyklus und ihre Vorlieben schon eingetragen. Du musst nichts ausfüllen.</p>
  ${steps([['Du siehst ihre Phase', 'Jeden Tag steht hier, was gerade in ihrem Körper passiert.'], ['Du bekommst Tipps', 'Sie passen zu dem, was sie selbst angegeben hat.'], ['Du liest ihr Lob', 'Was gut ankam, steht im Logbuch und kommt öfter vor.']])}
  <p class="soft">Sie entscheidet, was du siehst, und kann die Verbindung jederzeit trennen.</p>
  ${me?.kind === 'host' ? html`<button class="btn" data-a="join">Mit ${invite.label} verbinden</button>` : html`<form class="stack" data-f="join"><label class="field"><span>Dein Vorname</span><input id="j-name" autocomplete="given-name" maxlength="40" value="${invite.hostName}" required></label><button class="btn">Verbinden</button></form>`}
  <button class="link" data-a="decline">Nein danke</button></div></div></div>`;

// ---------- Zeichnen ----------
function demoBar() {
  if (!DEMO) return '';
  const g = demo.guests(), names = Object.entries(g).map(([id]) => [id, demoNames[id]]).filter(x => x[1]);
  return html`<div class="demo"><div class="in"><span>Vorschau mit Beispieldaten</span><button class="link" data-a="day">Nächster Tag</button><button class="link" data-a="reset">Zurücksetzen</button><div class="seg"><button data-a="role" data-v="er" aria-pressed="${ui.role === 'er'}">Als Tom</button>${names.map(([id, n]) => html`<button data-a="role" data-v="${id}" aria-pressed="${ui.role === id}">Als ${n}</button>`)}</div></div></div>`;
}
let demoNames = {};
const HIS = { heute: pageHeute, logbuch: pageLogbuch, wissen: pageWissen, mehr: pageMehr }, HER = { heute: pageIhrHeute, lob: pageLob, ich: pageIch, freigabe: pageFreigabe };

function draw() {
  let out, phase = '';
  if (invite?.kind === 'partner') out = pageJoin();
  else if (ui.setup) out = html`<header class="top" data-p="vor"><div class="in"><span class="brand">${mark}SupportHer</span></div></header>${pageSetup()}`;
  else if (H) {
    if (!HIS[ui.tab]) ui.tab = 'heute';
    if (!H.profiles.some(p => p.id === ui.sel)) ui.sel = H.profiles[0]?.id ?? null;
    if (ui.tab === 'heute') phase = H.profiles.find(p => p.id === ui.sel)?.phase || '';
    out = html`<header class="top" data-p="${phase}"><div class="in"><span class="brand">${mark}SupportHer</span>${ui.tab === 'heute' && H.profiles.length ? html`<div class="who">${H.profiles.map(p => html`<button data-a="sel" data-v="${p.id}" aria-pressed="${p.id === ui.sel}">${p.label}</button>`)}</div>` : ''}</div></header>
      <main data-p="${phase}">${HIS[ui.tab]()}</main>${tabs([['heute', 'Heute'], ['logbuch', 'Logbuch', H.log.some(x => !x.seen)], ['wissen', 'Wissen'], ['mehr', 'Mehr']])}`;
  } else if (G) {
    if (!HER[ui.tab]) ui.tab = 'heute';
    if (ui.tab === 'heute') phase = G.status.phase || '';
    out = html`<header class="top" data-p="${phase}"><div class="in"><span class="brand">${mark}SupportHer</span><span class="soft">${G.linked ? `Geteilt mit ${G.hostName}` : 'Noch nicht geteilt'}</span></div></header>
      <main data-p="${phase}">${HER[ui.tab]()}</main>${tabs([['heute', 'Heute'], ['lob', 'Lob'], ['ich', 'Über mich'], ['freigabe', 'Freigabe']])}`;
  } else out = pageStart();
  app.innerHTML = demoBar() + String(out);
}
async function load() {
  H = G = null;
  if (DEMO) {
    await demo.ready;
    demoNames = Object.fromEntries((await call('host.view', { token: demo.host() })).profiles.filter(p => p.state !== 'beendet' && p.state !== 'offen').map(p => [p.id, p.label]));
    if (ui.role !== 'er' && !demoNames[ui.role]) ui.role = 'er';
    me = ui.role === 'er' ? { kind: 'host', code: demo.host() } : { kind: 'guest', code: demo.guests()[ui.role] };
  } else me = session.get();
  if (me && !ui.setup) {
    try { if (me.kind === 'host') H = await call('host.view', { token: me.code }); else G = await call('guest.view', { token: me.code }); }
    catch (e) {
      if (e.status === 401) { session.set(null); me = null; toast('Dieser Zugang besteht nicht mehr.'); }
      else { app.innerHTML = html`<div class="in sect"><div class="empty"><h2>Das hat nicht geklappt</h2><p>${e.message}</p><button class="btn" data-a="retry">Noch einmal versuchen</button></div></div>`; return; }
    }
  }
  draw();
}
async function go(tab) {
  ui.tab = tab; draw(); scrollTo(0, 0);
  if (H && tab === 'logbuch' && H.log.some(x => !x.seen)) { await call('host.seen', { token: me.code }); H.log.forEach(x => x.seen = true); draw(); }
}

// ---------- Eingaben ----------
let saveT, pending = {};
function saveSoon(ch) {
  Object.assign(G.data, ch); Object.assign(pending, ch); clearTimeout(saveT); saveT = setTimeout(flush, 500);
}
async function flush() {
  clearTimeout(saveT); if (!Object.keys(pending).length || me?.kind !== 'guest') return;
  const data = pending; pending = {};
  try { await call('guest.save', { token: me.code, data }); G = await call('guest.view', { token: me.code }); }
  catch (e) { pending = { ...data, ...pending }; toast('Noch nicht gespeichert', e.message); }
}
addEventListener('visibilitychange', () => { if (document.hidden) flush(); else if (!DEMO && me && !ui.setup && !invite && ui.tab === 'heute' && !$('#dlg').open) load(); });
const D = () => ui.setup ? ui.setup.data : G.data;
const change = ch => ui.setup ? Object.assign(ui.setup.data, ch) : saveSoon(ch);
const setStarts = async (starts, msg) => { await flush(); await call('guest.save', { token: me.code, data: { starts } }); await load(); toast(msg); };

const A = {
  tab: async v => { await flush(); await go(v); }, retry: () => load(),
  role: async v => { await flush(); ui.role = v; ui.setup = null; invite = null; ui.praise = { phase: null, kinds: [], note: '' }; ui.tab = 'heute'; await load(); scrollTo(0, 0); },
  day: async () => { await flush(); const got = []; await demo.nextDay(1, m => got.push(m)); await load(); if (got.length) toast(got[0].title, got[0].body); else toast('Ein Tag später', 'Keine neue Phase.'); },
  reset: async () => { pending = {}; await demo.reset(); ui.role = 'er'; ui.setup = null; invite = null; shown = null; ui.sel = null; ui.tab = 'heute'; await load(); },
  sel: v => { ui.sel = v; draw(); },
  tick: (v, b) => { const d = mem.get('lotse-done', {}), k = H.today + ui.sel, s = new Set(d[k] || []); s.has(v) ? s.delete(v) : s.add(v);
    mem.set('lotse-done', { ...Object.fromEntries(Object.entries(d).filter(([x]) => x.startsWith(H.today))), [k]: [...s] }); b.setAttribute('aria-pressed', s.has(v)); b.closest('li').classList.toggle('done', s.has(v)); },
  way: v => { ui.f.way = v; draw(); scrollTo(0, 0); },
  startown: () => { ui.f = {}; ui.setup = freshSetup(true); draw(); scrollTo(0, 0); },
  switchher: async () => { if (await confirmBox('Als Frau neu starten?', 'Dein bisheriger, noch leerer Zugang wird gelöscht. Danach trägst du deinen eigenen Zyklus ein.', 'Neu starten')) { await call('host.delete', { token: me.code }); session.set(null); me = null; H = null; shown = null; A.startown(); } },
  join: () => joinHer(),
  invitehim: async () => { const r = await call('guest.invite', { token: me.code }); shown = { id: 'him', code: r.invite }; G.invited = true; draw(); $('#share')?.scrollIntoView({ block: 'center' }); },
  unlink: async () => { if (await confirmBox('Verbindung trennen?', `${G.hostName} sieht danach nichts mehr. Deine Angaben bleiben bei dir, und du kannst neu einladen.`, 'Trennen')) { await flush(); await call('guest.unlink', { token: me.code }); shown = null; await load(); toast('Getrennt'); } },
  seen: v => { mem.set('lotse-ok', { ...mem.get('lotse-ok', {}), [v]: true }); draw(); },
  toggle: (v, b) => { const g = b.dataset.g, src = g === 'kinds' ? ui.praise.kinds : D()[g], next = src.includes(v) ? src.filter(x => x !== v) : [...src, v];
    if (g === 'kinds') ui.praise.kinds = next; else change({ [g]: next }); b.setAttribute('aria-pressed', next.includes(v)); },
  set: (v, b) => { const g = b.dataset.g; if (g === 'relation') ui.f.relation = v; else if (g === 'hisrel') ui.setup.relation = v; else if (g === 'phase') { ui.praise.phase = v; b.closest('form').dataset.p = v; } else change({ [g]: v });
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  next: async () => {
    const s = ui.setup;
    if (s.step === 1 && s.own && !(s.name.trim() && s.partner.trim())) return toast('Da fehlt noch ein Name', 'Trag bitte beide Vornamen ein.');
    if (s.step === 1 && !s.consent) return toast('Bitte stimme zuerst zu', 'Ohne deine Zustimmung wird nichts gespeichert.');
    if (s.step === 2 && !s.last && s.data.hormones !== 'dauer') return toast('Wann hat deine letzte Periode begonnen?', 'Ein ungefähres Datum reicht.');
    if (s.step < 4) { s.step++; draw(); return scrollTo(0, 0); }
    const data = { ...s.data, starts: s.last ? [s.last] : [] };
    const r = s.own ? await call('guest.create', { name: s.name, partner: s.partner, relation: s.relation, consent: true, data }) : await call('guest.accept', { invite: invite.code, consent: true, data });
    if (DEMO) ui.role = Object.entries(demo.guests()).find(([, c]) => c === r.token)[0]; else session.set({ kind: 'guest', code: r.token });
    ui.setup = null; invite = null; shown = null; ui.tab = 'heute'; ui.f = {}; await load(); scrollTo(0, 0);
    toast('Geschafft', DEMO ? 'So sieht ihre Seite aus.' : s.own ? `Jetzt kannst du ${s.partner.trim()} einladen.` : 'Deine Angaben sind gespeichert.');
  },
  back: () => { ui.setup.step--; draw(); scrollTo(0, 0); },
  decline: async () => { const own = ui.setup?.own; invite = null; ui.setup = null; await load(); if (!own) toast('Alles klar', 'Es wurde nichts gespeichert.'); },
  openinvite: async v => { await openInvite(v); },
  reinvite: async v => { const r = await call('host.reinvite', { token: me.code, id: v }); shown = { id: v, code: r.invite }; draw(); },
  remove: async v => { const p = H.profiles.find(x => x.id === v); if (await confirmBox(`${p.label} entfernen?`, p.own ? 'Du siehst dann nichts mehr von ihr. Ihre Angaben behält sie.' : 'Profil und Logbucheinträge werden gelöscht. Auch ihr Zugang endet.', 'Entfernen')) { await call('host.remove', { token: me.code, id: v }); await load(); } },
  copy: async v => { try { await navigator.clipboard.writeText(v); toast('Kopiert'); } catch { toast('Kopieren ging nicht', 'Markiere den Text und kopier ihn von Hand.'); } },
  share: async v => { try { await navigator.share({ text: me.kind === 'host' ? 'Ich möchte besser verstehen, was dir wann guttut. Tipp auf den Link, dort wird alles kurz erklärt:' : 'Hier siehst du, wie es mir gerade geht und was mir guttut. Tipp auf den Link, du musst nichts ausfüllen:', url: v }); } catch { /* abgebrochen */ } },
  showcode: () => { ui.f.showcode = true; draw(); },
  pushon: async () => {
    if (await Notification.requestPermission() !== 'granted') return toast('Nicht erlaubt', 'Du kannst Benachrichtigungen in den Einstellungen des Geräts freigeben.');
    const reg = await navigator.serviceWorker.ready, k = atob((await call('push.key')).key.replace(/-/g, '+').replace(/_/g, '/'));
    const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(k, c => c.charCodeAt(0)) });
    await call('host.push', { token: me.code, subscription: sub.toJSON() }); await load(); toast('Benachrichtigungen sind an');
  },
  pushoff: async () => { await (await (await navigator.serviceWorker.ready).pushManager.getSubscription())?.unsubscribe(); await call('host.push', { token: me.code, off: true }); await load(); },
  logout: async () => { if (await confirmBox('Abmelden?', 'Ohne deinen Zugangscode kommst du nicht zurück.', 'Abmelden')) { session.set(null); ui.f = {}; await load(); } },
  hostdelete: async () => { if (await confirmBox('Konto löschen?', 'Dein Konto und die von dir angelegten Profile samt Angaben werden sofort gelöscht. Frauen, die selbst gestartet sind, behalten ihre Angaben.', 'Löschen')) { await call('host.delete', { token: me.code }); session.set(null); ui.f = {}; await load(); } },
  started: () => setStarts([...G.data.starts, G.today], 'Eingetragen'),
  unstart: v => setStarts(G.data.starts.filter(x => x !== v), 'Gelöscht'),
  unpraise: async v => { await call('guest.unpraise', { token: me.code, id: v }); await load(); },
  guestdelete: async () => { if (await confirmBox('Wirklich alles löschen?', 'Das lässt sich nicht rückgängig machen.', 'Alles löschen')) { pending = {}; await call('guest.delete', { token: me.code }); if (DEMO) ui.role = 'er'; else session.set(null); ui.f = {}; await load(); toast('Gelöscht', 'Deine Angaben sind weg.'); } }
};
const F = {
  create: async () => { const r = await call('host.create', { name: $('#c-name').value }); session.set({ kind: 'host', code: r.token }); ui.tab = 'mehr'; await load(); },
  code: async () => { const c = $('#c-code').value.split('#ein=').pop(); const r = await call('code.check', { code: c }); if (r.kind !== 'host' && r.kind !== 'guest') return openInvite(c, r);
    if (me) throw new Error('Das ist ein Zugangscode und keine Einladung.'); session.set({ kind: r.kind, code: cleanCode(c) }); ui.f = {}; await load(); },
  invite: async () => { const r = await call('host.invite', { token: me.code, label: $('#n-label').value, relation: ui.f.relation || 'zusammen' }); shown = { id: r.id, code: r.invite }; ui.f = {}; await load(); $('.code, [data-a=openinvite]')?.scrollIntoView({ block: 'center' }); },
  join: () => joinHer($('#j-name').value),
  start: async () => { const v = $('#p-date').value; await setStarts([...new Set([...G.data.starts, v])], 'Eingetragen'); },
  praise: async () => { const q = ui.praise; await call('guest.praise', { token: me.code, phase: q.phase || G.status.phase || 'periode', kinds: q.kinds, note: q.note }); ui.praise = { phase: null, kinds: [], note: '' }; await load(); toast(G.linked ? 'Abgeschickt' : 'Gespeichert', G.linked ? `${G.hostName} findet dein Lob im Logbuch.` : `${G.hostName} liest es, sobald er verbunden ist.`); }
};
async function openInvite(code, r) { r ||= await call('code.check', { code }); if (r.kind === 'host' || r.kind === 'guest') throw new Error('Das ist keine Einladung.');
  if (!DEMO && me && !(me.kind === 'host' && r.kind === 'partner')) throw new Error(me.kind === 'host' ? 'Dieser Link ist für sie. Schick ihn weiter, statt ihn selbst zu öffnen.' : 'Dieses Handy ist schon mit deinen eigenen Angaben verbunden.');
  invite = { code, ...r }; ui.setup = r.kind === 'invite' ? freshSetup(false) : null; draw(); scrollTo(0, 0); }
async function joinHer(name) {
  const r = await call('host.join', { invite: invite.code, token: me?.kind === 'host' ? me.code : undefined, name }), n = invite.label;
  if (r.token) session.set({ kind: 'host', code: r.token });
  invite = null; ui.f = {}; ui.sel = r.id; ui.tab = 'heute'; await load(); scrollTo(0, 0); toast('Verbunden', `Ab jetzt bekommst du Tipps für ${n}.`);
}

let busy = false;
async function run(fn) { if (busy) return; busy = true; try { await fn(); } catch (e) { toast('Das hat nicht geklappt', e.message); } finally { busy = false; } }
app.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) run(() => A[b.dataset.a](b.dataset.v, b)); });
app.addEventListener('submit', e => { e.preventDefault(); const k = e.target.dataset.f; if (k) run(() => F[k]()); });
app.addEventListener('input', e => {
  const t = e.target, s = t.dataset;
  if (s.r) { const v = +t.value; t.style.setProperty('--v', `${(v - 1) / 9 * 100}%`); t.parentElement.querySelector('output').textContent = v; change({ ratings: { ...D().ratings, [s.r]: v } }); }
  else if (s.d) { if (t.type !== 'number') change({ [s.d]: t.value }); }
  else if (s.q) ui.praise[s.q] = t.value;
  else if (s.u) ui.f[s.u] = t.value;
  else if (s.s) ui.setup[s.s] = t.type === 'checkbox' ? t.checked : t.value;
});
app.addEventListener('change', e => {
  const t = e.target, s = t.dataset;
  if (s.d && t.type === 'number') { const v = Math.min(+t.max, Math.max(+t.min, Math.round(+t.value || +t.min))); t.value = v; change({ [s.d]: v }); }
  if (s.c === 'discreet') run(async () => { await call('host.push', { token: me.code, discreet: t.checked }); H.discreet = t.checked; });
  else if (s.c) change({ [s.c]: t.checked });
});

// ---------- Los ----------
addEventListener('hashchange', () => { if (/^#ein=/.test(location.hash)) location.reload(); });
async function boot(saved) {
  if (saved?.ui) { ui = { ...ui, ...saved.ui, setup: null }; }
  const m = location.hash.match(/^#ein=(.+)$/);
  if (m) {
    history.replaceState(null, '', location.pathname);
    if (!DEMO) { await load(); return openInvite(m[1]).catch(e => infoBox('Der Link lässt sich nicht öffnen', e.status === 404 ? 'Er wurde schon benutzt oder durch einen neuen ersetzt. Bitte um einen neuen Link. Warst du schon verbunden, melde dich mit deinem Zugangscode an.' : e.message)); }
  }
  await load();
}
self.claude?.hot?.snapshot?.(() => ({ ui: { ...ui, setup: null, f: { ...ui.f, showcode: false } } }));
if (self.claude?.hot?.ready) self.claude.hot.ready(boot); else boot(self.claude?.hot?.data);
if (!DEMO && 'serviceWorker' in navigator) {
  let had = !!navigator.serviceWorker.controller;        // neue Version sofort zeigen, aber keine Eingaben verwerfen
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !ui.setup && !invite && ui.tab === 'heute') location.reload(); had = true; });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}
