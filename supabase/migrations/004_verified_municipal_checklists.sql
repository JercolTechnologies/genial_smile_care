-- ============================================================================
-- Migración 004: 5 listas Municipales / Distritales completas (ES + EN)
-- Montería, Medellín, Bogotá D.C., Barranquilla y Cartagena
-- ============================================================================

DELETE FROM public.checklist_regions
WHERE level = 'Municipal' AND name = 'Cereté';

INSERT INTO public.checklist_regions (
  level, name, authority, authority_en, status, items, items_en, sort_order, is_active
) VALUES
  (
    'Municipal',
    'Montería',
    'Secretaría de Salud Municipal de Montería (monteria.gov.co)',
    'Municipal Health Secretariat of Montería (monteria.gov.co)',
    'Disponible',
    ARRAY[
      'Concepto sanitario favorable del inmueble, uso de suelo vigente y certificado de bomberos',
      'Registro diario de limpieza y desinfección de superficies, unidades dentales y áreas comunes',
      'Verificación de insumos con registro sanitario INVIMA vigente y control de fechas de vencimiento',
      'Certificados vigentes de fumigación, control integral de plagas y lavado de tanques de agua',
      'Segregación local de residuos PGIRASA (Res. 591/2024), guardianes rotulados y actas de recolección',
      'Protocolo visible de lavado de manos y uso correcto de EPP por odontólogos y auxiliares'
    ],
    ARRAY[
      'Favorable municipal sanitary concept, valid land-use permit, and fire-department certificate',
      'Daily cleaning and disinfection logs for surfaces, dental units, and common areas',
      'Verification of supplies with valid INVIMA sanitary registration and expiration controls',
      'Up-to-date pest control, fumigation, and water tank cleaning certificates',
      'Local PGIRASA waste segregation (Res. 591/2024), labeled sharps containers, and pickup manifests',
      'Visible hand-hygiene protocol and proper PPE usage by dentists and assistants'
    ],
    1,
    true
  ),
  (
    'Municipal',
    'Medellín',
    'Secretaría de Salud de Medellín — Distrito Especial (medellin.gov.co)',
    'Health Secretariat of Medellín — Special District (medellin.gov.co)',
    'Disponible',
    ARRAY[
      'Concepto sanitario distrital vigente, señalización de áreas y plan de emergencias actualizado',
      'Articulación REPS (DSSA) + verificación local de condiciones higiénico-sanitarias del consultorio',
      'Bitácoras de temperatura, humedad, esterilización y limpieza terminal con fichas técnicas de desinfectantes',
      'PGIRASA (Res. 591/2024) con ruta sanitaria interna, cuarto de residuos y certificados de gestor autorizado',
      'Control de plagas, lavado semestral de tanques de agua potable y soportes de agua segura',
      'Verificación de registros INVIMA en materiales dentales, anestésicos y dispositivos biomédicos'
    ],
    ARRAY[
      'Valid district sanitary concept, area signage, and updated emergency plan',
      'REPS alignment (DSSA) plus local verification of clinical hygienic-sanitary conditions',
      'Temperature, humidity, sterilization, and terminal cleaning logs with disinfectant safety sheets',
      'PGIRASA (Res. 591/2024) with internal waste route, storage room, and authorized disposal certificates',
      'Pest control, semi-annual potable water tank cleaning, and water-safety records',
      'INVIMA registration verification for dental materials, anesthetics, and biomedical devices'
    ],
    2,
    true
  ),
  (
    'Municipal',
    'Bogotá D.C.',
    'Secretaría Distrital de Salud de Bogotá (saludcapital.gov.co)',
    'District Health Secretariat of Bogotá (saludcapital.gov.co)',
    'Disponible',
    ARRAY[
      'Inscripción, autoevaluación anual y novedades en REPS radicadas directamente en saludcapital.gov.co',
      'Cumplimiento estricto de los 7 estándares de Res. 3100/2019 y ajustes de accesibilidad (Res. 544/2023)',
      'Licencia distrital vigente de práctica odontológica para Rayos X (Res. 482/2018) y curso de radioprotección',
      'Reporte anual de indicadores PGIRASA (Res. 591/2024) y manifiestos de gestor ambiental autorizado',
      'Programas documentados de seguridad del paciente, tecnovigilancia, farmacovigilancia y esterilización',
      'Historia clínica electrónica o física auditable con odontograma y consentimientos informados firmados'
    ],
    ARRAY[
      'REPS registration, annual self-assessment, and updates filed directly via saludcapital.gov.co',
      'Strict compliance with all 7 standards of Res. 3100/2019 and accessibility rules (Res. 544/2023)',
      'Active district dental X-ray operating license (Res. 482/2018) and radiation-protection certificate',
      'Annual PGIRASA indicator reporting (Res. 591/2024) and authorized waste-manager manifests',
      'Documented patient safety, technovigilance, pharmacovigilance, and sterilization programs',
      'Auditable dental records with odontograms and signed informed consents'
    ],
    3,
    true
  ),
  (
    'Municipal',
    'Barranquilla',
    'Secretaría Distrital de Salud de Barranquilla (barranquilla.gov.co)',
    'District Health Secretariat of Barranquilla (barranquilla.gov.co)',
    'Disponible',
    ARRAY[
      'Inscripción y autoevaluación REPS ante la Secretaría Distrital de Salud (independiente de Atlántico)',
      'Hojas de vida de talento humano en ReTHUS y constancias de formación continua (violencia sexual / BLS)',
      'Concepto sanitario favorable, control de plagas y lavado de tanques al día',
      'Control documental de autoclave (indicadores químicos/biológicos) y mantenimiento de unidad dental',
      'PGIRASA actualizado a Res. 591/2024 con contrato y certificados de disposición final',
      'Licencia distrital de equipos de Rayos X odontológicos (Res. 482/2018) si aplica'
    ],
    ARRAY[
      'REPS registration and self-assessment before the District Health Secretariat (independent from Atlántico)',
      'ReTHUS staff files and continuing education certificates (sexual violence care / BLS)',
      'Favorable sanitary concept, pest control, and up-to-date water tank cleaning',
      'Autoclave documentation (chemical/biological indicators) and dental unit maintenance logs',
      'PGIRASA updated to Res. 591/2024 with active disposal contract and certificates',
      'District operating license for dental X-ray equipment (Res. 482/2018) if applicable'
    ],
    4,
    true
  ),
  (
    'Municipal',
    'Cartagena',
    'DADIS — Departamento Administrativo Distrital de Salud de Cartagena (dadiscartagena.gov.co)',
    'DADIS — District Administrative Health Department of Cartagena (dadiscartagena.gov.co)',
    'Disponible',
    ARRAY[
      'Inscripción, novedades y autoevaluación en REPS ante el DADIS (independiente de Bolívar)',
      'Verificación de talento humano en ReTHUS, títulos y certificados de formación continua exigidos',
      'Infraestructura clínica con área diferenciada de esterilización, ventilación y accesibilidad (Res. 544/2023)',
      'Concepto sanitario distrital, fumigación, lavado de tanques y control de insumos con registro INVIMA',
      'PGIRASA vigente (Res. 591/2024) con segregación de biosanitarios, cortopunzantes y piezas dentales',
      'Hojas de vida de equipos biomédicos, odontogramas y consentimientos informados para visitas IVC del DADIS'
    ],
    ARRAY[
      'REPS registration, updates, and self-assessment before DADIS (independent from Bolívar)',
      'ReTHUS staff verification, credentials, and mandatory continuing education certificates',
      'Clinical infrastructure with separated sterilization zone, ventilation, and accessibility (Res. 544/2023)',
      'District sanitary concept, pest control, water tank cleaning, and INVIMA supply verification',
      'Updated PGIRASA (Res. 591/2024) with proper segregation of biohazardous, sharps, and dental waste',
      'Biomedical equipment logs, odontograms, and signed consents ready for DADIS IVC visits'
    ],
    5,
    true
  )
ON CONFLICT (level, name) DO UPDATE SET
  authority = EXCLUDED.authority,
  authority_en = EXCLUDED.authority_en,
  status = EXCLUDED.status,
  items = EXCLUDED.items,
  items_en = EXCLUDED.items_en,
  sort_order = EXCLUDED.sort_order,
  is_active = EXCLUDED.is_active;
