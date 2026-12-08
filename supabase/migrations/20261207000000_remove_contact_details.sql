-- Owner's request (2 Dec 2026): take +254 722 311 578 and Laban Molonko's email off the site.
-- +254 181 625 428 becomes the main number. Only changes the row if it still holds the old values,
-- so later edits made in the dashboard are never overwritten.
update public.site_settings
set
  primary_phone = case when primary_phone = '+254 722 311 578' then '+254 181 625 428' else primary_phone end,
  phones = array_remove(phones, '+254 722 311 578'),
  emails = array_remove(emails, 'labanmolonko@iacentre.co.ke')
where id = 1
  and (primary_phone = '+254 722 311 578'
       or '+254 722 311 578' = any(phones)
       or 'labanmolonko@iacentre.co.ke' = any(emails));
