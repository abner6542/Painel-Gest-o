import type React from 'react';

export enum ResourceType {
  Script = 'Script',
  Planilha = 'Planilha',
  Dashboard = 'Dashboard',
  Ferramenta = 'Ferramenta',
  Relatorio = 'Relatório',
  Checklist = 'Checklist',
  Auditoria = 'Auditoria',
  Treinamento = 'Treinamento'
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  link: string;
  type: ResourceType;
  highlight?: boolean;
  version?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  // Fix: Use React.ReactNode for the icon type to resolve the JSX namespace error.
  icon: React.ReactNode;
  sae: ResourceItem[];
  sas: ResourceItem[];
}

export interface SearchCorpusItem {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  category: string;
}
