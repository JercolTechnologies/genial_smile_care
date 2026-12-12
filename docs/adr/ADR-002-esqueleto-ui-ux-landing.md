# ADR-002: Esqueleto UI/UX de la Landing (Fase 1, Frontend-Only)

* **Estado:** Aceptado
* **Fecha:** 2026-08-31

## Contexto
Con el stack aprobado ([ADR-001](ADR-001-stack-y-enfoque-frontend-first.md)), se materializa la propuesta visual de la landing para revisión comercial antes de integrar cualquier CMS. Las reglas de trabajo exigen desarrollo incremental, uso de mock data y no tocar backend en esta fase.

## Decisiones
1. **Paleta institucional como tokens de Tailwind:** `primary` (`#48A9A6`), `accent` (`#D4AF37`), `surface` (`#F8FAF9`) y `darkText` (`#1E293B`) definidos en `tailwind.config.ts`.
2. **Datos simulados tipados:** `src/components/mock/data.ts` expone `mockServices` (capacitaciones + inspección normativa municipal/departamental), `mockJornadas` (5 públicos objetivo) y `mockProducts` (4 productos), con las interfaces `IService`, `IJornada` e `IProduct`.
3. **Composición por secciones:** la landing (`src/app/(site)/page.tsx`) se arma con `Navbar`, `Hero`, `CapacitacionesSection`, `InspeccionSection`, `JornadasSection`, `ProductosPreview` y `Footer`, ubicados en `src/components/sections/` y responsivos con Tailwind CSS.
4. **Iconografía:** `lucide-react` como set de iconos de interfaz. Al no incluir iconos de marcas, las redes sociales del `Footer` se implementan con SVG inline.
5. **Layouts:** layout raíz en `src/app/layout.tsx` (fuente `Inter` como `--font-inter`, metadata e import de `globals.css`); `src/app/(site)/layout.tsx` queda como layout de grupo simple, sin `<html>/<body>`. Se corrigieron el import roto de `globals.css` y un import sin usar en `productos/[slug]/page.tsx` que impedían compilar.
6. **Sin backend:** no se instala ni configura Sanity ni base de datos alguna; los datos permanecen estáticos hasta la aprobación visual.

## Consecuencias
- La landing compila y es navegable (`pnpm build` y `pnpm type-check` en verde) para la revisión comercial.
- La futura integración de Sanity queda acotada a `data.ts` y a los componentes de sección.
- `lucide-react` se incorpora como dependencia de UI de la fase 1.
