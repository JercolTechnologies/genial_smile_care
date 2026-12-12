import type {
  IProduct,
  IService,
  IJornada,
  ICourse,
  IResolution,
  IInstrumental,
  IChecklistRegion,
  IAuditService,
  IOnlineConsultationInfo,
} from "@/types";

export type { IService, IJornada };

// ---------------------------------------------------------------------------
// Configuración base del sitio (Fase 1 - reemplazar datos reales en Etapa 5)
// ---------------------------------------------------------------------------

export const siteConfig = {
  brandName: "Genial Smile Care",
  slogan: "Formación, respaldo normativo y cuidado bucal con criterio clínico.",
  phoneDisplay: "+57 311 340 3728",
  whatsappNumber: "573113403728",
  email: "contacto@genialsmilecare.com",
  location: "Córdoba, Colombia",
  platformAvailability: "Plataforma 24/7",
  courseBasePriceCOP: 19900,
  instagramHandle: "@genialsmilecare",
};

// ---------------------------------------------------------------------------
// Cursos de Certificación para Vinculación Laboral ($19.900 COP · 24/7)
// ---------------------------------------------------------------------------

export const mockCourses: ICourse[] = [
  {
    _id: "curso-violencia-sexual",
    slug: "atencion-victimas-violencia-sexual",
    title: "Atención Integral a Víctimas de Violencia Sexual",
    category: "Vinculación Laboral",
    description:
      "Formación continua obligatoria para talento humano en consulta externa y servicios odontológicos según lineamientos nacionales vigentes.",
    price: 19900,
    currency: "COP",
    platformAccess: "Plataforma 24/7",
    durationHours: 40,
    resolutionRef: "Resolución 3100 de 2019 · MinSalud",
    topics: [
      "Ruta de atención integral",
      "Enfoque diferencial y de género",
      "Registro y notificación obligatoria",
      "Certificado descargable",
    ],
    icon: "shield",
    featured: true,
  },
  {
    _id: "curso-agentes-quimicos",
    slug: "atencion-victimas-agentes-quimicos",
    title: "Atención a Víctimas de Agentes Químicos",
    category: "Vinculación Laboral",
    description:
      "Protocolo de primera respuesta, lavado inmediato, estabilización y remisión oportuna ante agresiones con sustancias químicas.",
    price: 19900,
    currency: "COP",
    platformAccess: "Plataforma 24/7",
    durationHours: 40,
    resolutionRef: "Resolución 3100 de 2019 · Estándar Talento Humano",
    topics: [
      "Primeros auxilios químicos",
      "Protocolo de descontaminación",
      "Ruta intersectorial",
      "Certificación para hoja de vida",
    ],
    icon: "flask",
    featured: true,
  },
  {
    _id: "curso-bls",
    slug: "soporte-vital-basico-bls",
    title: "Soporte Vital Básico (BLS)",
    category: "Vinculación Laboral",
    description:
      "Manejo de emergencias cardiorrespiratorias en consultorio, RCP de alta calidad y uso de DEA para odontólogos y auxiliares.",
    price: 19900,
    currency: "COP",
    platformAccess: "Plataforma 24/7",
    durationHours: 40,
    resolutionRef: "Resolución 3100 de 2019 · Gestión del Riesgo",
    topics: [
      "RCP en adultos y pediatría",
      "Uso seguro del DEA",
      "Manejo de obstrucción de vía aérea",
      "Emergencias en consultorio",
    ],
    icon: "heart-pulse",
    featured: true,
  },
  {
    _id: "curso-duelo",
    slug: "manejo-del-duelo-en-salud",
    title: "Manejo del Duelo en Servicios de Salud",
    category: "Vinculación Laboral",
    description:
      "Herramientas de acompañamiento empático, comunicación asertiva y contención emocional para equipos de salud y atención al usuario.",
    price: 19900,
    currency: "COP",
    platformAccess: "Plataforma 24/7",
    durationHours: 20,
    resolutionRef: "Formación Continua en Salud",
    topics: [
      "Etapas del duelo",
      "Comunicación de noticias difíciles",
      "Contención emocional",
      "Cuidado del personal de salud",
    ],
    icon: "heart-handshake",
  },
  {
    _id: "curso-humanizacion",
    slug: "humanizacion-servicios-salud",
    title: "Humanización en los Servicios de Salud",
    category: "Vinculación Laboral",
    description:
      "Fortalecimiento del trato digno, seguridad del paciente y experiencia humanizada en consultorios, clínicas y centros de salud.",
    price: 19900,
    currency: "COP",
    platformAccess: "Plataforma 24/7",
    durationHours: 20,
    resolutionRef: "Política de Seguridad del Paciente · MinSalud",
    topics: [
      "Trato digno y empatía clínica",
      "Derechos y deberes del paciente",
      "Comunicación efectiva",
      "Cultura de seguridad",
    ],
    icon: "sparkles",
  },
  {
    _id: "curso-instrumentales",
    slug: "organizacion-instrumentales-odontologicos",
    title: "Organización de Instrumentales Odontológicos",
    category: "Capacitación Clínica",
    description:
      "Capacitación audiovisual paso a paso sobre clasificación, alistamiento de bandejas, lavado, empaque y esterilización del instrumental.",
    price: 19900,
    currency: "COP",
    platformAccess: "Plataforma 24/7 · Incluye video",
    durationHours: 16,
    resolutionRef: "Buenas Prácticas de Bioseguridad",
    topics: [
      "Identificación por especialidad",
      "Armado de bandejas clínicas",
      "Secuencia de lavado y empaque",
      "Control de esterilización",
    ],
    icon: "video",
    featured: true,
  },
];

// ---------------------------------------------------------------------------
// Resoluciones Nacionales Colombianas (Consultorios, Clínicas y Laboratorios)
// ---------------------------------------------------------------------------

export const mockResolutions: IResolution[] = [
  {
    _id: "res-3100-2019",
    code: "Resolución 3100 de 2019",
    entity: "Ministerio de Salud y Protección Social",
    title: "Sistema Único de Habilitación (SUH) para Prestadores de Salud",
    appliesTo: ["Consultorios", "Clínicas"],
    summary:
      "Define los procedimientos y condiciones de inscripción en el REPS y los 7 estándares de habilitación obligatorios para consultorios y clínicas odontológicas.",
    keyRequirements: [
      "Talento humano inscrito en ReTHUS y constancias de formación continua",
      "Infraestructura física y áreas diferenciadas de esterilización",
      "Dotación biomédica con hojas de vida, mantenimiento y calibración",
      "Procesos prioritarios, bioseguridad e historia clínica",
    ],
  },
  {
    _id: "res-214-2022",
    code: "Resolución 214 de 2022",
    entity: "MinSalud / INVIMA",
    title: "Requisitos Sanitarios para Dispositivos Médicos sobre Medida Bucal",
    appliesTo: ["Laboratorios Odontológicos"],
    summary:
      "Establece los requisitos sanitarios que deben cumplir los laboratorios de mecánica dental que fabrican, reparan o adaptan prótesis y aparatos bucales ante el INVIMA.",
    keyRequirements: [
      "Certificación sanitaria de apertura y funcionamiento ante INVIMA (vigencia 5 años)",
      "Dirección técnica acreditada y control de calidad",
      "Trazabilidad bajo prescripción formal del odontólogo tratante",
      "Buenas prácticas de manufactura y control de insumos",
    ],
  },
  {
    _id: "res-482-2018",
    code: "Resolución 482 de 2018",
    entity: "Ministerio de Salud y Protección Social",
    title: "Uso de Equipos Generadores de Radiación Ionizante",
    appliesTo: ["Consultorios", "Clínicas"],
    summary:
      "Reglamenta la licencia de práctica médica/odontológica y las medidas de radioprotección para consultorios con equipos de Rayos X intraoral o panorámico.",
    keyRequirements: [
      "Licencia vigente expedida por la Secretaría de Salud departamental",
      "Certificado de curso de radioprotección del personal operador",
      "Control de calidad del equipo y dosimetría cuando aplica",
      "Elementos de protección plomados (chaleco y collar tiroideo)",
    ],
  },
];

// ---------------------------------------------------------------------------
// Listado de Instrumentales Odontológicos (por categoría + secuencia visual)
// ---------------------------------------------------------------------------

export const mockInstrumentales: IInstrumental[] = [
  // Diagnóstico y Examen
  {
    _id: "inst-espejo",
    name: "Espejo bucal N.° 5",
    category: "Diagnóstico y Examen",
    function:
      "Permite visión indirecta, iluminación del campo operatorio y separación suave de tejidos blandos.",
    organizationTip:
      "Ubicar siempre al inicio izquierdo de la bandeja básica de diagnóstico.",
  },
  {
    _id: "inst-explorador",
    name: "Explorador dental doble",
    category: "Diagnóstico y Examen",
    function:
      "Detecta irregularidades en fosas, fisuras, márgenes de restauraciones y presencia de caries.",
    organizationTip:
      "Proteger puntas activas en el empaque de esterilización para evitar perforaciones.",
  },
  {
    _id: "inst-pinza-algodonera",
    name: "Pinza algodonera",
    category: "Diagnóstico y Examen",
    function:
      "Sujeta y traslada rollos de algodón, torundas, papel de articular y elementos pequeños en boca.",
    organizationTip:
      "Verificar cierre firme de puntas antes de embolsar para autoclave.",
  },
  {
    _id: "inst-sonda-periodontal",
    name: "Sonda periodontal milimetrada",
    category: "Diagnóstico y Examen",
    function:
      "Mide la profundidad del surco gingival, bolsas periodontales y nivel de inserción clínica.",
    organizationTip:
      "Guardar separada de instrumentos cortantes para conservar legible la graduación.",
  },

  // Operatoria Dental
  {
    _id: "inst-cucharilla",
    name: "Cucharilla de dentina",
    category: "Operatoria Dental",
    function:
      "Remueve tejido cariado reblandecido de forma controlada durante la preparación cavitaria.",
    organizationTip:
      "Clasificar por calibre (pequeña, mediana, grande) en caja de operatoria.",
  },
  {
    _id: "inst-espatula-resina",
    name: "Espátula para resina (teflón / titanio)",
    category: "Operatoria Dental",
    function:
      "Lleva, adapta y modela resina compuesta sin adherirse al material restaurador.",
    organizationTip:
      "Limpiar residuos de resina antes del curado y no rayar el recubrimiento.",
  },
  {
    _id: "inst-aplicador-dycal",
    name: "Aplicador de hidróxido de calcio",
    category: "Operatoria Dental",
    function:
      "Coloca bases cavitarias y protectores pulpares en cavidades profundas con precisión.",
    organizationTip:
      "Acompañar junto a la loseta de mezcla en el kit de restauración.",
  },
  {
    _id: "inst-brunidor",
    name: "Bruñidor y condensador",
    category: "Operatoria Dental",
    function:
      "Compacta el material restaurador y suaviza márgenes anatómicos en la superficie dental.",
    organizationTip:
      "Ordenar siguiendo la secuencia clínica: excavación → inserción → modelado.",
  },

  // Acabado y Pulido (secuencia paso a paso)
  {
    _id: "inst-disco-abrasivo",
    name: "Disco abrasivo",
    category: "Acabado y Pulido",
    step: 1,
    function: "Define los planos vestibulares y el contorno inicial de la resina.",
    organizationTip: "Clasificar en organizador por grano (grueso a extrafino).",
  },
  {
    _id: "inst-punta-goma",
    name: "Punta de goma",
    category: "Acabado y Pulido",
    step: 2,
    function: "Refina la textura superficial y zonas interproximales de difícil acceso.",
    organizationTip: "Separar por código de color según abrasividad del fabricante.",
  },
  {
    _id: "inst-copa-goma",
    name: "Copa de goma",
    category: "Acabado y Pulido",
    step: 3,
    function: "Refina el relieve anatómico y los lóbulos de desarrollo en dientes anteriores.",
    organizationTip: "Desinfectar y esterilizar según ficha técnica del fabricante.",
  },
  {
    _id: "inst-espiral-abrasiva",
    name: "Espiral abrasiva",
    category: "Acabado y Pulido",
    step: 4,
    function: "Reduce la rugosidad superficial adaptándose a superficies convexas y cóncavas.",
    organizationTip: "Almacenar en fresero con etiqueta de secuencia de pulido.",
  },
  {
    _id: "inst-espiral-fina",
    name: "Espiral fina",
    category: "Acabado y Pulido",
    step: 5,
    function: "Aumenta el lustre y homogeneidad óptica de la restauración.",
    organizationTip: "Usar únicamente después de la espiral abrasiva sin mezclar pasos.",
  },
  {
    _id: "inst-cepillo-fieltro",
    name: "Cepillo o fieltro + pasta diamantada",
    category: "Acabado y Pulido",
    step: 6,
    function: "Aporta el brillo final tipo esmalte natural en resinas anteriores.",
    organizationTip: "Mantener el fieltro limpio y exclusivo para pasta diamantada.",
  },

  // Periodoncia e Higiene
  {
    _id: "inst-curetas-gracey",
    name: "Curetas Gracey",
    category: "Periodoncia e Higiene",
    function:
      "Realizan raspaje y alisado radicular subgingival específico por grupo dental.",
    organizationTip:
      "Ordenar numéricamente (5-6, 7-8, 11-12, 13-14) en casete de periodoncia.",
  },
  {
    _id: "inst-escalador",
    name: "Escalador / Raspador Jacquette",
    category: "Periodoncia e Higiene",
    function:
      "Elimina cálculo supragingival y placa mineralizada en espacios interproximales.",
    organizationTip: "Revisar filo periódicamente y esterilizar en bolsa individual.",
  },

  // Cirugía Básica
  {
    _id: "inst-carpule",
    name: "Jeringa Carpule",
    category: "Cirugía Básica",
    function: "Permite la administración controlada de anestesia local dental.",
    organizationTip:
      "Verificar mecanismo de aspiración y rosca antes de cada esterilización.",
  },
  {
    _id: "inst-elevadores",
    name: "Elevadores rectos y de bandera",
    category: "Cirugía Básica",
    function: "Luxan el órgano dental y separan el ligamento periodontal previo a la exodoncia.",
    organizationTip: "Agrupar por ancho de punta (delgado, mediano, ancho) en kit quirúrgico.",
  },
  {
    _id: "inst-forceps",
    name: "Fórceps odontológicos",
    category: "Cirugía Básica",
    function: "Realizan la aprehensión y extracción controlada según arcada y pieza dental.",
    organizationTip: "Rotular por número (150, 151, 69, etc.) y lubricar bisagras.",
  },
];

// ---------------------------------------------------------------------------
// Lista de Chequeo por Secretaría de Salud (Departamental y Municipal)
// ---------------------------------------------------------------------------

export const mockChecklistRegions: IChecklistRegion[] = [
  {
    _id: "dep-cordoba",
    level: "Departamental",
    name: "Córdoba",
    authority: "Secretaría de Desarrollo de la Salud de Córdoba",
    status: "Disponible",
    items: [
      "Inscripción y actualización vigente en el REPS (Res. 3100 de 2019)",
      "Hojas de vida de talento humano, ReTHUS y certificados de formación continua",
      "Manual de bioseguridad, rutas de esterilización y controles biológicos",
      "Plan de Gestión Integral de Residuos (PGIRASA) y contrato de recolección",
      "Hojas de vida de equipos biomédicos, cronograma de mantenimiento y calibración",
      "Consentimientos informados e historias clínicas conforme a la normativa",
    ],
  },
  {
    _id: "dep-antioquia",
    level: "Departamental",
    name: "Antioquia",
    authority: "Secretaría Seccional de Salud y Protección Social de Antioquia",
    status: "Próximamente",
    items: [
      "Lista de verificación departamental en actualización — escríbenos para asesoría directa.",
    ],
  },
  {
    _id: "dep-atlantico",
    level: "Departamental",
    name: "Atlántico",
    authority: "Secretaría de Salud Departamental del Atlántico",
    status: "Próximamente",
    items: [
      "Lista de verificación departamental en actualización — escríbenos para asesoría directa.",
    ],
  },
  {
    _id: "dep-bolivar",
    level: "Departamental",
    name: "Bolívar",
    authority: "Secretaría de Salud Departamental de Bolívar",
    status: "Próximamente",
    items: [
      "Lista de verificación departamental en actualización — escríbenos para asesoría directa.",
    ],
  },
  {
    _id: "mun-monteria",
    level: "Municipal",
    name: "Montería",
    authority: "Secretaría de Salud Municipal de Montería",
    status: "Disponible",
    items: [
      "Concepto sanitario favorable y señalización de áreas y rutas de evacuación",
      "Registro de limpieza y desinfección diaria de superficies y unidades",
      "Verificación de insumos con registro sanitario INVIMA y fechas de vencimiento",
      "Protocolo de lavado de manos y uso correcto de EPP por parte de auxiliares",
      "Certificado de fumigación, control de plagas y lavado de tanques al día",
    ],
  },
  {
    _id: "mun-cerete",
    level: "Municipal",
    name: "Cereté",
    authority: "Secretaría de Salud Municipal de Cereté",
    status: "Próximamente",
    items: [
      "Lista de chequeo municipal disponible bajo solicitud directa.",
    ],
  },
  {
    _id: "mun-lorica",
    level: "Municipal",
    name: "Lorica",
    authority: "Secretaría de Salud Municipal de Lorica",
    status: "Próximamente",
    items: [
      "Lista de chequeo municipal disponible bajo solicitud directa.",
    ],
  },
  {
    _id: "mun-sahagun",
    level: "Municipal",
    name: "Sahagún",
    authority: "Secretaría de Salud Municipal de Sahagún",
    status: "Próximamente",
    items: [
      "Lista de chequeo municipal disponible bajo solicitud directa.",
    ],
  },
];

// ---------------------------------------------------------------------------
// Servicios de Auditoría Interna y Consultoría para Consultorios
// ---------------------------------------------------------------------------

export const mockAuditServices: IAuditService[] = [
  {
    _id: "aud-interna-integral",
    title: "Auditoría Interna Normativa (Administrativa y Operativa)",
    target: "Consultorios, clínicas y laboratorios odontológicos",
    description:
      "Evaluamos si tu consultorio cumple al 100% con los estándares exigidos por las Secretarías de Salud para superar visitas de inspección sin sanciones ni cierres.",
    deliverables: [
      "Simulacro completo de visita de inspección",
      "Revisión documental (REPS, protocolos, consentimientos, PGIRASA)",
      "Verificación operativa de bioseguridad y esterilización",
      "Informe de hallazgos y plan de acción priorizado",
    ],
    duration: "1 a 3 días según alcance",
    icon: "clipboard-check",
  },
  {
    _id: "aud-auxiliares",
    title: "Organización y Capacitación para Auxiliares",
    target: "Equipos auxiliares en salud oral",
    description:
      "Organizamos el consultorio y entrenamos a tus auxiliares en manejo de instrumentales, bioseguridad, alistamiento de bandejas y respuesta ante inspecciones.",
    deliverables: [
      "Estandarización y rotulación de instrumentales y bandejas",
      "Entrenamiento práctico en esterilización y bioseguridad",
      "Guía operativa diaria para apertura y cierre del consultorio",
      "Acompañamiento en sitio o virtual",
    ],
    duration: "Jornada intensiva o plan mensual",
    icon: "users",
  },
];

// ---------------------------------------------------------------------------
// Consultas Online Bilingües (Español / Inglés — Para otros países)
// ---------------------------------------------------------------------------

export const mockOnlineConsultation: IOnlineConsultationInfo = {
  title: "Consultas Odontológicas y Asesorías Online",
  subtitle:
    "Atención profesional desde cualquier país, con orientación clínica personalizada en Español e Inglés.",
  languages: ["Español", "English"],
  availability: "Agenda flexible · Atención internacional",
  highlights: [
    "Orientación odontológica preventiva y segunda opinión clínica",
    "Atención bilingüe certificada (Español / English) para pacientes en el exterior",
    "Guía personalizada de higiene oral y plan de cuidado en casa",
    "Asesoría virtual para consultorios y equipos de salud",
  ],
  ctaLabel: "Agendar consulta online",
};

// ---------------------------------------------------------------------------
// Servicios heredados (compatibilidad temporal durante Etapa 2)
// ---------------------------------------------------------------------------

export const mockServices: IService[] = [
  {
    _id: "cap-1",
    title: "Capacitación en Higiene Bucal",
    category: "Capacitaciones",
    description:
      "Formación teórico-práctica en técnicas de cepillado, uso de hilo dental y prevención de caries para equipos de salud y comunidad.",
    details: [
      "Técnicas de cepillado",
      "Uso de hilo y enjuague",
      "Alimentación saludable",
      "Certificación digital",
    ],
    icon: "graduation",
    location: "Plataforma 24/7 o presencial",
    duration: "2 horas",
  },
  {
    _id: "cap-2",
    title: "Capacitación en Salud Bucal Escolar",
    category: "Capacitaciones",
    description:
      "Programa educativo dirigido a docentes y estudiantes para fomentar hábitos de higiene oral dentro del aula.",
    details: [
      "Charlas interactivas",
      "Material didáctico",
      "Guía para docentes",
      "Actividades lúdicas",
    ],
    icon: "school",
    location: "Instituciones educativas",
    duration: "3 horas",
  },
  {
    _id: "ins-1",
    title: "Inspección Normativa Municipal",
    category: "Inspección Normativa",
    description:
      "Auditoría interna y verificación del cumplimiento de la normativa municipal vigente en materia de salud bucal.",
    details: [
      "Verificación de cumplimiento",
      "Informe técnico detallado",
      "Plan de mejora",
      "Acompañamiento previo a visita",
    ],
    icon: "landmark",
    location: "Secretarías de Salud Municipales",
    duration: "1 a 3 días",
  },
  {
    _id: "ins-2",
    title: "Inspección Normativa Departamental",
    category: "Inspección Normativa",
    description:
      "Evaluación integral frente a los lineamientos departamentales de salud bucal (Resolución 3100 de 2019) para consultorios y clínicas.",
    details: [
      "Levantamiento de información",
      "Diagnóstico institucional",
      "Recomendaciones normativas",
      "Acompañamiento técnico",
    ],
    icon: "building",
    location: "Córdoba y cobertura nacional",
    duration: "Según alcance",
  },
];

// ---------------------------------------------------------------------------
// Tratamientos y Jornadas de Promoción y Prevención por público objetivo
// ---------------------------------------------------------------------------

export const mockJornadas: IJornada[] = [
  {
    _id: "jor-1",
    audience: "Niños",
    title: "Promoción y Prevención Infantil",
    description:
      "Actividades lúdicas y tratamientos preventivos para que los más pequeños aprendan a cepillarse correctamente y pierdan el miedo al odontólogo.",
    benefits: [
      "Control de placa y cepillado supervisado",
      "Aplicación tópica de flúor y sellantes",
      "Detección temprana de caries",
      "Ambiente lúdico y educativo",
    ],
    schedule: "Cada 15 días",
    icon: "baby",
  },
  {
    _id: "jor-2",
    audience: "Jóvenes",
    title: "Promoción y Prevención para Jóvenes",
    description:
      "Enfoque en higiene con ortodoncia, cepillado con brackets, profilaxis y prevención de enfermedades gingivales.",
    benefits: [
      "Técnicas de higiene con brackets",
      "Prevención de gingivitis",
      "Profilaxis y educación preventiva",
      "Orientación personalizada",
    ],
    schedule: "Mensual",
    icon: "youth",
  },
  {
    _id: "jor-3",
    audience: "Adultos",
    title: "Promoción y Prevención para Adultos",
    description:
      "Valoración clínica preventiva, detartraje, profilaxis y educación sobre el cuidado periodontal diario en la edad adulta.",
    benefits: [
      "Revisión periodontal preventiva",
      "Detección oportuna de caries",
      "Plan de higiene personalizado",
      "Hábitos y alimentación saludable",
    ],
    schedule: "Mensual",
    icon: "adult",
  },
  {
    _id: "jor-4",
    audience: "Adultos Mayores",
    title: "Promoción y Prevención para Adultos Mayores",
    description:
      "Atención preventiva especializada para el adulto mayor: cuidado de prótesis, salud de encías y seguimiento continuo.",
    benefits: [
      "Limpieza y cuidado de prótesis",
      "Control de salud gingival",
      "Atención prioritaria y humanizada",
      "Orientación a cuidadores y familia",
    ],
    schedule: "Quincenal",
    icon: "senior",
  },
  {
    _id: "jor-5",
    audience: "Promoción y Prevención",
    title: "Jornadas Comunitarias de Promoción y Prevención",
    description:
      "Campañas institucionales y comunitarias de tamizaje, profilaxis educativa y sensibilización en salud bucal.",
    benefits: [
      "Tamizajes odontológicos preventivos",
      "Ferias y brigadas de salud oral",
      "Material didáctico para participantes",
      "Cobertura para colegios y empresas",
    ],
    schedule: "Bajo programación",
    icon: "prevention",
  },
];

// ---------------------------------------------------------------------------
// Insumos de Higiene Oral (catálogo con precio COP opcional)
// ---------------------------------------------------------------------------

export const mockProducts: IProduct[] = [
  {
    _id: "prod-1",
    name: "Kit de Higiene Oral Infantil",
    slug: "kit-higiene-oral-infantil",
    category: "Niños",
    description:
      "Cepillo de cerdas ultrasuaves, crema dental con flúor y estuche didáctico para incentivar el cepillado diario.",
    usage: "Recomendado para niños de 3 a 10 años bajo supervisión.",
    image: { asset: { url: "/images/placeholder.jpg" } },
    price: 28000,
    currency: "COP",
  },
  {
    _id: "prod-2",
    name: "Cepillo Dental Profesional Ultrasuave",
    slug: "cepillo-dental-profesional",
    category: "Adultos",
    description:
      "Cerdas suaves de punta redondeada y mango ergonómico diseñados para proteger el esmalte y las encías.",
    usage: "Uso diario, reemplazo sugerido cada 3 meses.",
    image: { asset: { url: "/images/placeholder.jpg" } },
    price: 18000,
    currency: "COP",
  },
  {
    _id: "prod-3",
    name: "Enjuague Bucal con Flúor Sin Alcohol",
    slug: "enjuague-bucal-fluor",
    category: "Cuidado Oral",
    description:
      "Fórmula antiséptica sin alcohol que ayuda a controlar la placa bacteriana y refuerza el esmalte dental.",
    usage: "Enjuagar 15 ml durante 30 segundos después del cepillado.",
    image: { asset: { url: "/images/placeholder.jpg" } },
    price: 22000,
    currency: "COP",
  },
  {
    _id: "prod-4",
    name: "Seda Dental Encerada + Cepillos Interdentales",
    slug: "hilo-dental-premium",
    category: "Cuidado Oral",
    description:
      "Kit de limpieza interproximal ideal para espacios estrechos, coronas y pacientes con ortodoncia.",
    usage: "Uso nocturno previo al cepillado dental.",
    image: { asset: { url: "/images/placeholder.jpg" } },
    price: 16000,
    currency: "COP",
  },
];
