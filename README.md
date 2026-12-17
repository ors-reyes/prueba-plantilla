# Plantilla Next.js + Supabase

Sitio multi sección con rutas públicas y privadas, roles (lector/admin),
CRUD, descarga CSV, actualización en tiempo real, CSS nativo y hooks
personalizados.

## Puesta en marcha de un proyecto nuevo

1. Crear el repositorio desde esta plantilla y clonarlo.
2. `npm install`
3. Editar `src/config/site.js` (nombre, descripción, menú) y el campo
   `name` de `package.json`.
4. Crear un proyecto nuevo en Supabase y desactivar
   Authentication → Sign In / Providers → "Allow new users to sign up".
5. Copiar `.env.example` a `.env.local` y completar la URL y la clave
   publishable del proyecto.
6. Crear los usuarios en Authentication → Users (con "Auto Confirm User").
7. En el SQL Editor de Supabase, ejecutar en orden los archivos de
   `/supabase` (ajustando los correos en `01-roles.sql`).
8. `npm run dev` y entrar a `/acceso`.

## Estructura

- `src/app/(public)`: páginas públicas (con navbar y footer)
- `src/app/(private)`: zona privada protegida por `src/proxy.js`
- `src/app/(auth)`: login
- `src/components`: `layout`, `sections`, `ui` y `RealtimeRefresh`
- `src/hooks`: useDarkMode, useIntersectionObserver, useModal
- `src/lib`: clientes de Supabase y helper de roles
- `src/config/site.js`: nombre, descripción y menú del sitio
- `supabase/`: scripts SQL

## Reglas a recordar

- Cada tabla nueva necesita: RLS + GRANT + políticas.
- Para que una tabla se actualice en vivo: agregarla a la publicación
  `supabase_realtime` y colocar `<RealtimeRefresh table="..." />` junto
  a su listado.
- Los roles van en `app_metadata`, nunca en `user_metadata`.
- Cambios de rol: el usuario debe cerrar sesión y volver a entrar.
- Nunca poner la clave `secret` en variables `NEXT_PUBLIC_`.
- Rutas privadas nuevas: agregar el prefijo en `PRIVATE_PREFIXES`
  (`src/lib/supabase/proxy.js`) y en el `matcher` de `src/proxy.js`.
- Antes de publicar: `npm run build` debe pasar sin errores.