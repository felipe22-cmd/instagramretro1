# instagramretro

Mini Instagram App creada con Ionic + Angular. Esta app es una versión simulada de Instagram con funcionalidades de feed, perfiles, chats, búsqueda y publicación.

## ¿Qué se ha hecho?

- Página de inicio con feed de publicaciones.
- Historias / barra de amigos con avatars clicables.
- Like rápido con doble clic y botón de like.
- Comentarios / navegación a detalle de publicación.
- Página de perfil de usuario.
- Página de amigos y exploración de personas.
- Búsqueda de usuarios y perfiles.
- Página de creación de nuevas publicaciones.
- Páginas de login y registro.
- Chat y lista de chats.
- Servicio de autenticación (`src/app/services/auth.service.ts`).
- Servicio de API para llamadas backend (`src/app/services/api.service.ts`).
- Uso de Capacitor para compatibilidad móvil.

## Tecnologías

- Ionic 8
- Angular 20
- Capacitor
- TypeScript
- SCSS

## Estructura principal

- `src/app/pages/feed/` - Feed principal y publicaciones.
- `src/app/pages/login/` - Pantalla de login.
- `src/app/pages/register/` - Registro de usuarios.
- `src/app/pages/search/` - Búsqueda de usuarios.
- `src/app/pages/profile/` - Perfil de usuario.
- `src/app/pages/new-post/` - Crear nueva publicación.
- `src/app/pages/chat/` y `chat-list/` - Mensajería.
- `src/app/services/` - Lógica de API y autenticación.

## Cómo ejecutar

```bash
npm install
npm run build
npm start
```

Para correr en un dispositivo Android:

```bash
npx cap add android
npx cap sync android
npx cap open android
```

## Notas

- El build se generó correctamente y los archivos de salida quedan en `www/`.
- Hay advertencias de budget CSS en algunos componentes, pero no detienen la compilación.

