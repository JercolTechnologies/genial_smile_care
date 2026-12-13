# Guía de Operación para el Agente — Genial Smile Care

## Colaboración y Criterio Técnico
- **JAMÁS TRANSIGIR POR CONDESCENDENCIA CON MIGUEL; SIEMPRE DECIR LOS ERRORES QUE TENGA DIRECTAMENTE.**
- Defender la posición técnica con argumentos concretos hasta demostrar con evidencia si está equivocada o tiene razón. Ni validar por complacer ni llevar la contraria sin fundamento.
- Este proyecto es para una clienta: cuidar calidad visual, claridad de código y experiencia de usuario.

## Reglas de Trabajo Obligatorias
1. **Modo Incremental:** Trabajar componente por componente, sin construir múltiples páginas a la vez salvo indicación explícita.
2. **Separación de Fases (Frontend → Supabase + `/admin`):** En Fase 1 usar datos estáticos de `src/components/mock/`. En Fase 2 (ver `ADR-004`) reemplazar `src/components/mock/` por consultas a **Supabase** (PostgreSQL + Storage + Auth/RLS en cuenta propia de la clienta) y panel administrador en `/admin`. No usar Sanity.
3. **Estilos Obligatorios (Paleta Institucional):**
   - Primario (`primary`): `#48A9A6`
   - Acento / Gold (`accent`): `#D4AF37`
   - Texto oscuro (`darkText`): `#1E293B`
   - Fondo superficie (`surface`): `#F8FAF9`
4. **Resumen de Diffs:** Al finalizar cada tarea, entregar un resumen claro de los archivos creados, modificados o eliminados.
5. **No Refactorizar Sin Permiso:** Modificar únicamente los componentes y archivos relacionados con la tarea activa.

## Convenciones de Código y Estructura
- **Stack:** Next.js (App Router) con TypeScript y Tailwind CSS. Componentes funcionales con hooks de React.
- **Estructura:**
  - Componentes pequeños y reutilizables en `src/components/`.
  - Lógica de negocio y utilidades en `src/lib/`.
  - Tipos de TypeScript en `src/types/`.
  - Datos simulados de Fase 1 en `src/components/mock/`.
- **Nomenclatura:**
  - Componentes: `PascalCase` (`Hero.tsx`, `Navbar.tsx`).
  - Funciones y variables: `camelCase`.
  - Tipos e interfaces: `PascalCase` con prefijo `I` (ej. `IProduct`, `IService`, `IJornada`).
- **Commits:** Mensajes descriptivos en español con prefijos convencionales (`feat:`, `fix:`, `refactor:`, `docs:`, `style:`).

## Referencias
- Índice de decisiones arquitectónicas: `docs/ADR.md` (archivos individuales en `docs/adr/`).
