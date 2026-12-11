-- Leads do formulário do site (forxdigital.com.br).
-- Rode no Supabase: SQL Editor → New query → cole e execute.
-- Quem grava é a rota /api/leads, com a service role key (só no servidor).

create table public.site_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  nome text not null,
  whatsapp text not null,
  negocio text,
  instagram text,
  origem_botao text,
  utm_source text, utm_medium text, utm_campaign text, utm_term text,
  gclid text, fbclid text, landing_page text,
  status text default 'novo'
);

alter table public.site_leads enable row level security;
-- sem policies públicas: só a service role insere/lê
