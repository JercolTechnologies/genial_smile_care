-- ============================================================================
-- Genial Smile Care — Esquema inicial en Supabase (ADR-004)
-- Incluye tablas, triggers, GRANTs explícitos, RLS y bucket de Storage 'media'
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Trigger genérico para actualizar updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 1. Configuración general del sitio (singleton id = 1)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  brand_name TEXT NOT NULL DEFAULT 'Genial Smile Care',
  slogan TEXT NOT NULL DEFAULT '',
  phone_display TEXT NOT NULL DEFAULT '+57 311 340 3728',
  whatsapp_number TEXT NOT NULL DEFAULT '573113403728',
  email TEXT NOT NULL DEFAULT 'contacto@genialsmilecare.com',
  location TEXT NOT NULL DEFAULT 'Córdoba, Colombia',
  platform_availability TEXT NOT NULL DEFAULT 'Plataforma 24/7',
  course_base_price_cop INTEGER NOT NULL DEFAULT 19900,
  instagram_url TEXT,
  facebook_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 2. Cursos de certificación laboral y capacitación clínica
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.cursos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Vinculación Laboral', 'Capacitación Clínica')),
  description TEXT NOT NULL,
  price INTEGER NOT NULL DEFAULT 19900,
  currency TEXT NOT NULL DEFAULT 'COP',
  platform_access TEXT NOT NULL DEFAULT 'Plataforma 24/7',
  duration_hours INTEGER NOT NULL DEFAULT 20,
  resolution_ref TEXT,
  topics TEXT[] NOT NULL DEFAULT '{}',
  icon TEXT NOT NULL DEFAULT 'shield',
  video_url TEXT,
  image_url TEXT,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_cursos_updated_at ON public.cursos;
CREATE TRIGGER trg_cursos_updated_at
  BEFORE UPDATE ON public.cursos
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. Insumos de Higiene Oral (fichas didácticas)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.insumos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  usage TEXT,
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_insumos_updated_at ON public.insumos;
CREATE TRIGGER trg_insumos_updated_at
  BEFORE UPDATE ON public.insumos
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 4. Instrumentales Odontológicos (guía visual por categoría)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.instrumentales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (
    category IN (
      'Diagnóstico y Examen',
      'Operatoria Dental',
      'Acabado y Pulido',
      'Periodoncia e Higiene',
      'Cirugía Básica'
    )
  ),
  step INTEGER,
  function TEXT NOT NULL,
  organization_tip TEXT NOT NULL,
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (category, name)
);

DROP TRIGGER IF EXISTS trg_instrumentales_updated_at ON public.instrumentales;
CREATE TRIGGER trg_instrumentales_updated_at
  BEFORE UPDATE ON public.instrumentales
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. Listas de Chequeo por Secretaría de Salud (Departamental / Municipal)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.checklist_regions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level TEXT NOT NULL CHECK (level IN ('Departamental', 'Municipal')),
  name TEXT NOT NULL,
  authority TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Disponible' CHECK (status IN ('Disponible', 'Próximamente')),
  items TEXT[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (level, name)
);

DROP TRIGGER IF EXISTS trg_checklist_regions_updated_at ON public.checklist_regions;
CREATE TRIGGER trg_checklist_regions_updated_at
  BEFORE UPDATE ON public.checklist_regions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 6. Resoluciones Nacionales Colombianas
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.resoluciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  entity TEXT NOT NULL,
  title TEXT NOT NULL,
  applies_to TEXT[] NOT NULL DEFAULT '{}',
  summary TEXT NOT NULL,
  key_requirements TEXT[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_resoluciones_updated_at ON public.resoluciones;
CREATE TRIGGER trg_resoluciones_updated_at
  BEFORE UPDATE ON public.resoluciones
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- GRANTs explícitos sobre esquema public (evita errores 42501)
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT ON TABLES TO anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT INSERT, UPDATE, DELETE ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON TABLES TO service_role;

-- ============================================================================
-- Row Level Security (RLS)
-- Lectura pública de registros activos para anon; control total para authenticated (admin)
-- ============================================================================
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cursos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.insumos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instrumentales ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.checklist_regions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resoluciones ENABLE ROW LEVEL SECURITY;

-- site_settings
DROP POLICY IF EXISTS "site_settings_public_read" ON public.site_settings;
CREATE POLICY "site_settings_public_read"
  ON public.site_settings FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "site_settings_admin_write" ON public.site_settings;
CREATE POLICY "site_settings_admin_write"
  ON public.site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- cursos
DROP POLICY IF EXISTS "cursos_public_read" ON public.cursos;
CREATE POLICY "cursos_public_read"
  ON public.cursos FOR SELECT TO anon USING (is_active = true);

DROP POLICY IF EXISTS "cursos_admin_all" ON public.cursos;
CREATE POLICY "cursos_admin_all"
  ON public.cursos FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- insumos
DROP POLICY IF EXISTS "insumos_public_read" ON public.insumos;
CREATE POLICY "insumos_public_read"
  ON public.insumos FOR SELECT TO anon USING (is_active = true);

DROP POLICY IF EXISTS "insumos_admin_all" ON public.insumos;
CREATE POLICY "insumos_admin_all"
  ON public.insumos FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- instrumentales
DROP POLICY IF EXISTS "instrumentales_public_read" ON public.instrumentales;
CREATE POLICY "instrumentales_public_read"
  ON public.instrumentales FOR SELECT TO anon USING (is_active = true);

DROP POLICY IF EXISTS "instrumentales_admin_all" ON public.instrumentales;
CREATE POLICY "instrumentales_admin_all"
  ON public.instrumentales FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- checklist_regions
DROP POLICY IF EXISTS "checklist_regions_public_read" ON public.checklist_regions;
CREATE POLICY "checklist_regions_public_read"
  ON public.checklist_regions FOR SELECT TO anon USING (is_active = true);

DROP POLICY IF EXISTS "checklist_regions_admin_all" ON public.checklist_regions;
CREATE POLICY "checklist_regions_admin_all"
  ON public.checklist_regions FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- resoluciones
DROP POLICY IF EXISTS "resoluciones_public_read" ON public.resoluciones;
CREATE POLICY "resoluciones_public_read"
  ON public.resoluciones FOR SELECT TO anon USING (is_active = true);

DROP POLICY IF EXISTS "resoluciones_admin_all" ON public.resoluciones;
CREATE POLICY "resoluciones_admin_all"
  ON public.resoluciones FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================================================
-- Storage: bucket público 'media' para imágenes y videos subidos desde /admin
-- ============================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'media',
  'media',
  true,
  52428800,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'video/mp4', 'video/webm']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "media_public_read" ON storage.objects;
CREATE POLICY "media_public_read"
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'media');

DROP POLICY IF EXISTS "media_admin_insert" ON storage.objects;
CREATE POLICY "media_admin_insert"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media');

DROP POLICY IF EXISTS "media_admin_update" ON storage.objects;
CREATE POLICY "media_admin_update"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'media') WITH CHECK (bucket_id = 'media');

DROP POLICY IF EXISTS "media_admin_delete" ON storage.objects;
CREATE POLICY "media_admin_delete"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'media');

-- ============================================================================
-- Seed inicial (idempotente)
-- ============================================================================
INSERT INTO public.site_settings (
  id, brand_name, slogan, phone_display, whatsapp_number, email, location, platform_availability, course_base_price_cop
) VALUES (
  1,
  'Genial Smile Care',
  'Formación, respaldo normativo y cuidado bucal con criterio clínico.',
  '+57 311 340 3728',
  '573113403728',
  'contacto@genialsmilecare.com',
  'Córdoba, Colombia',
  'Plataforma 24/7',
  19900
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.cursos (slug, title, category, description, price, duration_hours, resolution_ref, topics, icon, featured, sort_order) VALUES
  ('atencion-victimas-violencia-sexual', 'Atención Integral a Víctimas de Violencia Sexual', 'Vinculación Laboral', 'Formación continua obligatoria para talento humano en consulta externa y servicios odontológicos según lineamientos nacionales vigentes.', 19900, 40, 'Resolución 3100 de 2019 · MinSalud', ARRAY['Ruta de atención integral','Enfoque diferencial y de género','Registro y notificación obligatoria','Certificado descargable'], 'shield', true, 1),
  ('atencion-victimas-agentes-quimicos', 'Atención a Víctimas de Agentes Químicos', 'Vinculación Laboral', 'Protocolo de primera respuesta, lavado inmediato, estabilización y remisión oportuna ante agresiones con sustancias químicas.', 19900, 40, 'Resolución 3100 de 2019 · Estándar Talento Humano', ARRAY['Primeros auxilios químicos','Protocolo de descontaminación','Ruta intersectorial','Certificación para hoja de vida'], 'flask', true, 2),
  ('soporte-vital-basico-bls', 'Soporte Vital Básico (BLS)', 'Vinculación Laboral', 'Manejo de emergencias cardiorrespiratorias en consultorio, RCP de alta calidad y uso de DEA para odontólogos y auxiliares.', 19900, 40, 'Resolución 3100 de 2019 · Gestión del Riesgo', ARRAY['RCP en adultos y pediatría','Uso seguro del DEA','Manejo de obstrucción de vía aérea','Emergencias en consultorio'], 'heart-pulse', true, 3),
  ('manejo-del-duelo-en-salud', 'Manejo del Duelo en Servicios de Salud', 'Vinculación Laboral', 'Herramientas de acompañamiento empático, comunicación asertiva y contención emocional para equipos de salud y atención al usuario.', 19900, 20, 'Formación Continua en Salud', ARRAY['Etapas del duelo','Comunicación de noticias difíciles','Contención emocional','Cuidado del personal de salud'], 'heart-handshake', false, 4),
  ('humanizacion-servicios-salud', 'Humanización en los Servicios de Salud', 'Vinculación Laboral', 'Fortalecimiento del trato digno, seguridad del paciente y experiencia humanizada en consultorios, clínicas y centros de salud.', 19900, 20, 'Política de Seguridad del Paciente · MinSalud', ARRAY['Trato digno y empatía clínica','Derechos y deberes del paciente','Comunicación efectiva','Cultura de seguridad'], 'sparkles', false, 5),
  ('organizacion-instrumentales-odontologicos', 'Organización de Instrumentales Odontológicos', 'Capacitación Clínica', 'Capacitación audiovisual paso a paso sobre clasificación, alistamiento de bandejas, lavado, empaque y esterilización del instrumental.', 19900, 16, 'Buenas Prácticas de Bioseguridad', ARRAY['Identificación por especialidad','Armado de bandejas clínicas','Secuencia de lavado y empaque','Control de esterilización'], 'video', true, 6)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.insumos (slug, name, category, description, usage, sort_order) VALUES
  ('kit-higiene-oral-infantil', 'Kit de Higiene Oral Infantil', 'Niños', 'Cepillo de cerdas ultrasuaves, crema dental con flúor y estuche didáctico para incentivar el cepillado diario.', 'Recomendado para niños de 3 a 10 años bajo supervisión.', 1),
  ('cepillo-dental-profesional', 'Cepillo Dental Profesional Ultrasuave', 'Adultos', 'Cerdas suaves de punta redondeada y mango ergonómico diseñados para proteger el esmalte y las encías.', 'Uso diario, reemplazo sugerido cada 3 meses.', 2),
  ('enjuague-bucal-fluor', 'Enjuague Bucal con Flúor Sin Alcohol', 'Cuidado Oral', 'Fórmula antiséptica sin alcohol que ayuda a controlar la placa bacteriana y refuerza el esmalte dental.', 'Enjuagar 15 ml durante 30 segundos después del cepillado.', 3),
  ('hilo-dental-premium', 'Seda Dental Encerada + Cepillos Interdentales', 'Cuidado Oral', 'Kit de limpieza interproximal ideal para espacios estrechos, coronas y pacientes con ortodoncia.', 'Uso nocturno previo al cepillado dental.', 4)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.resoluciones (code, entity, title, applies_to, summary, key_requirements, sort_order) VALUES
  ('Resolución 3100 de 2019', 'Ministerio de Salud y Protección Social', 'Sistema Único de Habilitación (SUH) para Prestadores de Salud', ARRAY['Consultorios','Clínicas'], 'Define los procedimientos y condiciones de inscripción en el REPS y los 7 estándares de habilitación obligatorios para consultorios y clínicas odontológicas.', ARRAY['Talento humano inscrito en ReTHUS y constancias de formación continua','Infraestructura física y áreas diferenciadas de esterilización','Dotación biomédica con hojas de vida, mantenimiento y calibración','Procesos prioritarios, bioseguridad e historia clínica'], 1),
  ('Resolución 214 de 2022', 'MinSalud / INVIMA', 'Requisitos Sanitarios para Dispositivos Médicos sobre Medida Bucal', ARRAY['Laboratorios Odontológicos'], 'Establece los requisitos sanitarios que deben cumplir los laboratorios de mecánica dental que fabrican, reparan o adaptan prótesis y aparatos bucales ante el INVIMA.', ARRAY['Certificación sanitaria de apertura y funcionamiento ante INVIMA (vigencia 5 años)','Dirección técnica acreditada y control de calidad','Trazabilidad bajo prescripción formal del odontólogo tratante','Buenas prácticas de manufactura y control de insumos'], 2),
  ('Resolución 482 de 2018', 'Ministerio de Salud y Protección Social', 'Uso de Equipos Generadores de Radiación Ionizante', ARRAY['Consultorios','Clínicas'], 'Reglamenta la licencia de práctica médica/odontológica y las medidas de radioprotección para consultorios con equipos de Rayos X intraoral o panorámico.', ARRAY['Licencia vigente expedida por la Secretaría de Salud departamental','Certificado de curso de radioprotección del personal operador','Control de calidad del equipo y dosimetría cuando aplica','Elementos de protección plomados (chaleco y collar tiroideo)'], 3)
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.checklist_regions (level, name, authority, status, items, sort_order) VALUES
  ('Departamental', 'Córdoba', 'Secretaría de Desarrollo de la Salud de Córdoba', 'Disponible', ARRAY['Inscripción y actualización vigente en el REPS (Res. 3100 de 2019)','Hojas de vida de talento humano, ReTHUS y certificados de formación continua','Manual de bioseguridad, rutas de esterilización y controles biológicos','Plan de Gestión Integral de Residuos (PGIRASA) y contrato de recolección','Hojas de vida de equipos biomédicos, cronograma de mantenimiento y calibración','Consentimientos informados e historias clínicas conforme a la normativa'], 1),
  ('Departamental', 'Antioquia', 'Secretaría Seccional de Salud y Protección Social de Antioquia', 'Próximamente', ARRAY['Lista de verificación departamental en actualización — escríbenos para asesoría directa.'], 2),
  ('Municipal', 'Montería', 'Secretaría de Salud Municipal de Montería', 'Disponible', ARRAY['Concepto sanitario favorable y señalización de áreas y rutas de evacuación','Registro de limpieza y desinfección diaria de superficies y unidades','Verificación de insumos con registro sanitario INVIMA y fechas de vencimiento','Protocolo de lavado de manos y uso correcto de EPP por parte de auxiliares','Certificado de fumigación, control de plagas y lavado de tanques al día'], 1),
  ('Municipal', 'Cereté', 'Secretaría de Salud Municipal de Cereté', 'Próximamente', ARRAY['Lista de chequeo municipal disponible bajo solicitud directa.'], 2)
ON CONFLICT (level, name) DO NOTHING;

INSERT INTO public.instrumentales (name, category, step, function, organization_tip, sort_order) VALUES
  ('Espejo bucal N.° 5', 'Diagnóstico y Examen', NULL, 'Permite visión indirecta, iluminación del campo operatorio y separación suave de tejidos blandos.', 'Ubicar siempre al inicio izquierdo de la bandeja básica de diagnóstico.', 1),
  ('Explorador dental doble', 'Diagnóstico y Examen', NULL, 'Detecta irregularidades en fosas, fisuras, márgenes de restauraciones y presencia de caries.', 'Proteger puntas activas en el empaque de esterilización para evitar perforaciones.', 2),
  ('Pinza algodonera', 'Diagnóstico y Examen', NULL, 'Sujeta y traslada rollos de algodón, torundas, papel de articular y elementos pequeños en boca.', 'Verificar cierre firme de puntas antes de embolsar para autoclave.', 3),
  ('Disco abrasivo', 'Acabado y Pulido', 1, 'Define los planos vestibulares y el contorno inicial de la resina.', 'Clasificar en organizador por grano (grueso a extrafino).', 1),
  ('Punta de goma', 'Acabado y Pulido', 2, 'Refina la textura superficial y zonas interproximales de difícil acceso.', 'Separar por código de color según abrasividad del fabricante.', 2),
  ('Copa de goma', 'Acabado y Pulido', 3, 'Refina el relieve anatómico y los lóbulos de desarrollo en dientes anteriores.', 'Desinfectar y esterilizar según ficha técnica del fabricante.', 3),
  ('Espiral abrasiva', 'Acabado y Pulido', 4, 'Reduce la rugosidad superficial adaptándose a superficies convexas y cóncavas.', 'Almacenar en fresero con etiqueta de secuencia de pulido.', 4),
  ('Espiral fina', 'Acabado y Pulido', 5, 'Aumenta el lustre y homogeneidad óptica de la restauración.', 'Usar únicamente después de la espiral abrasiva sin mezclar pasos.', 5),
  ('Cepillo o fieltro + pasta diamantada', 'Acabado y Pulido', 6, 'Aporta el brillo final tipo esmalte natural en resinas anteriores.', 'Mantener el fieltro limpio y exclusivo para pasta diamantada.', 6)
ON CONFLICT (category, name) DO NOTHING;
