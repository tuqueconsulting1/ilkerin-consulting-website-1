-- Clients from the client slide of the Sun King presentation (Dec 2026) that were not yet on the site.
-- Logos are bundled in /public/clients. Skips any name already in the table, so it is safe to re-run
-- and never duplicates a client added by hand in the dashboard.
insert into public.clients (name, logo_url, sort_order)
select v.name, v.logo_url, v.sort_order
from (values
  ('Access Bank', '/clients/access-bank.png', 210),
  ('Crown Paints Kenya', '/clients/crown-paints.png', 220),
  ('Nyayo Tea Zones Development Corporation', '/clients/nyayo-tea-zones.png', 230),
  ('Taita Taveta University', '/clients/taita-taveta-university.png', 240),
  ('Apeiro', '/clients/apeiro.png', 250),
  ('Zaoshinani', '/clients/zaoshinani.png', 260),
  ('FISTR', '/clients/fistr.png', 270),
  ('Tuque Consulting', '/clients/tuque-consulting.png', 280)
) as v(name, logo_url, sort_order)
where not exists (select 1 from public.clients c where lower(c.name) = lower(v.name));
