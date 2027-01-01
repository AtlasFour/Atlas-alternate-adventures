-- Le partite di Scarabocchi, in uno schema a parte che l'API pubblica non espone.
-- Ci arriva solo la funzione sul server, attraverso le funzioni scarabocchi_* riservate a service_role.
create schema scarabocchi;
revoke all on schema scarabocchi from public, anon, authenticated;

create table scarabocchi.partite (cod text primary key, ver int not null default 1, stato jsonb not null, mossa timestamptz not null default now());
create table scarabocchi.presenze (cod text not null references scarabocchi.partite on delete cascade, io text not null, se text not null, visto timestamptz not null default now(), primary key (cod, io));
create table scarabocchi.disegni (cod text not null references scarabocchi.partite on delete cascade, k text not null, d text not null, peso int not null, primary key (cod, k));
create index on scarabocchi.partite (mossa);
alter table scarabocchi.partite enable row level security;
alter table scarabocchi.presenze enable row level security;
alter table scarabocchi.disegni enable row level security;

-- Aprire una partita cancella quelle ferme da più di un giorno. I due limiti proteggono lo spazio del progetto.
create function public.scarabocchi_crea(p_cod text, p_stato jsonb) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  delete from scarabocchi.partite where mossa < now() - interval '1 day';
  if (select count(*) from scarabocchi.partite) >= 200 or (select coalesce(sum(peso), 0) from scarabocchi.disegni) > 150000000 then return false; end if;
  insert into scarabocchi.partite (cod, stato) values (p_cod, p_stato) on conflict do nothing;
  return true;
end $$;

-- Legge la partita e segna che questo telefono c'è. «arrivato» dice se prima non c'era.
create function public.scarabocchi_leggi(p_cod text, p_io text, p_se text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare p scarabocchi.partite; prima timestamptz;
begin
  select * into p from scarabocchi.partite where cod = p_cod; if not found then return null; end if;
  select visto into prima from scarabocchi.presenze where cod = p_cod and io = p_io;
  if prima is not null or (select count(*) from scarabocchi.presenze where cod = p_cod) < 60 then
    insert into scarabocchi.presenze (cod, io, se) values (p_cod, p_io, p_se) on conflict (cod, io) do update set visto = now(), se = excluded.se;
  end if;
  return jsonb_build_object('ver', p.ver, 'stato', p.stato, 'arrivato', prima is null or prima < now() - interval '25 seconds',
    'presenti', (select coalesce(jsonb_agg(io), '[]') from scarabocchi.presenze where cod = p_cod and visto > now() - interval '25 seconds'));
exception when foreign_key_violation then return null;
end $$;

-- Salva solo se nessuno ha salvato nel frattempo.
create function public.scarabocchi_salva(p_cod text, p_ver int, p_stato jsonb, p_disegni jsonb) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  update scarabocchi.partite set ver = ver + 1, stato = p_stato, mossa = now() where cod = p_cod and ver = p_ver; if not found then return false; end if;
  insert into scarabocchi.disegni (cod, k, d, peso) select p_cod, x.key, x.value, octet_length(x.value) from jsonb_each_text(p_disegni) x on conflict do nothing;
  return true;
end $$;

create function public.scarabocchi_disegni(p_cod text, p_k text[]) returns jsonb language sql security definer set search_path = '' as $$
  select coalesce(jsonb_object_agg(k, d::jsonb), '{}') from scarabocchi.disegni where cod = p_cod and k = any(p_k) $$;
-- «se» è la pagina aperta: se il telefono l'ha già riaperta, l'addio della vecchia non conta.
create function public.scarabocchi_via(p_cod text, p_io text, p_se text) returns boolean language sql security definer set search_path = '' as $$
  with x as (delete from scarabocchi.presenze where cod = p_cod and io = p_io and se = p_se returning 1) select exists (select 1 from x) $$;
create function public.scarabocchi_elimina(p_cod text) returns void language sql security definer set search_path = '' as $$
  delete from scarabocchi.partite where cod = p_cod $$;

revoke all on function public.scarabocchi_crea(text, jsonb), public.scarabocchi_leggi(text, text, text), public.scarabocchi_salva(text, int, jsonb, jsonb), public.scarabocchi_disegni(text, text[]), public.scarabocchi_via(text, text, text), public.scarabocchi_elimina(text) from public, anon, authenticated;
grant execute on function public.scarabocchi_crea(text, jsonb), public.scarabocchi_leggi(text, text, text), public.scarabocchi_salva(text, int, jsonb, jsonb), public.scarabocchi_disegni(text, text[]), public.scarabocchi_via(text, text, text), public.scarabocchi_elimina(text) to service_role;
