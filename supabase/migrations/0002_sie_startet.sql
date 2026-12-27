-- Sie kann die App zuerst haben und ihn einladen. Ergänzt nur, vorhandene Daten bleiben unverändert.
alter table lotse.profiles
  alter column host_id drop not null,
  add column partner_hash text unique,                    -- ihre offene Einladung an ihn
  add column partner_name text not null default '',       -- so nennt sie ihn, bis er dabei ist
  add column own boolean not null default false;          -- gehört ihr: bleibt bestehen, wenn er geht
