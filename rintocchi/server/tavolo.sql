-- Le partite di Rintocchi, in uno schema che l'API pubblica non espone: ci arriva solo la funzione sul server.
create schema rintocchi;
revoke all on schema rintocchi from public, anon, authenticated;
create table rintocchi.partite (cod text primary key, ver int not null default 1, stato jsonb not null, mossa timestamptz not null default now());
create table rintocchi.presenze (cod text not null references rintocchi.partite on delete cascade, io text not null, se text not null, visto timestamptz not null default now(), primary key (cod, io));
create index on rintocchi.partite (mossa);
alter table rintocchi.partite enable row level security;
alter table rintocchi.presenze enable row level security;

-- Aprire una partita cancella quelle ferme da più di un giorno.
create function public.rintocchi_crea(p_cod text, p_stato jsonb) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  delete from rintocchi.partite where mossa < now() - interval '1 day';
  if (select count(*) from rintocchi.partite) >= 200 then return false; end if;
  insert into rintocchi.partite (cod, stato) values (p_cod, p_stato) on conflict do nothing;
  return true;
end $$;

-- Legge la partita e segna che questo telefono c'è.
create function public.rintocchi_leggi(p_cod text, p_io text, p_se text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare p rintocchi.partite; prima timestamptz;
begin
  select * into p from rintocchi.partite where cod = p_cod; if not found then return null; end if;
  select visto into prima from rintocchi.presenze where cod = p_cod and io = p_io;
  if prima is not null or (select count(*) from rintocchi.presenze where cod = p_cod) < 60 then
    insert into rintocchi.presenze (cod, io, se) values (p_cod, p_io, p_se) on conflict (cod, io) do update set visto = now(), se = excluded.se;
  end if;
  return jsonb_build_object('ver', p.ver, 'stato', p.stato, 'arrivato', prima is null or prima < now() - interval '25 seconds',
    'presenti', (select coalesce(jsonb_agg(io), '[]') from rintocchi.presenze where cod = p_cod and visto > now() - interval '25 seconds'));
exception when foreign_key_violation then return null;
end $$;

-- Salva solo se nessuno ha salvato nel frattempo.
create function public.rintocchi_salva(p_cod text, p_ver int, p_stato jsonb) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  update rintocchi.partite set ver = ver + 1, stato = p_stato, mossa = now() where cod = p_cod and ver = p_ver; return found;
end $$;

-- «se» è la pagina aperta: se il telefono l'ha già riaperta, l'addio della vecchia non conta.
create function public.rintocchi_via(p_cod text, p_io text, p_se text) returns boolean language sql security definer set search_path = '' as $$
  with x as (delete from rintocchi.presenze where cod = p_cod and io = p_io and se = p_se returning 1) select exists (select 1 from x) $$;
create function public.rintocchi_elimina(p_cod text) returns void language sql security definer set search_path = '' as $$
  delete from rintocchi.partite where cod = p_cod $$;

revoke all on function public.rintocchi_crea(text, jsonb), public.rintocchi_leggi(text, text, text), public.rintocchi_salva(text, int, jsonb), public.rintocchi_via(text, text, text), public.rintocchi_elimina(text) from public, anon, authenticated;
grant execute on function public.rintocchi_crea(text, jsonb), public.rintocchi_leggi(text, text, text), public.rintocchi_salva(text, int, jsonb), public.rintocchi_via(text, text, text), public.rintocchi_elimina(text) to service_role;
