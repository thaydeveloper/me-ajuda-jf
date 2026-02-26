alter table public.reports
  add column if not exists district  text,
  add column if not exists reference text;

create index if not exists reports_district_idx on public.reports (district);
