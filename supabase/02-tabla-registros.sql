-- Tabla de ejemplo. Para otra tabla: cambiar nombre y columnas, y repetir
-- siempre los 5 pasos: tabla, RLS, GRANT, políticas y Realtime.

create table public.registros (
  id bigint generated always as identity primary key,
  titulo text not null,
  descripcion text,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users (id) default auth.uid()
);

alter table public.registros enable row level security;

grant select, insert, update, delete on public.registros to authenticated;

create policy "Lectura para usuarios autenticados"
on public.registros for select to authenticated
using (true);

create policy "Admin puede insertar"
on public.registros for insert to authenticated
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admin puede actualizar"
on public.registros for update to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admin puede eliminar"
on public.registros for delete to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Realtime: avisa a los navegadores cuando la tabla cambia
-- (solo la agrega si todavía no está en la publicación)
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'registros'
  ) then
    alter publication supabase_realtime add table public.registros;
  end if;
end $$;