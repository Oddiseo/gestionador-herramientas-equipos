# AGENTS.md

## Reglas del proyecto

1. **Usar siempre la tecnología y documentación más actual/reciente.** Antes de implementar cualquier funcionalidad, verifica la última versión estable de la librería o framework implicado (por ejemplo con `pnpm view <paquete> version`) y consulta su documentación oficial vigente. No uses APIs, sintaxis ni patrones obsoletos o deprecados.

## Stack actual

- React 19
- TypeScript 7
- Vite 8
- Tailwind CSS 4 (`@tailwindcss/vite`)
- React Router 8 (`react-router`)
- Gestor de paquetes: pnpm
- Linter: oxlint

## Comandos

- Instalar dependencias: `pnpm install`
- Desarrollo: `pnpm dev`
- Build: `pnpm build`
- Lint: `pnpm lint`
- Preview: `pnpm preview`

## Estructura

- `src/main.tsx`: entrada de la app y `BrowserRouter`.
- `src/App.tsx`: definición de rutas con `Routes` / `Route`.
- `src/pages/`: páginas de la aplicación.
- `src/index.css`: importación de Tailwind CSS (`@import "tailwindcss";`).

## Convenciones

- Todo el diseño se maneja con clases utilitarias de Tailwind CSS.
- No agregar CSS global personalizado salvo que sea estrictamente necesario.
- Usar el paquete `react-router` (no `react-router-dom`) para el enrutamiento.
