export interface IProduct {
  _id: string;
  name: string;
  nameEn?: string;
  slug: string;
  description: string;
  descriptionEn?: string;
  image: {
    asset: {
      url: string;
    };
  };
  category: string;
  categoryEn?: string;
  price?: number;
  currency?: "COP" | "USD";
  usage?: string;
  usageEn?: string;
}

export interface IService {
  _id: string;
  title: string;
  category: "Capacitaciones" | "Inspección Normativa";
  description: string;
  details: string[];
  icon: string;
  location?: string;
  duration?: string;
}

export interface IJornada {
  _id: string;
  audience:
    | "Niños"
    | "Jóvenes"
    | "Adultos"
    | "Adultos Mayores"
    | "Promoción y Prevención";
  title: string;
  description: string;
  benefits: string[];
  schedule?: string;
  icon: string;
}

export interface ICourse {
  _id: string;
  slug: string;
  title: string;
  titleEn?: string;
  category: "Vinculación Laboral" | "Capacitación Clínica";
  description: string;
  descriptionEn?: string;
  price: number;
  currency: "COP";
  platformAccess: string;
  durationHours: number;
  resolutionRef?: string;
  resolutionRefEn?: string;
  topics: string[];
  topicsEn?: string[];
  icon: string;
  videoUrl?: string;
  imageUrl?: string;
  featured?: boolean;
}

export interface IResolution {
  _id: string;
  code: string;
  codeEn?: string;
  entity: string;
  entityEn?: string;
  title: string;
  titleEn?: string;
  appliesTo: ("Consultorios" | "Clínicas" | "Laboratorios Odontológicos")[];
  appliesToEn?: string[];
  summary: string;
  summaryEn?: string;
  keyRequirements: string[];
  keyRequirementsEn?: string[];
}

export type InstrumentalCategory =
  | "Diagnóstico y Examen"
  | "Operatoria Dental"
  | "Acabado y Pulido"
  | "Periodoncia e Higiene"
  | "Cirugía Básica";

export interface IInstrumental {
  _id: string;
  name: string;
  nameEn?: string;
  category: InstrumentalCategory;
  step?: number;
  function: string;
  functionEn?: string;
  organizationTip: string;
  organizationTipEn?: string;
  imageUrl?: string;
}

export interface IChecklistRegion {
  _id: string;
  level: "Departamental" | "Municipal";
  name: string;
  authority: string;
  authorityEn?: string;
  status: "Disponible" | "Próximamente";
  items: string[];
  itemsEn?: string[];
}

export interface IAuditService {
  _id: string;
  title: string;
  target: string;
  description: string;
  deliverables: string[];
  duration: string;
  icon: string;
}

export interface IOnlineConsultationInfo {
  title: string;
  subtitle: string;
  languages: ("Español" | "English")[];
  availability: string;
  highlights: string[];
  ctaLabel: string;
}

export interface ITraining {
  _id: string;
  title: string;
  description: string;
  date: string;
  capacity: number;
  location: string;
}

export interface IEvent {
  _id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  image?: {
    asset: {
      url: string;
    };
  };
}

export interface IInspection {
  _id: string;
  name: string;
  description: string;
  price?: number;
  estimatedTime?: string;
}
