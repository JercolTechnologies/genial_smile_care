export type Lang = "ES" | "EN";

export const translations = {
  ES: {
    whatsappDefaultLabel: "Escríbenos",
    nav: {
      inicio: "Inicio",
      servicios: "Servicios",
      insumos: "Insumos",
      quienesSomos: "Quiénes somos",
      idioma: "Idioma",
      whatsappMessage:
        "Hola Genial Smile Care, vengo desde la página web y me gustaría recibir más información.",
      services: [
        {
          label: "Cursos de Certificación",
          description: "$19.900 COP · Plataforma 24/7",
          href: "/#capacitaciones" as const,
        },
        {
          label: "Instrumentales Odontológicos",
          description: "Video y guía visual paso a paso",
          href: "/#instrumentales" as const,
        },
        {
          label: "Auditoría y Consultoría",
          description: "Checklist, resoluciones y auxiliares",
          href: "/#auditoria" as const,
        },
        {
          label: "Promoción y Prevención",
          description: "Jornadas por etapa de la vida",
          href: "/#jornadas" as const,
        },
        {
          label: "Consultas Online",
          description: "Atención bilingüe (ES / EN)",
          href: "/#consultas-online" as const,
        },
      ],
    },
    hero: {
      badge: "Plataforma 24/7 · Cursos desde $19.900 COP",
      titleStart: "Formación clínica y",
      titleHighlight: "respaldo normativo",
      titleEnd: "en salud bucal",
      subtitle:
        "Formación, respaldo normativo y cuidado bucal con criterio clínico. Cursos de certificación laboral, auditoría interna para consultorios, organización de instrumentales y consultas online en Español e Inglés.",
      ctaCourses: "Explorar cursos 24/7",
      whatsappMessage:
        "Hola Genial Smile Care, quisiera recibir orientación sobre sus cursos y servicios.",
      stats: [
        { value: "24/7", label: "Plataforma virtual" },
        { value: "$19.900", label: "Cursos certificables (COP)" },
        { value: "ES / EN", label: "Consultas online" },
      ],
      cardBadge: "Acceso inmediato 24/7 · Colombia e Internacional",
      cardTitle: "Tu aliado en odontología y normativa",
      cardDesc:
        "Acompañamos a profesionales, auxiliares, consultorios y pacientes en cada etapa.",
      cardBullets: [
        "Certificación laboral y capacitación en instrumentales",
        "Auditoría interna para Secretarías de Salud (Res. 3100)",
        "Consultas odontológicas online en Español e Inglés",
      ],
    },
    capacitaciones: {
      badge: "Educación · Plataforma 24/7",
      title: "Cursos de certificación para vinculación laboral",
      subtitlePrefix:
        "Accede en cualquier momento a nuestra plataforma virtual 24/7 y obtén tus certificados de formación continua exigidos en el sector salud en Colombia por solo",
      subtitleSuffix: "cada uno.",
      hoursSuffix: "horas · 24/7",
      courseMsg: (title: string, price: string) =>
        `Hola Genial Smile Care, me interesa el curso de ${title} (${price}) en la plataforma 24/7. ¿Me compartes la información para inscribirme?`,
      instBadge: "Capacitación Clínica + Video",
      instFallbackTitle: "Organización de Instrumentales Odontológicos",
      instFallbackDesc:
        "Aprende la clasificación, secuencia de uso, armado de bandejas y alistamiento de esterilización del instrumental odontológico con apoyo audiovisual.",
      instPriceLabel: "Valor:",
      instMsg:
        "Hola Genial Smile Care, me interesa la capacitación en Organización de Instrumentales Odontológicos. ¿Me podrías dar más información?",
      videoTitle: "Video: Instrumentales Odontológicos",
      videoDesc:
        "Demostración práctica de organización de bandejas, limpieza, empaque y esterilización paso a paso.",
      videoReserved: "Espacio reservado para video oficial",
      guideTitle: "Guía didáctica de instrumentales por categoría",
      guideDesc:
        "Explora cada grupo para ver su función clínica y recomendación de organización en bandeja.",
      stepLabel: "Paso",
      orgLabel: "Organización:",
      categories: {
        "Diagnóstico y Examen": "Diagnóstico y Examen",
        "Operatoria Dental": "Operatoria Dental",
        "Acabado y Pulido": "Acabado y Pulido",
        "Periodoncia e Higiene": "Periodoncia e Higiene",
        "Cirugía Básica": "Cirugía Básica",
      } as Record<string, string>,
    },
    inspeccion: {
      badge: "Normativa Colombiana · Auditoría Interna",
      title: "Prepara tu consultorio para pasar inspección sin sanciones",
      subtitle:
        "Respaldamos a consultorios, clínicas y laboratorios odontológicos en el cumplimiento de las resoluciones nacionales y los criterios de las Secretarías de Salud Departamentales y Municipales.",
      resTitle: "Resoluciones Nacionales Colombianas",
      resSubtitle:
        "Marco normativo clave para consultorios, clínicas y laboratorios odontológicos.",
      chkBadge: "Evita sanciones y cierres",
      chkTitle: "Lista de chequeo por Secretaría de Salud",
      chkSubtitle:
        "Consulta los puntos clave evaluados en inspecciones departamentales y municipales / distritales.",
      chkClarification:
        "Nota normativa: Los 7 estándares de habilitación (Res. 3100/2019 y Res. 544/2023) y el PGIRASA (Res. 591/2024) son nacionales. Lo que cambia según tu territorio es la autoridad competente (Departamental/Distrital para REPS y Rayos X; Municipal para concepto sanitario y control local), los canales de radicación y los focos de inspección IVC.",
      levelLabels: {
        Departamental: "Departamental",
        Municipal: "Municipal / Distrital",
      },
      statusLabels: {
        Disponible: "Disponible",
        Próximamente: "Próximamente",
      },
      notListedText:
        "¿Tu departamento o municipio no está en el listado y quieres conocer su lista de chequeo?",
      notListedMsg:
        "Hola Genial Smile Care, mi departamento o municipio no está en el listado de la lista de chequeo de Secretaría de Salud y me gustaría conocerla. ¿Me pueden orientar?",
      auditTitle: "Auditoría interna y capacitación para tu equipo",
      auditSubtitle:
        "Revisamos administrativa y operativamente tu consultorio para asegurar que cumpla la normativa antes de la visita oficial.",
      durationLabel: "Modalidad / Duración:",
      auditMsg: (title: string) =>
        `Hola Genial Smile Care, me interesa el servicio de ${title} para mi consultorio. ¿Me compartes más información?`,
      auditCards: [
        {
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
        },
        {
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
        },
      ],
    },
    jornadas: {
      badge: "Promoción y Prevención",
      title: "Tratamientos odontológicos de promoción y prevención",
      subtitle:
        "Programas preventivos, educación en higiene oral y jornadas comunitarias diseñadas para cada etapa de la vida.",
      whatsappMsg: (title: string, audience: string) =>
        `Hola Genial Smile Care, me interesa recibir información sobre ${title} (${audience}). ¿Me pueden orientar?`,
      items: [
        {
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
        },
        {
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
        },
        {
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
        },
        {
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
        },
        {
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
        },
      ],
    },
    insumos: {
      badge: "Insumos de Higiene Oral · Guía Didáctica",
      title: "Conoce los insumos clave para el cuidado oral",
      subtitle:
        "Material educativo sobre implementos e insumos recomendados para una correcta higiene bucal en cada etapa.",
      viewAll: "Ver guía completa",
      usageLabel: "Uso recomendado:",
      cardFooter: "Ficha didáctica",
      allFilter: "Todos",
      helpTitle:
        "¿Tienes dudas sobre qué insumo de higiene oral recomendar o usar?",
      helpDesc:
        "Escríbenos y recibe orientación profesional según la edad o necesidad clínica.",
      helpMsg:
        "Hola Genial Smile Care, estuve revisando la guía didáctica de insumos de higiene oral y quisiera recibir orientación.",
    },
    consultasOnline: {
      badge: "Atención Internacional · Español / English",
      title: "Consultas Odontológicas y Asesorías Online",
      subtitle:
        "Atención profesional desde cualquier país, con orientación clínica personalizada en Español e Inglés.",
      availability: "Agenda flexible · Atención internacional",
      highlights: [
        "Orientación odontológica preventiva y segunda opinión clínica",
        "Atención bilingüe certificada (Español / English) para pacientes en el exterior",
        "Guía personalizada de higiene oral y plan de cuidado en casa",
        "Asesoría virtual para consultorios y equipos de salud",
      ],
      whatsappMsg:
        "Hola Genial Smile Care, me interesa una consulta odontológica online (Español / English). ¿Me compartes disponibilidad e información?",
      cardTitle: "Care without borders / Atención sin fronteras",
      cardDesc:
        "Orientación profesional desde Colombia para pacientes, familias y equipos de salud en cualquier país, en tu idioma.",
    },
    quienesSomos: {
      badge: "Quiénes somos",
      title: "Sabiduría clínica al servicio de tu sonrisa y tu consultorio",
      body: "integramos educación continua en salud, consultoría normativa odontológica y promoción y prevención. Nuestro propósito es brindar herramientas claras, accesibles y actualizadas tanto para profesionales y auxiliares como para pacientes y familias.",
      locationBadge: "Córdoba, Colombia · Cobertura nacional e internacional",
      pillars: [
        {
          title: "Criterio clínico y normativo",
          description:
            "Acompañamos a consultorios, clínicas y laboratorios en el cumplimiento real de las resoluciones colombianas y visitas de Secretarías de Salud.",
        },
        {
          title: "Educación continua 24/7",
          description:
            "Facilitamos el acceso a certificaciones obligatorias para vinculación laboral y entrenamiento práctico para auxiliares en salud oral.",
        },
        {
          title: "Atención cercana y humana",
          description:
            "Promovemos hábitos saludables en niños, jóvenes, adultos y adultos mayores, tanto en territorio como a través de consultas online ES / EN.",
        },
      ],
      whatsappMsg:
        "Hola Genial Smile Care, me gustaría conocer más sobre ustedes y sus servicios. ¿Me pueden orientar?",
    },
    footer: {
      tagline:
        "Cuidado y educación en salud bucal para toda la familia: cursos 24/7, auditoría normativa, instrumentales y consultas online.",
      servicesHeading: "Servicios",
      contactHeading: "Contacto",
      services: [
        { label: "Capacitaciones y Cursos", href: "/#capacitaciones" as const },
        { label: "Inspección y Auditoría", href: "/#auditoria" as const },
        { label: "Promoción y Prevención", href: "/#jornadas" as const },
        { label: "Insumos de Higiene Oral", href: "/#productos" as const },
      ],
      rights: "Todos los derechos reservados.",
      privacy: "Política de privacidad",
      developedBy: "Desarrollado por",
    },
    chat: {
      subtitle: "Elige un tema para escribirnos",
      buttonLabel: "Escríbenos",
      topics: [
        {
          label: "Cursos de certificación ($19.900)",
          message:
            "Hola Genial Smile Care, me interesan los cursos de certificación laboral ($19.900 COP) en la plataforma 24/7. ¿Me compartes información?",
        },
        {
          label: "Auditoría interna / Lista de chequeo",
          message:
            "Hola Genial Smile Care, me interesa información sobre auditoría interna y listas de chequeo para mi consultorio.",
        },
        {
          label: "Consultas online (ES / EN)",
          message:
            "Hola Genial Smile Care, me interesa una consulta odontológica online (Español / English). ¿Me compartes disponibilidad?",
        },
        {
          label: "Otra consulta general",
          message:
            "Hola Genial Smile Care, vengo desde la página web y me gustaría recibir más información.",
        },
      ],
    },
  },
  EN: {
    whatsappDefaultLabel: "Message us",
    nav: {
      inicio: "Home",
      servicios: "Services",
      insumos: "Oral Care Guide",
      quienesSomos: "About Us",
      idioma: "Language",
      whatsappMessage:
        "Hello Genial Smile Care, I visited your website and would like more information.",
      services: [
        {
          label: "Certification Courses",
          description: "$19,900 COP · 24/7 Platform",
          href: "/#capacitaciones" as const,
        },
        {
          label: "Dental Instruments",
          description: "Video & step-by-step visual guide",
          href: "/#instrumentales" as const,
        },
        {
          label: "Audit & Consulting",
          description: "Checklists, regulations & assistants",
          href: "/#auditoria" as const,
        },
        {
          label: "Promotion & Prevention",
          description: "Programs for every stage of life",
          href: "/#jornadas" as const,
        },
        {
          label: "Online Consultations",
          description: "Bilingual care (ES / EN)",
          href: "/#consultas-online" as const,
        },
      ],
    },
    hero: {
      badge: "24/7 Platform · Courses from $19,900 COP",
      titleStart: "Clinical training &",
      titleHighlight: "regulatory support",
      titleEnd: "in oral health",
      subtitle:
        "Training, regulatory compliance, and oral care with clinical judgment. Certified healthcare courses, internal audits for dental clinics, instrument organization, and bilingual online consultations.",
      ctaCourses: "Explore 24/7 courses",
      whatsappMessage:
        "Hello Genial Smile Care, I would like guidance about your courses and services.",
      stats: [
        { value: "24/7", label: "Online platform" },
        { value: "$19,900", label: "Certified courses (COP)" },
        { value: "ES / EN", label: "Online consultations" },
      ],
      cardBadge: "Instant 24/7 access · Colombia & International",
      cardTitle: "Your partner in dentistry & compliance",
      cardDesc:
        "Supporting professionals, dental assistants, clinics, and patients at every stage.",
      cardBullets: [
        "Healthcare certification & dental instrument training",
        "Internal audit for Health Department inspections (Res. 3100)",
        "Online dental consultations in Spanish & English",
      ],
    },
    capacitaciones: {
      badge: "Education · 24/7 Platform",
      title: "Certification courses for healthcare employment",
      subtitlePrefix:
        "Access our 24/7 online platform anytime and earn continuing education certificates required in Colombia's healthcare sector for only",
      subtitleSuffix: "each.",
      hoursSuffix: "hours · 24/7",
      courseMsg: (title: string, price: string) =>
        `Hello Genial Smile Care, I am interested in the "${title}" course (${price}) on the 24/7 platform. Could you share enrollment details?`,
      instBadge: "Clinical Training + Video",
      instFallbackTitle: "Dental Instrument Organization",
      instFallbackDesc:
        "Learn classification, clinical sequence, tray setup, cleaning, packaging, and sterilization workflows with audiovisual guidance.",
      instPriceLabel: "Price:",
      instMsg:
        "Hello Genial Smile Care, I am interested in the Dental Instrument Organization training. Could you share more information?",
      videoTitle: "Video: Dental Instruments",
      videoDesc:
        "Practical demonstration of tray organization, cleaning, packaging, and step-by-step sterilization.",
      videoReserved: "Reserved space for official video",
      guideTitle: "Didactic guide to dental instruments by category",
      guideDesc:
        "Explore each group to review clinical functions and tray organization tips.",
      stepLabel: "Step",
      orgLabel: "Organization:",
      categories: {
        "Diagnóstico y Examen": "Diagnosis & Exam",
        "Operatoria Dental": "Restorative Dentistry",
        "Acabado y Pulido": "Finishing & Polishing",
        "Periodoncia e Higiene": "Periodontics & Hygiene",
        "Cirugía Básica": "Basic Surgery",
      } as Record<string, string>,
    },
    inspeccion: {
      badge: "Colombian Regulations · Internal Audit",
      title: "Prepare your dental clinic to pass inspections penalty-free",
      subtitle:
        "We help dental offices, clinics, and dental laboratories comply with national health resolutions and regional/municipal Health Department standards.",
      resTitle: "Colombian National Health Resolutions",
      resSubtitle:
        "Key regulatory framework for dental offices, clinics, and laboratories.",
      chkBadge: "Avoid fines & closures",
      chkTitle: "Health Department Inspection Checklist",
      chkSubtitle:
        "Review key verification points evaluated during departmental and municipal / district inspections.",
      chkClarification:
        "Regulatory note: The 7 licensing standards (Res. 3100/2019 & Res. 544/2023) and PGIRASA (Res. 591/2024) are national across Colombia. What varies by territory is the competent authority (Departmental/District for REPS & X-rays; Municipal for local sanitary permits), filing portals, and IVC inspection priorities.",
      levelLabels: {
        Departamental: "Departmental",
        Municipal: "Municipal / District",
      },
      statusLabels: {
        Disponible: "Available",
        Próximamente: "Coming soon",
      },
      notListedText:
        "Is your department or municipality not listed yet and you want to see its checklist?",
      notListedMsg:
        "Hello Genial Smile Care, my department or municipality is not listed in the Health Department checklist and I would like to learn about it.",
      auditTitle: "Internal audit & training for your dental team",
      auditSubtitle:
        "We review your clinic administratively and operationally to ensure full compliance before an official inspection.",
      durationLabel: "Format / Duration:",
      auditMsg: (title: string) =>
        `Hello Genial Smile Care, I am interested in "${title}" for my clinic. Could you share more details?`,
      auditCards: [
        {
          title: "Comprehensive Internal Regulatory Audit",
          target: "Dental offices, clinics & laboratories",
          description:
            "We assess whether your practice meets 100% of Health Department standards so you pass inspections without sanctions or closures.",
          deliverables: [
            "Full mock inspection visit",
            "Document review (REPS, protocols, informed consents, waste plan)",
            "Operational check of biosafety and sterilization workflows",
            "Findings report and prioritized action plan",
          ],
          duration: "1 to 3 days depending on scope",
        },
        {
          title: "Organization & Training for Dental Assistants",
          target: "Oral health assistant teams",
          description:
            "We organize your clinic and train assistants in instrument handling, biosafety, tray preparation, and inspection readiness.",
          deliverables: [
            "Standardization and labeling of instruments and trays",
            "Hands-on sterilization and biosafety training",
            "Daily opening and closing operational guide",
            "On-site or virtual coaching",
          ],
          duration: "Intensive workshop or monthly plan",
        },
      ],
    },
    jornadas: {
      badge: "Promotion & Prevention",
      title: "Preventive dental care & oral health programs",
      subtitle:
        "Preventive treatments, oral hygiene education, and community campaigns designed for every stage of life.",
      whatsappMsg: (title: string, audience: string) =>
        `Hello Genial Smile Care, I would like information about "${title}" (${audience}).`,
      items: [
        {
          audience: "Children",
          title: "Pediatric Promotion & Prevention",
          description:
            "Playful activities and preventive care so children learn proper brushing habits and feel comfortable visiting the dentist.",
          benefits: [
            "Plaque control & supervised brushing",
            "Topical fluoride & dental sealants",
            "Early cavity detection",
            "Friendly, educational environment",
          ],
          schedule: "Biweekly",
        },
        {
          audience: "Youth",
          title: "Youth Oral Health & Orthodontics",
          description:
            "Focused on braces hygiene, prophylaxis, and preventing gingival inflammation in teenagers and young adults.",
          benefits: [
            "Brushing techniques with braces",
            "Gingivitis prevention",
            "Prophylaxis & preventive guidance",
            "Personalized coaching",
          ],
          schedule: "Monthly",
        },
        {
          audience: "Adults",
          title: "Adult Preventive Oral Care",
          description:
            "Preventive clinical assessment, scaling, prophylaxis, and daily periodontal care habits for adults.",
          benefits: [
            "Preventive periodontal checkup",
            "Early cavity screening",
            "Personalized hygiene plan",
            "Healthy diet & habits",
          ],
          schedule: "Monthly",
        },
        {
          audience: "Seniors",
          title: "Senior Oral Health Care",
          description:
            "Specialized preventive attention for older adults: denture care, gum health, and compassionate follow-up.",
          benefits: [
            "Denture cleaning & maintenance",
            "Gingival health monitoring",
            "Priority humanized care",
            "Guidance for family & caregivers",
          ],
          schedule: "Biweekly",
        },
        {
          audience: "Community P&P",
          title: "Community Promotion & Prevention Campaigns",
          description:
            "Institutional and community oral screenings, educational fairs, and awareness campaigns.",
          benefits: [
            "Preventive dental screenings",
            "Oral health fairs & outreach",
            "Educational materials for attendees",
            "Coverage for schools & companies",
          ],
          schedule: "By schedule",
        },
      ],
    },
    insumos: {
      badge: "Oral Hygiene Supplies · Didactic Guide",
      title: "Essential oral care supplies explained",
      subtitle:
        "Educational sheets on recommended oral hygiene tools and how to use them properly at every stage.",
      viewAll: "View full guide",
      usageLabel: "Recommended use:",
      cardFooter: "Didactic sheet",
      allFilter: "All",
      helpTitle: "Need guidance on which oral hygiene supply to use or recommend?",
      helpDesc:
        "Message us to receive professional advice tailored to age or clinical need.",
      helpMsg:
        "Hello Genial Smile Care, I was reviewing the oral hygiene didactic guide and would like professional guidance.",
    },
    consultasOnline: {
      badge: "International Care · Español / English",
      title: "Online Dental Consultations & Advisory",
      subtitle:
        "Professional guidance from anywhere in the world, with personalized clinical orientation in Spanish and English.",
      availability: "Flexible schedule · International service",
      highlights: [
        "Preventive dental guidance and clinical second opinions",
        "Bilingual care (Spanish / English) for international patients",
        "Personalized home oral hygiene and care plan",
        "Virtual consulting for dental offices and healthcare teams",
      ],
      whatsappMsg:
        "Hello Genial Smile Care, I am interested in an online dental consultation (English / Spanish). Could you share availability and details?",
      cardTitle: "Care without borders / Atención sin fronteras",
      cardDesc:
        "Professional orientation from Colombia for patients, families, and healthcare teams in any country, in your language.",
    },
    quienesSomos: {
      badge: "About Us",
      title: "Clinical wisdom dedicated to your smile and your practice",
      body: "we bring together continuing healthcare education, dental regulatory consulting, and preventive oral care. Our mission is to provide clear, accessible, and up-to-date tools for professionals, assistants, patients, and families.",
      locationBadge: "Córdoba, Colombia · National & International coverage",
      pillars: [
        {
          title: "Clinical & regulatory expertise",
          description:
            "We guide dental offices, clinics, and laboratories in complying with Colombian health regulations and inspections.",
        },
        {
          title: "24/7 continuing education",
          description:
            "Accessible mandatory healthcare certifications and practical training for dental assistants.",
        },
        {
          title: "Warm, humanized care",
          description:
            "Promoting healthy oral habits for all ages, both locally and through bilingual online consultations.",
        },
      ],
      whatsappMsg:
        "Hello Genial Smile Care, I would like to learn more about your team and services.",
    },
    footer: {
      tagline:
        "Oral health education and care for the whole family: 24/7 courses, regulatory audits, instruments, and online consultations.",
      servicesHeading: "Services",
      contactHeading: "Contact",
      services: [
        { label: "Training & Courses", href: "/#capacitaciones" as const },
        { label: "Inspection & Audit", href: "/#auditoria" as const },
        { label: "Promotion & Prevention", href: "/#jornadas" as const },
        { label: "Oral Hygiene Guide", href: "/#productos" as const },
      ],
      rights: "All rights reserved.",
      privacy: "Privacy policy",
      developedBy: "Developed by",
    },
    chat: {
      subtitle: "Choose a topic to message us",
      buttonLabel: "Message us",
      topics: [
        {
          label: "Certification courses ($19,900 COP)",
          message:
            "Hello Genial Smile Care, I am interested in the 24/7 certification courses ($19,900 COP). Could you share more details?",
        },
        {
          label: "Internal audit / Inspection checklist",
          message:
            "Hello Genial Smile Care, I would like information about internal audits and inspection checklists for my clinic.",
        },
        {
          label: "Online consultations (ES / EN)",
          message:
            "Hello Genial Smile Care, I am interested in an online dental consultation (English / Spanish). Could you share availability?",
        },
        {
          label: "General inquiry",
          message:
            "Hello Genial Smile Care, I visited your website and would like more information.",
        },
      ],
    },
  },
};
