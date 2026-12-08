-- Seed data (contact details taken from the current ilkerinconsulting.com site).
insert into public.site_settings (
  id, company_name, tagline, primary_phone, phones, primary_email, emails,
  address, map_url, hero_title, hero_subtitle
) values (
  1,
  'Ilkerin Consulting',
  'Driving Excellence in the Digital Financial Services sector',
  '+254 181 625 428',
  array['+254 181 625 428', '+254 714 172 460', '+254 752 588 674'],
  'info@ilkerinconsulting.com',
  array['info@ilkerinconsulting.com', 'info@iacentre.co.ke', 'kamathilimukii@iacentre.co.ke'],
  'I&A Centre, Regent Court, Block B, Argwings Kodhek Road, P.O Box 13542-00100, Nairobi, Kenya',
  null,
  'Driving Excellence in the Digital Financial Services sector',
  'Your trusted navigator in the ever-changing financial landscape.'
)
on conflict (id) do update set
  company_name  = excluded.company_name,
  tagline       = excluded.tagline,
  primary_phone = excluded.primary_phone,
  phones        = excluded.phones,
  primary_email = excluded.primary_email,
  emails        = excluded.emails,
  address       = excluded.address,
  hero_title    = excluded.hero_title,
  hero_subtitle = excluded.hero_subtitle;
