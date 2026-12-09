# Chile en Ruta

Primera versión web de Chile en Ruta, construida con React, Vite y Supabase.

## Requisitos
- Node.js 20 o superior
- Una cuenta de Supabase (el proyecto ya creado se puede reutilizar)

## Ejecutar en tu computador
1. Descomprime el ZIP.
2. Abre una terminal dentro de la carpeta `chile-en-ruta`.
3. Ejecuta `npm install`.
4. Copia `.env.example` como `.env.local`.
5. Completa `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` con los datos de Supabase.
6. Ejecuta `npm run dev`.

Sin variables de Supabase, la web muestra destinos de demostración y el formulario explica que falta conectar la base de datos.

## Base de datos
La migración inicial está en `supabase/migrations/202612080001_initial_chile_en_ruta.sql`.
Si ya aplicaste esta migración en el proyecto Supabase, no necesitas ejecutarla otra vez.

## Publicar gratis en Vercel
1. Sube el contenido de esta carpeta a un repositorio GitHub.
2. Entra en https://vercel.com e inicia sesión con GitHub.
3. Selecciona **Add New → Project** y elige `chile-en-ruta`.
4. Vercel detectará Vite. Build command: `npm run build`. Output directory: `dist`.
5. En Environment Variables agrega `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`.
6. Pulsa Deploy.

## Seguridad
Nunca pongas la clave `service_role` ni secretos de Supabase en el frontend. Usa solamente la clave pública/publishable y políticas RLS.
