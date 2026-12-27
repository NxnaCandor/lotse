-- Einmalig ausführen, nachdem die Edge Function läuft. Das Geheimnis liest der Zeitplan selbst aus lotse.config.
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('lotse-push', '*/15 * * * *', $$
  select net.http_post(
    url := 'https://zetnizeeuvoodgwcjrwx.supabase.co/functions/v1/lotse',
    headers := jsonb_build_object('content-type', 'application/json', 'x-cron-secret', (select value from lotse.config where key = 'cron_secret')),
    body := '{"action":"push"}'::jsonb)
$$);
