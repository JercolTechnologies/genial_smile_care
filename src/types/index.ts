export interface IProduct {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: {
    asset: {
      url: string;
    };
  };
  category: string;
  price?: number;
  currency?: "COP" | "USD";
  usage?: string;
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
  category: "Vinculación Laboral" | "Capacitación Clínica";
  description: string;
  price: number;
  currency: "COP";
  platformAccess: string;
  durationHours: number;
  resolutionRef?: string;
  topics: string[];
  icon: string;
  videoUrl?: string;
  imageUrl?: string;
  featured?: boolean;
}

export interface IResolution {
  _id: string;
  code: string;
  entity: string;
  title: string;
  appliesTo: ("Consultorios" | "Clínicas" | "Laboratorios Odontológicos")[];
  summary: string;
  keyRequirements: string[];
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
  category: InstrumentalCategory;
  step?: number;
  function: string;
  organizationTip: string;
  imageUrl?: string;
}

export interface IChecklistRegion {
  _id: string;
  level: "Departamental" | "Municipal";
  name: string;
  authority: string;
  status: "Disponible" | "Próximamente";
  items: string[];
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
