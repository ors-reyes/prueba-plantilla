-- Asigna roles a los usuarios. Ejecutar DESPUÉS de crear cada usuario en
-- Authentication → Users (con "Auto Confirm User").
-- Roles disponibles: 'viewer' (lector) y 'admin'.
-- El rol se guarda en app_metadata, que el usuario NO puede modificar.
-- Cambios de rol: el usuario debe cerrar sesión y volver a entrar.

update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "viewer"}'::jsonb
where email = 'lector@ejemplo.com';

update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
where email = 'admin@ejemplo.com';

-- Comprobación: cada usuario debe mostrar su "role"
select email, raw_app_meta_data from auth.users;