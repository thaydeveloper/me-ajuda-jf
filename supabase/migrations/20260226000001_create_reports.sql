-- Extensão UUID
create extension if not exists "uuid-ossp";

-- Tabela de pedidos de ajuda
create table if not exists public.reports (
  id            uuid primary key default uuid_generate_v4(),
  created_at    timestamptz not null default now(),
  category      text not null check (category in (
                  'resgate','abrigo','alimentos','agua',
                  'roupas','medicamentos','voluntarios','limpeza','outros'
                )),
  urgency       text not null check (urgency in ('critico','alto','medio')),
  description   text not null,
  location_name text not null,
  lat           float8,
  lng           float8,
  contact       text,
  status        text not null default 'aberto'
                  check (status in ('aberto','em_andamento','resolvido'))
);

-- Índices
create index if not exists reports_created_at_idx on public.reports (created_at desc);
create index if not exists reports_urgency_idx    on public.reports (urgency);
create index if not exists reports_category_idx   on public.reports (category);
create index if not exists reports_status_idx     on public.reports (status);

-- RLS
alter table public.reports enable row level security;

create policy "leitura_publica" on public.reports
  for select using (true);

create policy "insercao_publica" on public.reports
  for insert with check (true);

-- Realtime
alter publication supabase_realtime add table public.reports;
