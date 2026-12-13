# ADR-004: Adopción de Supabase y Panel Administrador Propio (Reemplaza Sanity)

* **Estado:** Aceptado (reemplaza decisión de CMS en [ADR-001](ADR-001-stack-y-enfoque-frontend-first.md))
* **Fecha:** 2026-12-13

## Contexto
Inicialmente [ADR-001](ADR-001-stack-y-enfoque-frontend-first.md) contemplaba integrar Sanity.io en Fase 2 como CMS de contenido. Sin embargo, los requerimientos reales de la clienta incluyen:
- Gestión autónoma de insumos didácticos, fotos, videos de instrumentales, cursos (`$19.900 COP`), listas de chequeo por departamento/municipio y datos de contacto sin depender de entregas manuales al desarrollador.
- Evolución futura hacia **plataforma 24/7**, **inscripciones/certificados** y **pasarela de pagos**, capacidades para las cuales un CMS puro como Sanity resulta insuficiente y obligaría a mantener una base de datos/autenticación adicional.

## Decisiones
1. **Backend unificado en Supabase (cuenta propia de la clienta):**
   - **PostgreSQL** como fuente de verdad para el contenido dinámico (cursos, insumos didácticos, instrumentales, listas de chequeo, resoluciones y configuración del sitio) y futuras tablas transaccionales (inscripciones y pagos).
   - **Supabase Storage** para alojamiento de imágenes, capturas y videos subidos directamente por la clienta.
   - **Supabase Auth + Row Level Security (RLS)** con lectura pública para el sitio y escritura restringida al usuario administrador autenticado.
2. **Panel Administrador simple (`/admin`):**
   - Construido en Next.js App Router protegido por Supabase Auth (`/admin/login` + `/admin`).
   - Permite a la clienta crear, editar, eliminar y subir assets sin intervención técnica ni cuellos de botella.
3. **Transición limpia desde Fase 1:**
   - Las páginas públicas ya construidas sobre `src/components/mock/data.ts` mantienen los mismos tipos (`src/types/index.ts`) y simplemente reemplazan la lectura estática por consultas a Supabase en Fase 2.

## Consecuencias
- Se descarta definitivamente la instalación y configuración de Sanity.io.
- La clienta conserva propiedad total sobre su proyecto, datos y facturación en su propia cuenta de Supabase.
- La arquitectura queda preparada de base para sumar plataforma 24/7 y pasarela de pagos sobre la misma infraestructura.
