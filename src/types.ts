export type Role = 'Admin' | 'Owner' | 'Consultor' | 'Usuario' | 'Viewer';

export interface CompanyProfile {
  name: string;
  cif: string;
  legalForm: string; // SL, SA, Autónomo, coop, etc.
  region: string; // Andalucía, Cataluña, etc.
  province: string;
  sector: string; // Tecnológico, Industrial, Agroalimentario, Comercio, etc.
  cnae: string;
  yearEstablished: number;
  employeesCount: number;
  annualRevenue: number; // in EUR
  annualBalance: number; // in EUR
  businessType: 'Autónomo' | 'Microempresa' | 'PYME' | 'Startup' | 'Gran Empresa';
  services: string[];
  targetClients: string;
  marketScope: 'Local' | 'Nacional' | 'Internacional';
  exports: boolean;
  needs: string[]; // Digitalización, Contratación, Sostenibilidad, Maquinaria, Formación, Ciberseguridad, I+D, Internacionalización, Marketing
  plannedInvestment: {
    amount: number;
    expectedDate: string;
    investmentType: string;
    description: string;
  };
  completionPercentage: number;
}

export type GrantCategory =
  | 'Digitalización'
  | 'Innovación'
  | 'Contratación'
  | 'Sostenibilidad'
  | 'Internacionalización'
  | 'Formación'
  | 'Ciberseguridad'
  | 'Maquinaria'
  | 'I+D'
  | 'Marketing';

export type GrantStatus = 'Abierta' | 'Próxima' | 'Cerrada' | 'Pendiente de convocatoria';
export type DifficultyLevel = 'Baja' | 'Media' | 'Alta' | 'Muy Alta';

export interface Grant {
  id: string;
  title: string;
  organism: string;
  description: string;
  maxAmount: string; // e.g. "12.000 €" or "75.000 €"
  numberValue: number; // numeric value representing maximum amount in EUR
  difficulty: DifficultyLevel;
  category: GrantCategory;
  timeToPrepare: string; // e.g. "3 semanas"
  deadline: string; // YYYY-MM-DD format
  status: GrantStatus;
  logoUrl?: string;
  relevanceReason: string;
  // Details fields
  scope: string; // Nacional, Autonómica, etc.
  region?: string;
  beneficiaries: string[];
  requirements: string[];
  subventedExpenses: string[];
  subventedPercentage: string; // e.g. "70%" or "100%"
  openDate: string;
  closeDate: string;
  requiredDocuments: string[];
  stepsToApply: string[];
  exclusionRisks: string[];
}

export type ApplicationState =
  | 'Detectada'
  | 'En análisis'
  | 'Documentación pendiente'
  | 'Borrador preparado'
  | 'En revisión'
  | 'Presentada'
  | 'Requerimiento'
  | 'Aprobada'
  | 'Denegada'
  | 'Cobrada';

export interface Application {
  id: string;
  companyId: string; // associated client company
  companyName: string;
  grantId: string;
  grantTitle: string;
  organism: string;
  estimatedAmount: number;
  assignedConsultant: string;
  deadline: string;
  nextAction: string;
  pendingDocuments: string[];
  status: ApplicationState;
  notes: string;
  activityLogs: { date: string; text: string; user: string }[];
  draftsCount: number;
  progressPercent: number;
  matchScore: number;
}

export interface DocumentFile {
  id: string;
  name: string;
  category: 'Empresa' | 'Fiscal' | 'Laboral' | 'Proyecto' | 'Presupuestos' | 'Certificados' | 'Solicitudes' | 'Resoluciones';
  uploadedAt: string;
  expiresAt: string | null;
  status: 'Válido' | 'Caducado' | 'Pendiente de revisión' | 'Falta';
  companyId: string;
  companyName: string;
  applicationId?: string;
  applicationTitle?: string;
  downloadUrl: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: 'Límite Ayuda' | 'Vencimiento Documento' | 'Requerimiento' | 'Recordatorio' | 'Resolución';
  date: string; // YYYY-MM-DD
  description: string;
  priority: 'Alta' | 'Media' | 'Baja';
  companyName?: string;
}

export interface AlertItem {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  priority: 'Baja' | 'Media' | 'Alta' | 'Crítica';
  category: string;
  read: boolean;
  companyName?: string;
}

export interface AIDraft {
  id: string;
  title: string;
  category: string;
  content: string;
  lastSaved: string;
  progressPercent: number;
  grantId: string;
  companyId: string;
}

export interface ClientCompany {
  id: string;
  name: string;
  sector: string;
  region: string;
  profileCompletion: number;
  compatibleGrantsCount: number;
  activeApplicationsCount: number;
  potentialAmount: number;
  pendingDocumentsCount: number;
  urgentDeadline: string | null;
  internalConsultant: string;
  cif: string;
  profile: CompanyProfile;
}
