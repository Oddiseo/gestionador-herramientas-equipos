# AGENTS.md

## Reglas del proyecto

1. **Usar siempre la tecnología y documentación más actual/reciente.** Antes de implementar cualquier funcionalidad, verifica la última versión estable de la librería o framework implicado (por ejemplo con `pnpm view <paquete> version`) y consulta su documentación oficial vigente. No uses APIs, sintaxis ni patrones obsoletos o deprecados.
2. **Todos los componentes deben seguir la paleta de colores oficial.** Usa exclusivamente los tokens definidos en `src/index.css` (`@theme`) y documentados en `docs/diseno.md` (`bg-rojo-carmesi`, `text-azul-medianoche`, `border-gris-tecnico`, etc.). No uses colores ajenos a la paleta ni valores hex arbitrarios.
3. **Aplicar el Principio de Responsabilidad Única (SOLID).** Cada componente, función, hook y módulo debe tener una única responsabilidad. No mezclar lógica de negocio, datos o estado con el diseño/presentación; separa datos, lógica y UI en piezas independientes y reutilizables.
4. **Seguir el glassmorphism como filosofía de diseño de referencia.** Documentado en `docs/diseno.md` y ejemplificado en `/admin` (`src/pages/AdminHome.tsx`). Úsalo como inspiración o base para las nuevas pantallas, sin que sea obligatorio: nunca debe romper la paleta, el minimalismo, la legibilidad ni la accesibilidad.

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
- `src/components/`: componentes de UI reutilizables (una sola responsabilidad cada uno).
- `src/data/`: datos y constantes separados de la presentación.
- `src/index.css`: importación de Tailwind CSS (`@import "tailwindcss";`) y tokens de color en `@theme`.
- `docs/diseno.md`: documentación de la paleta de colores y su uso.

## Convenciones

- Todo el diseño se maneja con clases utilitarias de Tailwind CSS.
- No agregar CSS global personalizado salvo que sea estrictamente necesario.
- Usar el paquete `react-router` (no `react-router-dom`) para el enrutamiento.
- Respetar la paleta de colores: rojo solo como acento, fondos en blanco hielo/puro, textos en azul medianoche y gris pizarra.
