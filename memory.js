// Kleine Datenbank im Speicher, für die Vorschau und die Tests.
export function memoryDb(t = { hosts: [], profiles: [], praise: [] }, changed = () => {}) {
  const hit = q => r => Object.entries(q).every(([k, v]) => r[k] === v), copy = x => structuredClone(x);
  const drop = (n, q) => {
    const gone = t[n].filter(hit(q)); t[n] = t[n].filter(r => !gone.includes(r));
    for (const g of gone) { if (n === 'hosts') drop('profiles', { host_id: g.id }); if (n === 'profiles') drop('praise', { profile_id: g.id }); }
  };
  return {
    tables: t,
    select: async (n, q) => copy(t[n].filter(hit(q))),
    insert: async (n, row) => { t[n].push(copy(row)); changed(); },
    update: async (n, q, ch) => { t[n].filter(hit(q)).forEach(r => Object.assign(r, copy(ch))); changed(); },
    remove: async (n, q) => { drop(n, q); changed(); }
  };
}
