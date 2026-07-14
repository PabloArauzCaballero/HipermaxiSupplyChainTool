# Hipermaxi Supply Chain — Frontend

Frontend Next.js App Router integrado con el backend NestJS. Implementa las vistas administrativas y operativas de los diseños Stitch con la identidad visual azul/naranja de Hipermaxi.

## Inicio local

```bash
cp .env.example .env.local
yarn install
yarn dev
```

El frontend usa el puerto `3000` y espera el backend en `http://localhost:3100/api`.

## Variables

- `BACKEND_URL`: URL privada del backend usada solo por los Route Handlers.
- `NEXT_PUBLIC_APP_URL`: origen público del frontend, necesario para el callback SSO.
- `NEXT_PUBLIC_EMPLOYEE_SSO_URL`: inicio de sesión corporativo.
- `SESSION_COOKIE_NAME`: nombre de la cookie HttpOnly.

## Seguridad de sesión

El navegador nunca guarda el JWT en `localStorage`: el token queda en una cookie `HttpOnly`, `SameSite=Lax` y `Secure` en producción. Los Route Handlers actúan como BFF, agregan el Bearer al solicitar el backend y eliminan la cookie ante un `401`.

El middleware comprueba presencia, expiración y roles para redirigir a `/login` o `/sin-permiso`. Esta comprobación mejora la navegación; la validación criptográfica y la autorización definitiva siempre las realiza NestJS. El callback SSO valida primero el token contra `GET /api/session`.

## Pantallas

- Dashboard, analítica, reportes y auditoría.
- Catálogo, proveedores, compras, despachos, inventario, recepciones y reposición.
- Parámetros de planificación, factores y operaciones bulk.
- Bandeja, preferencias y administración de notificaciones.
- Portal específico de proveedores externos.

Cada vista de datos incluye skeleton inicial, estado vacío, error recuperable y reintento. Las acciones bloquean el botón y muestran progreso para evitar envíos duplicados.

## Verificación

```bash
yarn type-check
yarn build
yarn start
```
