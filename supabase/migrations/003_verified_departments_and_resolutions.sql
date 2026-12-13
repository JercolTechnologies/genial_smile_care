-- ============================================================================
-- Migración 003: Normativa nacional actualizada (Res. 544/2023 y Res. 591/2024)
-- y 5 departamentos contrastados contra portales oficiales (.gov.co):
-- Córdoba, Antioquia, Cundinamarca, Atlántico y Bolívar (ES + EN)
-- ============================================================================

-- 1. Actualizar Resolución 3100 de 2019 (incluyendo modificación Res. 544 de 2023)
UPDATE public.resoluciones SET
  code = 'Res. 3100 de 2019 (mod. Res. 544/2023)',
  code_en = 'Res. 3100 of 2019 (mod. Res. 544/2023)',
  summary = 'Define la inscripción en el REPS y los 7 estándares del Sistema Único de Habilitación (SUH) para consultorios y clínicas odontológicas, incluyendo ajustes de accesibilidad (Ley 1618) y condiciones para profesionales independientes.',
  summary_en = 'Defines REPS registration and the 7 Unified Licensing System (SUH) standards for dental offices and clinics, including accessibility adjustments (Law 1618) and rules for independent practitioners.',
  key_requirements = ARRAY[
    'Inscripción y autoevaluación vigente en el REPS (prestadores.minsalud.gov.co)',
    'Talento humano en ReTHUS y constancia obligatoria de atención a víctimas de violencia sexual',
    'Infraestructura con área de esterilización diferenciada y accesibilidad (Res. 544/2023)',
    'Dotación biomédica con hojas de vida, mantenimiento, calibración e historia clínica con odontograma'
  ],
  key_requirements_en = ARRAY[
    'Active REPS registration and self-assessment (prestadores.minsalud.gov.co)',
    'Staff registered in ReTHUS and mandatory sexual-violence care training certificate',
    'Physical infrastructure with separate sterilization area and accessibility (Res. 544/2023)',
    'Biomedical equipment logs, maintenance, calibration, and dental records with odontogram'
  ]
WHERE code LIKE 'Resolución 3100 de 2019%' OR code LIKE 'Res. 3100 de 2019%';

-- 2. Agregar Resolución 591 de 2024 (Nuevo Manual PGIRASA — derogó Res. 1164 de 2002)
INSERT INTO public.resoluciones (
  code, code_en, entity, entity_en, title, title_en,
  applies_to, applies_to_en, summary, summary_en,
  key_requirements, key_requirements_en, sort_order, is_active
) VALUES (
  'Resolución 591 de 2024',
  'Resolution 591 of 2024',
  'MinSalud y MinAmbiente',
  'Ministry of Health & Ministry of Environment',
  'Manual de Gestión Integral de Residuos en Salud (PGIRASA)',
  'Healthcare Waste Management Manual (PGIRASA)',
  ARRAY['Consultorios','Clínicas','Laboratorios Odontológicos'],
  ARRAY['Dental Offices','Clinics','Dental Laboratories'],
  'Derogó la antigua Resolución 1164 de 2002 (PGIRHS) y adoptó el manual vigente del PGIRASA obligatorio para todo consultorio, clínica y laboratorio dental como generador de residuos.',
  'Replaced the former Resolution 1164 of 2002 (PGIRHS) and adopted the current mandatory PGIRASA manual for all dental offices, clinics, and laboratories as waste generators.',
  ARRAY[
    'Documento PGIRASA actualizado conforme al manual de la Res. 591 de 2024',
    'Segregación estricta: biosanitarios, cortopunzantes (guardianes/fresas), piezas dentales y mercuriales',
    'Contrato vigente y certificados de recolección y disposición final con gestor autorizado',
    'Registros internos de generación y capacitación documentada del equipo auxiliar'
  ],
  ARRAY[
    'Updated PGIRASA document compliant with the Res. 591 of 2024 manual',
    'Strict segregation: biohazardous, sharps (burs/needles), extracted teeth, and amalgam/mercury waste',
    'Active contract and collection/disposal certificates from an authorized waste manager',
    'Internal waste logs and documented training for dental assistants'
  ],
  2,
  true
)
ON CONFLICT (code) DO UPDATE SET
  code_en = EXCLUDED.code_en,
  entity = EXCLUDED.entity,
  entity_en = EXCLUDED.entity_en,
  title = EXCLUDED.title,
  title_en = EXCLUDED.title_en,
  applies_to = EXCLUDED.applies_to,
  applies_to_en = EXCLUDED.applies_to_en,
  summary = EXCLUDED.summary,
  summary_en = EXCLUDED.summary_en,
  key_requirements = EXCLUDED.key_requirements,
  key_requirements_en = EXCLUDED.key_requirements_en,
  sort_order = EXCLUDED.sort_order;

UPDATE public.resoluciones SET sort_order = 3 WHERE code = 'Resolución 214 de 2022';
UPDATE public.resoluciones SET sort_order = 4 WHERE code = 'Resolución 482 de 2018';

-- 3. Actualizar / insertar los 5 departamentos contrastados (.gov.co) como Disponibles
INSERT INTO public.checklist_regions (
  level, name, authority, authority_en, status, items, items_en, sort_order, is_active
) VALUES
  (
    'Departamental',
    'Córdoba',
    'Secretaría de Desarrollo de la Salud de Córdoba (cordoba.gov.co)',
    'Departmental Health Secretariat of Córdoba (cordoba.gov.co)',
    'Disponible',
    ARRAY[
      'Inscripción activa y autoevaluación vigente en el REPS antes de iniciar atención (Res. 3100/2019 y Res. 544/2023)',
      'Soportes de talento humano en ReTHUS, títulos convalidados y curso de atención a víctimas de violencia sexual',
      'Permisos previos para jornadas extramurales y cumplimiento contra operación informal (foco IVC Córdoba)',
      'Manual de bioseguridad, esterilización con controles químicos/biológicos y registros diarios',
      'PGIRASA actualizado a Resolución 591 de 2024 + certificados de gestor ambiental autorizado',
      'Hojas de vida de equipos biomédicos, mantenimiento, calibración, odontograma y consentimientos informados'
    ],
    ARRAY[
      'Active REPS registration and self-assessment prior to operating (Res. 3100/2019 & Res. 544/2023)',
      'ReTHUS staff verification, accredited diplomas, and mandatory sexual-violence care certificate',
      'Prior authorization for outreach/extramural campaigns and full compliance against unlicensed operation',
      'Biosafety manual, sterilization logs with chemical/biological indicators, and daily records',
      'PGIRASA updated to Resolution 591 of 2024 + authorized waste-disposal certificates',
      'Biomedical equipment logs, maintenance, calibration, odontograms, and signed informed consents'
    ],
    1,
    true
  ),
  (
    'Departamental',
    'Antioquia',
    'Secretaría Seccional de Salud y Protección Social de Antioquia — DSSA (dssa.gov.co)',
    'Sectional Health Secretariat of Antioquia — DSSA (dssa.gov.co)',
    'Disponible',
    ARRAY[
      'Inscripción, reporte de novedades y autoevaluación radicada en REPS bajo lineamientos de la DSSA',
      'Talento humano con ReTHUS activo, esquema de vacunación y constancias de formación continua (Res. 3100)',
      'Infraestructura: lavamanos clínico, acabados lavables y área de esterilización con zona limpia y sucia diferenciada',
      'Autoclave validado con controles químicos y biológicos + hojas de vida y mantenimiento de unidad dental',
      'Programas activos de tecnovigilancia, farmacovigilancia, bioseguridad y PGIRASA (Res. 591 de 2024)',
      'Historia clínica íntegra con odontograma, evoluciones, prescripciones y consentimientos informados firmados'
    ],
    ARRAY[
      'REPS registration, updates, and self-assessment filed under DSSA guidelines',
      'Active ReTHUS staff registration, immunization records, and continuing education certificates (Res. 3100)',
      'Infrastructure: clinical handwash sink, washable surfaces, and clearly separated clean/dirty sterilization areas',
      'Validated autoclave with chemical and biological spore tests + dental unit maintenance logs',
      'Active technovigilance, pharmacovigilance, biosafety protocols, and PGIRASA (Res. 591 of 2024)',
      'Complete dental records including odontogram, clinical notes, prescriptions, and signed informed consents'
    ],
    2,
    true
  ),
  (
    'Departamental',
    'Cundinamarca',
    'Secretaría de Salud de Cundinamarca — municipios (cundinamarca.gov.co, excluye Bogotá D.C.)',
    'Health Secretariat of Cundinamarca — municipalities (cundinamarca.gov.co, excludes Bogotá D.C.)',
    'Disponible',
    ARRAY[
      'Inscripción y actualización de novedades en REPS para sede municipal (aplica a los 116 municipios, no Bogotá D.C.)',
      'Autoevaluación anual de condiciones técnico-administrativas y de capacidad tecnológica y científica (Res. 3100 / 544)',
      'Acreditación de talento humano en ReTHUS, tarjeta profesional y certificados obligatorios vigentes',
      'Soporte de accesibilidad física y ajustes razonables conforme a la Resolución 544 de 2023 y Ley 1618',
      'PGIRASA vigente (Res. 591 de 2024), segregación en fuente y manifiestos de recolección al día',
      'Preparación documental y física para comisiones verificadoras de la Secretaría de Salud de Cundinamarca'
    ],
    ARRAY[
      'REPS registration and updates for municipal locations (covers Cundinamarca municipalities, excluding Bogotá D.C.)',
      'Annual self-assessment of administrative, technological, and clinical standards (Res. 3100 / 544)',
      'ReTHUS staff accreditation, professional licenses, and mandatory continuing education certificates',
      'Physical accessibility and reasonable accommodation compliance under Resolution 544 of 2023',
      'Updated PGIRASA (Res. 591 of 2024), proper waste segregation, and current disposal manifests',
      'Documentary and on-site readiness for Cundinamarca Health Secretariat verification commissions'
    ],
    3,
    true
  ),
  (
    'Departamental',
    'Atlántico',
    'Secretaría de Salud Departamental del Atlántico (atlantico.gov.co, excluye Distrito de Barranquilla)',
    'Departmental Health Secretariat of Atlántico (atlantico.gov.co, excludes Barranquilla District)',
    'Disponible',
    ARRAY[
      'Inscripción y reporte de novedades a través del módulo de Prestadores de Salud de la Gobernación del Atlántico',
      'Autoevaluación anual de habilitación vigente en REPS (aplica a municipios del departamento, no Barranquilla D.E.)',
      'Verificación de registros INVIMA, fechas de vencimiento y cadena de almacenamiento de insumos y anestésicos',
      'Protocolos de limpieza, desinfección, esterilización y control biológico de autoclave documentados',
      'PGIRASA actualizado (Res. 591 de 2024) con contratos y certificados de disposición final vigentes',
      'Licencia de práctica odontológica de Rayos X (Res. 482 de 2018) si el consultorio opera equipo radiológico'
    ],
    ARRAY[
      'Registration and updates filed via the Atlántico Governorate Healthcare Providers portal',
      'Active annual REPS self-assessment (applies to Atlántico municipalities, excluding Barranquilla District)',
      'Verification of INVIMA registrations, expiration dates, and proper storage for supplies and anesthetics',
      'Documented cleaning, disinfection, sterilization workflows, and autoclave biological spore testing',
      'Updated PGIRASA (Res. 591 of 2024) with active disposal contracts and certificates',
      'Dental X-ray operating license (Res. 482 of 2018) if radiological equipment is used on-site'
    ],
    4,
    true
  ),
  (
    'Departamental',
    'Bolívar',
    'Secretaría de Salud Departamental de Bolívar (bolivar.gov.co, excluye Distrito de Cartagena)',
    'Departmental Health Secretariat of Bolívar (bolivar.gov.co, excludes Cartagena District)',
    'Disponible',
    ARRAY[
      'Inscripción, novedades y autoevaluación en REPS ante la Secretaría de Salud de Bolívar (excluye Cartagena D.T. y C.)',
      'Hojas de vida de odontólogos y auxiliares, inscripción ReTHUS y constancias de formación continua',
      'Infraestructura clínica ventilada, señalizada y con área exclusiva de lavado y esterilización de instrumental',
      'Hojas de vida, cronograma de mantenimiento preventivo y calibración de equipos biomédicos',
      'PGIRASA actualizado a la Resolución 591 de 2024 y soportes de recolección de residuos peligrosos',
      'Historias clínicas, odontograma y consentimientos informados listos para visitas del plan anual de verificación'
    ],
    ARRAY[
      'REPS registration, updates, and self-assessment before the Bolívar Health Secretariat (excludes Cartagena District)',
      'Staff files for dentists and assistants, ReTHUS registration, and continuing education certificates',
      'Ventilated, properly signed clinical areas with dedicated instrument washing and sterilization zones',
      'Biomedical equipment files, preventive maintenance schedules, and calibration records',
      'PGIRASA updated to Resolution 591 of 2024 with hazardous waste collection certificates',
      'Clinical records, odontograms, and informed consents ready for annual verification visits'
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
