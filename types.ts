
export type UserRole = 'SUPER_ADMIN' | 'LAWYER' | 'CLIENT' | 'MASTER' | 'ADVOGADO' | 'CLIENTE' | 'admin' | 'advogado' | 'cliente';
export type SubscriptionStatus = 'ACTIVE' | 'PAST_DUE' | 'CANCELED' | 'TRIAL';
export type PlanType = 'FREE' | 'PRO' | 'ENTERPRISE';

// Updated User interface to support mock backend properties and standard usage
export interface User {
  id: string;
  tenantId: string;
  officeId: string;
  name: string;
  nome?: string; // For mock compatibility (mockBackend.ts)
  email: string;
  role: UserRole;
  cpf?: string;
  oab?: string;
  passwordHash: string;
  isActive: boolean;
  ativo?: boolean; // For mock compatibility (mockBackend.ts)
  createdAt: string;
  criadoEm?: string; // For mock compatibility (mockBackend.ts)
  ultimoLogin?: string; // For mock compatibility (mockBackend.ts)
  primeiroAcesso?: boolean; // For mock compatibility (mockBackend.ts)
  permissoes?: string[]; // For mock compatibility (mockBackend.ts)
  isImpersonating?: boolean;
}

// Updated Client interface to support mock backend properties and standard usage
export interface Client {
  id: string;
  tenantId: string;
  name: string;
  nome?: string; // For mock compatibility (mockBackend.ts)
  cpf: string;
  phone: string;
  telefone?: string; // For mock compatibility (mockBackend.ts)
  email?: string;
  sexo?: string;
  birthDate?: string;
  observacao?: string;
  password?: string;
  userId?: string; // For mock compatibility (mockBackend.ts)
  advogadoId?: string; // For mock compatibility (mockBackend.ts)
}

export interface Adversary {
  id: string;
  tenantId: string;
  name: string;
  documentType?: string;
  cpf?: string;
  sexo?: string;
  birthDate?: string;
  rg?: string;
  estadoCivil?: string;
  nacionalidade?: string;
  profissao?: string;
  email?: string;
  phone?: string;
  cep?: string;
  address?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  observacao?: string;
  createdAt: string;
}

export interface LegalCase {
  id: string;
  tenantId?: string;
  caseNumber: string;
  title: string;
  clientName: string;
  status: string;
  area?: string;
  court?: string;
  value?: string;
  createdAt: string;
  description?: string;
  password?: string;
}

// AppView expanded to include all view states used in the application
export type AppView = 'home' | 'portal' | 'client-portal' | 'blog' | 'blog-post' | 'calculator-page' | 'blog-post-calc' | 'about' | 'terms' | 'privacy';

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
  slug: string;
  metaDescription: string;
  tags: string[];
}

// SectionId enum for consistent anchor navigation across components
export enum SectionId {
  Home = 'home',
  About = 'about',
  Services = 'services',
  Previdenciario = 'previdenciario',
  Complementares = 'complementares',
  Gallery = 'gallery',
  Associates = 'associates',
  FAQ = 'faq',
  Contact = 'contact',
  Blog = 'blog',
  Instagram = 'instagram',
  Calculator = 'calculator'
}

// Interfaces required for services/mockBackend.ts and services/saasBackend.ts
export interface Lawyer {
  id: string;
  userId: string;
  oab: string;
  plano: PlanType;
  statusConta: string;
  especialidades: string[];
}

export interface LegalProcess {
  id: string;
  officeId: string;
  clienteId: string;
  advogadoId: string;
  numeroCNJ: string;
  cpfVinculado: string;
  tribunal: string;
  status: string;
  progresso: number;
  decisaoIA: {
    resumoSimplificado: string;
    impacto: string;
    proximosPassos: string;
    revisadoPorAdvogado: boolean;
  };
  predicaoIA: {
    probabilidadeExito: number;
    nivelRisco: 'BAIXO' | 'MEDIO' | 'ALTO';
    recomendacaoEstrategica: string;
  };
  criadoEm: string;
  ultimaAtualizacao: string;
}

export interface Office {
  id: string;
  name: string;
}

export interface LegalFee {
  id: string;
  status: string;
  valor: number;
}

export interface LegalDeadline {
  id: string;
  status: string;
}

export interface AuditLog {
  id: string;
  officeId: string;
  usuarioId: string;
  acao: string;
  entidade: string;
  data: string;
  ip: string;
}

export interface LegalDocument {
  id: string;
}