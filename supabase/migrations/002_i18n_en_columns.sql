-- ============================================================================
-- Migración 002: Columnas de traducción automática al inglés (*_en)
-- La clienta edita solo en español en /admin y /api/translate rellena *_en.
-- ============================================================================

-- 1. cursos
ALTER TABLE public.cursos
  ADD COLUMN IF NOT EXISTS title_en TEXT,
  ADD COLUMN IF NOT EXISTS description_en TEXT,
  ADD COLUMN IF NOT EXISTS resolution_ref_en TEXT,
  ADD COLUMN IF NOT EXISTS topics_en TEXT[];

-- 2. insumos
ALTER TABLE public.insumos
  ADD COLUMN IF NOT EXISTS name_en TEXT,
  ADD COLUMN IF NOT EXISTS category_en TEXT,
  ADD COLUMN IF NOT EXISTS description_en TEXT,
  ADD COLUMN IF NOT EXISTS usage_en TEXT;

-- 3. instrumentales
ALTER TABLE public.instrumentales
  ADD COLUMN IF NOT EXISTS name_en TEXT,
  ADD COLUMN IF NOT EXISTS function_en TEXT,
  ADD COLUMN IF NOT EXISTS organization_tip_en TEXT;

-- 4. checklist_regions
ALTER TABLE public.checklist_regions
  ADD COLUMN IF NOT EXISTS authority_en TEXT,
  ADD COLUMN IF NOT EXISTS items_en TEXT[];

-- 5. resoluciones
ALTER TABLE public.resoluciones
  ADD COLUMN IF NOT EXISTS code_en TEXT,
  ADD COLUMN IF NOT EXISTS entity_en TEXT,
  ADD COLUMN IF NOT EXISTS title_en TEXT,
  ADD COLUMN IF NOT EXISTS applies_to_en TEXT[],
  ADD COLUMN IF NOT EXISTS summary_en TEXT,
  ADD COLUMN IF NOT EXISTS key_requirements_en TEXT[];

-- ============================================================================
-- Traducciones base en inglés para los registros iniciales
-- ============================================================================

-- cursos
UPDATE public.cursos SET
  title_en = 'Comprehensive Care for Victims of Sexual Violence',
  description_en = 'Mandatory continuing education for outpatient and dental healthcare staff under current Colombian national guidelines.',
  resolution_ref_en = 'Resolution 3100 of 2019 · Ministry of Health',
  topics_en = ARRAY['Comprehensive care pathway','Differential and gender-sensitive approach','Mandatory reporting & documentation','Downloadable certificate']
WHERE slug = 'atencion-victimas-violencia-sexual';

UPDATE public.cursos SET
  title_en = 'Care for Victims of Chemical Agent Attacks',
  description_en = 'First-response protocol, immediate irrigation, stabilization, and timely referral for chemical substance injuries.',
  resolution_ref_en = 'Resolution 3100 of 2019 · Human Talent Standard',
  topics_en = ARRAY['Chemical first aid','Decontamination protocol','Intersectoral referral pathway','Employment certification']
WHERE slug = 'atencion-victimas-agentes-quimicos';

UPDATE public.cursos SET
  title_en = 'Basic Life Support (BLS)',
  description_en = 'Cardiorespiratory emergency management in dental clinics, high-quality CPR, and safe AED use for dentists and assistants.',
  resolution_ref_en = 'Resolution 3100 of 2019 · Risk Management',
  topics_en = ARRAY['Adult and pediatric CPR','Safe AED operation','Airway obstruction management','In-office medical emergencies']
WHERE slug = 'soporte-vital-basico-bls';

UPDATE public.cursos SET
  title_en = 'Grief Management in Healthcare Services',
  description_en = 'Empathetic support tools, assertive communication, and emotional containment for healthcare and patient-service teams.',
  resolution_ref_en = 'Continuing Healthcare Education',
  topics_en = ARRAY['Stages of grief','Delivering difficult news','Emotional support','Healthcare staff self-care']
WHERE slug = 'manejo-del-duelo-en-salud';

UPDATE public.cursos SET
  title_en = 'Humanization in Healthcare Services',
  description_en = 'Strengthening dignified treatment, patient safety, and humanized experiences in dental offices, clinics, and health centers.',
  resolution_ref_en = 'Patient Safety Policy · Ministry of Health',
  topics_en = ARRAY['Dignified care & clinical empathy','Patient rights and duties','Effective communication','Safety culture']
WHERE slug = 'humanizacion-servicios-salud';

UPDATE public.cursos SET
  title_en = 'Dental Instrument Organization',
  description_en = 'Step-by-step audiovisual training on instrument classification, clinical tray setup, washing, packaging, and sterilization.',
  resolution_ref_en = 'Biosafety Best Practices',
  topics_en = ARRAY['Identification by specialty','Clinical tray setup','Washing & packaging sequence','Sterilization control']
WHERE slug = 'organizacion-instrumentales-odontologicos';

-- insumos
UPDATE public.insumos SET
  name_en = 'Kids Oral Hygiene Kit',
  category_en = 'Children',
  description_en = 'Ultra-soft toothbrush, fluoride toothpaste, and educational pouch designed to encourage daily brushing habits.',
  usage_en = 'Recommended for children ages 3 to 10 under adult supervision.'
WHERE slug = 'kit-higiene-oral-infantil';

UPDATE public.insumos SET
  name_en = 'Professional Ultra-Soft Toothbrush',
  category_en = 'Adults',
  description_en = 'Rounded soft bristles and ergonomic handle designed to protect enamel and delicate gums.',
  usage_en = 'Daily use; replace every 3 months.'
WHERE slug = 'cepillo-dental-profesional';

UPDATE public.insumos SET
  name_en = 'Alcohol-Free Fluoride Mouthwash',
  category_en = 'Oral Care',
  description_en = 'Alcohol-free antiseptic formula that helps control bacterial plaque and strengthens tooth enamel.',
  usage_en = 'Rinse with 15 ml for 30 seconds after brushing.'
WHERE slug = 'enjuague-bucal-fluor';

UPDATE public.insumos SET
  name_en = 'Waxed Dental Floss + Interdental Brushes',
  category_en = 'Oral Care',
  description_en = 'Interproximal cleaning kit ideal for tight spaces, crowns, and orthodontic patients.',
  usage_en = 'Nighttime use prior to toothbrushing.'
WHERE slug = 'hilo-dental-premium';

-- instrumentales
UPDATE public.instrumentales SET
  name_en = 'Mouth Mirror #5',
  function_en = 'Provides indirect vision, illuminates the operative field, and gently retracts soft tissues.',
  organization_tip_en = 'Always place on the far left of the basic diagnostic tray.'
WHERE category = 'Diagnóstico y Examen' AND name = 'Espejo bucal N.° 5';

UPDATE public.instrumentales SET
  name_en = 'Double-Ended Dental Explorer',
  function_en = 'Detects irregularities in pits, fissures, restoration margins, and carious lesions.',
  organization_tip_en = 'Protect sharp tips inside sterilization pouches to avoid punctures.'
WHERE category = 'Diagnóstico y Examen' AND name = 'Explorador dental doble';

UPDATE public.instrumentales SET
  name_en = 'Cotton Pliers',
  function_en = 'Grasps and transfers cotton rolls, pellets, articulating paper, and small items in the mouth.',
  organization_tip_en = 'Check firm tip alignment before pouching for autoclaving.'
WHERE category = 'Diagnóstico y Examen' AND name = 'Pinza algodonera';

UPDATE public.instrumentales SET
  name_en = 'Abrasive Disc',
  function_en = 'Defines labial planes and initial resin contour.',
  organization_tip_en = 'Sort in an organizer by grit (coarse to extra-fine).'
WHERE category = 'Acabado y Pulido' AND name = 'Disco abrasivo';

UPDATE public.instrumentales SET
  name_en = 'Rubber Point',
  function_en = 'Refines surface texture and hard-to-reach interproximal zones.',
  organization_tip_en = 'Group by manufacturer color-coded grit.'
WHERE category = 'Acabado y Pulido' AND name = 'Punta de goma';

UPDATE public.instrumentales SET
  name_en = 'Rubber Cup',
  function_en = 'Refines anatomical relief and developmental lobes on anterior teeth.',
  organization_tip_en = 'Disinfect and sterilize according to manufacturer guidelines.'
WHERE category = 'Acabado y Pulido' AND name = 'Copa de goma';

UPDATE public.instrumentales SET
  name_en = 'Abrasive Polishing Spiral',
  function_en = 'Reduces surface roughness while adapting to convex and concave contours.',
  organization_tip_en = 'Store in a labeled bur block following the polishing sequence.'
WHERE category = 'Acabado y Pulido' AND name = 'Espiral abrasiva';

UPDATE public.instrumentales SET
  name_en = 'Fine Polishing Spiral',
  function_en = 'Enhances luster and optical smoothness of composite restorations.',
  organization_tip_en = 'Use strictly after the abrasive spiral without mixing steps.'
WHERE category = 'Acabado y Pulido' AND name = 'Espiral fina';

UPDATE public.instrumentales SET
  name_en = 'Brush or Felt Wheel + Diamond Paste',
  function_en = 'Delivers final enamel-like gloss on anterior composite restorations.',
  organization_tip_en = 'Keep felt wheel clean and dedicated exclusively to diamond paste.'
WHERE category = 'Acabado y Pulido' AND name = 'Cepillo o fieltro + pasta diamantada';

-- resoluciones
UPDATE public.resoluciones SET
  code_en = 'Resolution 3100 of 2019',
  entity_en = 'Ministry of Health & Social Protection',
  title_en = 'Unified Healthcare Provider Licensing System (SUH)',
  applies_to_en = ARRAY['Dental Offices','Clinics'],
  summary_en = 'Defines REPS registration procedures and the 7 mandatory licensing standards for dental offices and clinics in Colombia.',
  key_requirements_en = ARRAY['Staff registered in ReTHUS with continuing education certificates','Physical infrastructure and dedicated sterilization areas','Biomedical equipment logs, maintenance, and calibration','Priority clinical protocols, biosafety, and dental records']
WHERE code = 'Resolución 3100 de 2019';

UPDATE public.resoluciones SET
  code_en = 'Resolution 214 of 2022',
  entity_en = 'Ministry of Health / INVIMA',
  title_en = 'Sanitary Requirements for Custom-Made Oral Medical Devices',
  applies_to_en = ARRAY['Dental Laboratories'],
  summary_en = 'Establishes sanitary standards for dental labs manufacturing, repairing, or adapting prostheses and oral appliances under INVIMA oversight.',
  key_requirements_en = ARRAY['INVIMA sanitary opening and operating certification (5-year validity)','Accredited technical director and quality control','Traceability under formal prescription from a licensed dentist','Good manufacturing practices and material control']
WHERE code = 'Resolución 214 de 2022';

UPDATE public.resoluciones SET
  code_en = 'Resolution 482 of 2018',
  entity_en = 'Ministry of Health & Social Protection',
  title_en = 'Use of Ionizing Radiation Equipment (Dental X-Rays)',
  applies_to_en = ARRAY['Dental Offices','Clinics'],
  summary_en = 'Regulates operating licenses and radiation protection standards for practices with intraoral or panoramic dental X-ray equipment.',
  key_requirements_en = ARRAY['Active license issued by the Departmental Health Secretariat','Radiation protection course certificate for operating staff','Equipment quality control and dosimetry where applicable','Lead protective gear (lead apron and thyroid collar)']
WHERE code = 'Resolución 482 de 2018';

-- checklist_regions
UPDATE public.checklist_regions SET
  authority_en = 'Departmental Health Secretariat of Córdoba',
  items_en = ARRAY['Active REPS registration and renewal (Res. 3100 of 2019)','Staff files, ReTHUS registration, and continuing education certificates','Biosafety manual, sterilization workflows, and biological spore tests','Healthcare Waste Management Plan (PGIRASA) and disposal contract','Biomedical equipment logs, maintenance schedule, and calibration','Informed consents and clinical records compliant with regulations']
WHERE level = 'Departamental' AND name = 'Córdoba';

UPDATE public.checklist_regions SET
  authority_en = 'Departmental Health Secretariat of Antioquia',
  items_en = ARRAY['Departmental inspection checklist being updated — message us for direct guidance.']
WHERE level = 'Departamental' AND name = 'Antioquia';

UPDATE public.checklist_regions SET
  authority_en = 'Municipal Health Secretariat of Montería',
  items_en = ARRAY['Favorable sanitary concept and proper area/evacuation signage','Daily cleaning and disinfection logs for surfaces and dental units','Verification of supplies with INVIMA registration and expiration dates','Hand hygiene protocol and proper PPE usage by dental assistants','Up-to-date pest control, fumigation, and water tank cleaning certificates']
WHERE level = 'Municipal' AND name = 'Montería';

UPDATE public.checklist_regions SET
  authority_en = 'Municipal Health Secretariat of Cereté',
  items_en = ARRAY['Municipal inspection checklist available upon direct request.']
WHERE level = 'Municipal' AND name = 'Cereté';
