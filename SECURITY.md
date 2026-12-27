# Seguridad · UTI App

Esta aplicación maneja datos clínicos. La seguridad es máxima y se aplica en cada cambio.

## Autenticación y autorización

- La sesión se valida con `supabase.auth.getClaims()`. No se confía en el objeto de usuario de la cookie.
- Los roles y el estado activo viven en tablas de la base, nunca en `user_metadata`.
- `user_metadata` es editable por el usuario y no se usa en políticas RLS ni en decisiones de acceso.
- Cada mutación valida la sesión, el rol y el input con Zod antes de escribir.

## Secretos

- `SUPABASE_SECRET_KEY` y `createAdminClient()` solo existen en servidor (`import "server-only"`).
- Ninguna clave secreta va en `NEXT_PUBLIC_` ni en componentes cliente.
- Las cookies de sesión las escribe `@supabase/ssr`. El access token no se copia a `localStorage`.

## Base de datos

- RLS activo en cada tabla de un schema expuesto.
- `TO authenticated` sin predicado de fila no alcanza. Toda política combina autenticación y autorización.
- Las políticas de `UPDATE` llevan `USING` y `WITH CHECK`.
- Las vistas usan `security_invoker = true`.
- Las funciones `SECURITY DEFINER` viven fuera de `public`, revocan `EXECUTE` de `PUBLIC` y comprueban identidad.
- Las consultas piden columnas explícitas. No se usa `select("*")` con datos clínicos.

## Datos clínicos

- No se registran en logs RUT, diagnósticos, evoluciones, tokens ni cuerpos clínicos.
- No se guardan pacientes ni fichas en `localStorage`.
- Las listas se paginan o limitan. No se trae la tabla entera.

## Cabeceras

- `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`.
- `Strict-Transport-Security` en producción.
- `poweredByHeader` desactivado.
