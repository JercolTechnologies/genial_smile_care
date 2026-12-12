# Plan de Ejecución Cronológico — Fase 1 (Frontend-Only)

**Proyecto:** Genial Smile Care  
**Contexto:** Colombia (Córdoba) · Moneda COP (`$19.900` cursos) · Bilingüe (Español / Inglés)  
**Regla de fase:** Solo frontend con datos simulados (`src/components/mock/`). Sin Sanity, sin backend y sin pasarela de pagos real hasta aprobar el esqueleto visual y funcional.

---

## Alcance de Fase 1 vs. Fase 2

- **Sí entra en Fase 1:** Estructura completa de la landing, páginas secundarias, componentes interactivos, flujo visual de compra/inscripción (listo para pasarela), selector de idioma, widget de chat/WhatsApp, política de privacidad y datos mock fieles al negocio.
- **Pasa a Fase 2 (Backend / Integraciones):** Sanity CMS, pasarela de pagos real (Wompi / MercadoPago / Stripe), plataforma LMS 24/7 y pauta en plataformas de contenido/dramas verticales.

---

## Orden Cronológico de Ejecución

### Etapa 0 — Limpieza y Cimientos Técnicos
*Corregir la base antes de construir componentes nuevos para no arrastrar bugs.*

1. **Limpieza del repositorio:** eliminar archivos sueltos en raíz (`15`, `20`, `ersmapogDocumentsPagesgenial_smile_care`) y dejar un único lockfile (`pnpm-lock.yaml` o `package-lock.json`).
2. **Estilos base (`src/app/globals.css`):** corregir la regla `body` y el reset `*` fuera de `@layer base` para que cargue correctamente la fuente `Inter` y no choque con Tailwind.
3. **Layout compartido (`src/app/(site)/layout.tsx`):** mover `Navbar` y `Footer` al layout del grupo `(site)` para que todas las rutas (`/`, `/productos`, `/productos/[slug]`, `/politica-de-privacidad`) compartan cabecera y pie.
4. **Rutas y enlaces:** corregir anclas rotas (`#servicios`), cambiar enlaces del `Navbar`/`Footer` a rutas con prefijo `/#...` usando `next/link`, y corregir `params` asíncrono en `src/app/(site)/productos/[slug]/page.tsx` (Next.js 16).
5. **Contexto Colombia en `Footer`:** cambiar teléfono de prueba de Bolivia (`+591`) a formato Colombia (`+57`), ajustar ubicación (Córdoba) y enlazar a `/politica-de-privacidad`.

---

### Etapa 1 — Arquitectura de Información y Mock Data
*Definir tipos y datos antes de maquetar las secciones nuevas para no hardcodear textos ni rehacer props después.*

1. **Tipos (`src/types/index.ts`):** definir interfaces (`ICourse`, `IResolution`, `IInstrumental`, `IChecklistRegion`, `IAuditService`, `IProduct`, `IService`, `IJornada`).
2. **Mock data (`src/components/mock/data.ts`):** estructurar datos realistas según los requerimientos:
   - **Cursos de certificación laboral (`$19.900` COP, Plataforma 24/7):** Agentes químicos, Duelo, Violencia sexual, BLS, Humanización, etc.
   - **Resoluciones nacionales colombianas:** para consultorios, clínicas y laboratorios odontológicos.
   - **Instrumentales odontológicos:** video + listado categorizado de instrumentales.
   - **Lista de chequeo de Secretarías de Salud:** Departamental (Córdoba + espacios configurables) y Municipal.
   - **Auditoría interna:** cumplimiento normativo + organización y capacitación para auxiliares.
   - **Tratamientos de promoción y prevención** y **Insumos de higiene oral**.

---

### Etapa 2 — Reorganización de Secciones Existentes
*Actualizar los componentes actuales uno por uno al mapa real de servicios.*

1. **`Navbar`:** ajustar ítems del menú a las nuevas secciones, incluir selector de idioma (`ES / EN`) y mantener identidad con el logo (búho-diente en dorado `#D4AF37`).
2. **`Hero`:** integrar el slogan, propuesta de valor (plataforma 24/7, enfoque clínico y educativo) y CTAs funcionales.
3. **`CapacitacionesSection`:** reorganizar para presentar:
   - Bloque de **Cursos de Certificación para Vinculación Laboral** (precio `$19.900`, badge `Plataforma 24/7`, referencia a resolución).
   - Bloque de **Capacitación en Organización de Instrumentales** (contenedor de video + listado de instrumentales por separado).
4. **`InspeccionSection`:** reorganizar para presentar:
   - **Resoluciones Nacionales Colombianas** (consultorios, clínicas y laboratorios odontológicos).
   - **Lista de Chequeo para evitar sanciones** (tabs/columnas Departamental — arrancando con Córdoba — y Municipal + CTA *"¿Si tu depto no está en el listado y quieres conocerla? Escríbenos"*).
   - **Servicios de Auditoría Interna** (diagnóstico de cumplimiento + organización y capacitación para auxiliares).
5. **`JornadasSection`:** alinear copy y estructura a **Tratamientos odontológicos de Promoción y Prevención** por público objetivo.
6. **`ProductosPreview`:** enfocar como **Insumos de Higiene Oral**, volver las tarjetas clicables hacia `/productos/[slug]` y preparar el CTA visual de compra/consulta.

---

### Etapa 3 — Nuevas Secciones y Componentes Globales
*Agregar los bloques nuevos que hoy no existen en la landing.*

1. **`QuienesSomosSection`:** historia, misión, respaldo profesional e identidad de la marca.
2. **`ConsultasOnlineSection`:** bloque dedicado a **Consultas Online en Español e Inglés** (*"Para países"* / alcance internacional) con CTA de agendamiento.
3. **`ChatWidget`:** botón flotante global en la esquina inferior derecha para chat rápido / WhatsApp.

---

### Etapa 4 — Páginas Secundarias
*Completar las vistas internas con la misma identidad visual (eliminando esqueletos con estilos genéricos).*

1. **`/productos`:** catálogo completo de **Insumos de Higiene Oral** consumiendo `mockProducts`, con filtros por categoría.
2. **`/productos/[slug]`:** vista de detalle con galería/imagen, descripción, precio y botón de compra simulado (listo para conectar pasarela de pago en Fase 2).
3. **`/politica-de-privacidad`:** página de Política de Privacidad con estructura legal base para Colombia (Ley 1581 de 2012 — Habeas Data), enlazada desde el `Footer`.

---

### Etapa 5 — Contenido Real, Bilingüe y Pulido Final
*Solo cuando la estructura esté validada y la clienta entregue los insumos definitivos.*

1. **Insumos reales de la clienta:** reemplazar placeholders con número de teléfono/WhatsApp real, Instagram de referencia, captura/lista real de insumos, video y listado de instrumentales, resoluciones exactas, departamentos/municipios adicionales, slogan final y fotos reales.
2. **Traducción completa `ES / EN`:** activar diccionarios sobre el copy ya aprobado (evita traducir texto provisional dos veces).
3. **Pulido UX y QA:** micro-interacciones para que se sienta dinámica y fácil de usar, favicon con el logo búho-diente, metadata SEO básica, revisión móvil/desktop y verificación final (`pnpm type-check` y `pnpm build`).

---

## Insumos Pendientes de la Clienta (Checklist)
- [x] Número de teléfono / WhatsApp oficial (`+57 311 340 3728`).
- [x] Enfoque de *Insumos de higiene oral* confirmado: **uso didáctico** (guía educativa visual, no tienda de venta directa).
- [ ] Slogan definitivo y texto base de *Quiénes somos*.
- [ ] Enlace de Instagram de referencia.
- [ ] Resoluciones exactas a citar (vinculación laboral y habilitación odontológica).
- [ ] Video y listado definitivo de instrumentales odontológicos.
- [ ] Departamentos y municipios a incluir en la lista de chequeo además de Córdoba.
- [ ] Imágenes reales de productos/servicios (si las hay).
