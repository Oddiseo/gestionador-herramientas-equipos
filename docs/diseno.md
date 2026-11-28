# Sistema de Diseño — Paleta de Colores

Documentación oficial de la paleta de colores del proyecto **Gestionador de Herramientas y Equipos**.

La identidad visual combina la urgencia del rojo (seguridad) con la limpieza del blanco técnico y la autoridad del azul marino industrial.

## Proporción de uso

| Grupo | Proporción | Rol |
| --- | --- | --- |
| Blanco técnico y neutros claros | 60% | Lienzo, limpieza y legibilidad |
| Azul marino industrial | 30% | Soporte y autoridad |
| Rojo seguridad | 10% | Acento e identidad de marca |

---

## 1. Rojo Seguridad (Acento e Identidad de Marca — 10%)

| Nombre | Hex | Uso |
| --- | --- | --- |
| Rojo Carmesí | `#D62828` | Base / botones CTA |
| Rojo Oscuro | `#9E1B1B` | Hover / bordes activos |
| Rojo Coral | `#F25C54` | Gráficos / detalles secundarios |
| Tinte Rojo | `#FDECEC` | Fondos de alertas críticas |

## 2. Blanco Técnico y Neutros Claros (Lienzo y Limpieza — 60%)


| Nombre | Hex | Uso |
| --- | --- | --- |
| Blanco Puro | `#FFFFFF` | Tarjetas y contenedores |
| Blanco Hielo | `#F4F6F9` | Fondo general de la interfaz |
| Gris Técnico | `#DCE1E7` | Líneas divisorias y bordes |

## 3. Azul Marino Industrial (Soporte y Autoridad — 30%)


| Nombre | Hex | Uso |
| --- | --- | --- |
| Azul Medianoche | `#0F1E36` | Textos principales y headers |
| Azul Marino Corporativo | `#1D3557` | Elementos secundarios |
| Azul Acero | `#457B9D` | Subtítulos, iconos y enlaces |
| Gris Pizarra | `#52606D` | Textos descriptivos largos |

---

## Tokens en Tailwind CSS

Los colores están registrados como variables de tema de Tailwind CSS v4 en `src/index.css` mediante `@theme`, por lo que generan utilidades directamente utilizables.

| Color | Token CSS | Utilidades |
| --- | --- | --- |
| Rojo Carmesí | `--color-rojo-carmesi` | `bg-rojo-carmesi`, `text-rojo-carmesi`, `border-rojo-carmesi` |
| Rojo Oscuro | `--color-rojo-oscuro` | `bg-rojo-oscuro`, `text-rojo-oscuro`, `border-rojo-oscuro` |
| Rojo Coral | `--color-rojo-coral` | `bg-rojo-coral`, `text-rojo-coral`, `border-rojo-coral` |
| Tinte Rojo | `--color-rojo-tinte` | `bg-rojo-tinte`, `text-rojo-tinte`, `border-rojo-tinte` |
| Blanco Puro | `--color-blanco-puro` | `bg-blanco-puro`, `text-blanco-puro`, `border-blanco-puro` |
| Blanco Hielo | `--color-blanco-hielo` | `bg-blanco-hielo`, `text-blanco-hielo`, `border-blanco-hielo` |
| Gris Técnico | `--color-gris-tecnico` | `bg-gris-tecnico`, `text-gris-tecnico`, `border-gris-tecnico` |
| Azul Medianoche | `--color-azul-medianoche` | `bg-azul-medianoche`, `text-azul-medianoche`, `border-azul-medianoche` |
| Azul Marino | `--color-azul-marino` | `bg-azul-marino`, `text-azul-marino`, `border-azul-marino` |
| Azul Acero | `--color-azul-acero` | `bg-azul-acero`, `text-azul-acero`, `border-azul-acero` |
| Gris Pizarra | `--color-gris-pizarra` | `bg-gris-pizarra`, `text-gris-pizarra`, `border-gris-pizarra` |

## Reglas de uso

- Usar siempre los tokens de la paleta; no introducir colores arbitrarios fuera de ella.
- Rojo solo como acento (CTAs, alertas, indicadores), nunca como fondo dominante.
- Fondos generales en Blanco Hielo; tarjetas y contenedores en Blanco Puro.
- Textos principales en Azul Medianoche; textos largos descriptivos en Gris Pizarra.
- Enlaces, subtítulos e iconos en Azul Acero.

---

## Filosofía de diseño: Glassmorphism

El **glassmorphism** es la filosofía de diseño de referencia del proyecto. Busca simular superficies de vidrio esmerilado: capas translúcidas, desenfoque de fondo, bordes sutiles y sombras suaves que aportan profundidad sin perder la limpieza del minimalismo.

No es una regla obligatoria, sino una **inspiración y base** para el resto de pantallas. Puede adaptarse o descartarse cuando afecte la legibilidad, el rendimiento o la accesibilidad.

### Principios

1. **Translucidez:** fondos semitransparentes sobre la paleta (`bg-blanco-puro/60`, `bg-blanco-puro/50`).
2. **Desenfoque:** `backdrop-blur` para separar la capa de vidrio del fondo.
3. **Bordes sutiles:** bordes claros y de bajo contraste (`border-blanco-puro/60`) que simulan el filo del cristal.
4. **Profundidad:** sombras suaves y difusas (`shadow-2xl shadow-azul-medianoche/10`), nunca duras.
5. **Fondo con color:** degradados o halos difuminados con la paleta (`bg-rojo-coral/20`, `bg-azul-acero/25`, `bg-azul-marino/10` + `blur-3xl`) que dan vida al vidrio.
6. **Minimalismo:** pocos elementos, jerarquía clara, espacios amplios y rojo reservado para el acento.

### Referencia

La pantalla `/admin` (`src/pages/AdminHome.tsx`) es la implementación de referencia de esta filosofía: tarjeta translúcida con `backdrop-blur-xl`, tiles de vidrio, halos de color en el fondo y CTA rojo como único acento.

### Cuidados

- Mantener siempre el contraste de texto suficiente sobre las superficies translúcidas.
- No abusar del desenfoque en pantallas densas de datos o tablas.
- Usar exclusivamente colores de la paleta, incluso en las capas translúcidas.
- Respetar la preferencia `prefers-reduced-transparency` cuando aplique.
