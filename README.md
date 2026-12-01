# LUNARIA

Una pequeña experiencia interactiva hecha con React, TypeScript y Vite. El contenido personalizable está centralizado en `src/config.ts`.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Ejecutar en desarrollo

```bash
npm install
npm run dev
```

Abre la dirección local que muestra Vite, normalmente `http://localhost:5173`.

## Preparar para producción

```bash
npm run build
npm run preview
```

Vite genera el sitio final en `dist/`.

## Personalizar

Edita `src/config.ts` para cambiar el apodo, la fecha de inicio, los mensajes del saludo, el texto de las tres cartas, las preguntas y los regalitos. La fecha debe usar el formato ISO `AAAA-MM-DDTHH:mm:ss` y se interpreta con la hora local del dispositivo.

El avance se guarda en el almacenamiento local del navegador bajo la clave `lunaria-progress`. Para empezar de nuevo, borra esa entrada en las herramientas de almacenamiento del navegador. La experiencia usa tipografías de Google Fonts cuando hay conexión, y conserva fuentes de sistema como alternativa.

La primera visita de esta versión limpia una vez el avance y el chat guardados durante las pruebas, para que la experiencia empiece desde la bienvenida.

## Interacciones

- Las cartas se abren al pulsarlas y quedan registradas como leídas.
- El juego de preguntas desbloquea una sorpresa al completarse.
- Cada actividad completada abre un regalito. La sorpresa final aparece al terminar las cartas y el juego.
- Tocar a Nubi, la inicial superior o el pie de página muestra un pequeño mensaje secreto.
- El control de sonido reproduce una breve melodía sintetizada por el navegador.
- Lumi es un osito con estados animados. El chat conserva los mensajes en el almacenamiento local del dispositivo y responde con frases preparadas en español, sin enviar la conversación a un servicio externo.
- Los controles principales funcionan con teclado y la página respeta `prefers-reduced-motion`.
