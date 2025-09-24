import React from 'react';
import type { Category } from './types';
import { ResourceType } from './types';

const icons = {
  Recebimento: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  ),
  Devolucao: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
    </svg>
  ),
  Qualidade: (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  QG: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  ),
  Inventario: (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V7M4 7c0-1.1.9-2 2-2h4l2 2h6c1.1 0 2 .9 2 2v2M4 7h16" />
    </svg>
  ),
  Suporte: (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
     </svg>
  ),
  Pedidos: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  ),
  Separacao: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  ),
  Conferencia: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 019 9v.375M10.125 2.25A3.375 3.375 0 0113.5 5.625v1.5c0 .621.504 1.125 1.125 1.125h1.5a3.375 3.375 0 013.375 3.375M9 15l2.25 2.25L15 12" />
    </svg>
  ),
  Expedicao: (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h8a1 1 0 001-1z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16h2a1 1 0 001-1V7a1 1 0 00-1-1h-2" />
    </svg>
  ),
  Gestao: (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
};

export const CATEGORIES: Category[] = [
  {
    id: 'recebimento',
    name: "RECEBIMENTO",
    description: "Ferramentas e relatórios para o processo de recebimento.",
    icon: icons.Recebimento,
    sas: [
      { id: 'sas-rep-5', title: "Report Recebimento", description: "Dashboard de recebimento de materiais SAS.", link: "https://lookerstudio.google.com/u/0/reporting/d2002000-b223-44a2-84b5-b7ab0189810e/page/page_12345", type: ResourceType.Dashboard },
      { id: 'sas-rep-9', title: "Base Recebimento", description: "Base de dados completa do recebimento SAS.", link: "https://docs.google.com/spreadsheets/d/1dtlhi2hiHS8aaDZtz4nxf825fmGHJQhimnx6ageKRj8/edit?gid=854758155#gid=854758155", type: ResourceType.Planilha },
    ],
    sae: [
      { id: 'sae-rep-6', title: "Report Recebimento", description: "Dashboard de recebimento de materiais SAE.", link: "https://lookerstudio.google.com/u/0/reporting/b651e96c-c9ad-4f0a-9bd3-ac03a4b25569/page/page_12345", type: ResourceType.Dashboard },
      { id: 'sae-rep-7', title: "Base Recebimento", description: "Base de dados completa do recebimento SAE.", link: "https://docs.google.com/spreadsheets/d/1zXHtvQZwJM_CxShqWzSRRi8aTGIayTN2FdL98ERh6GM/edit?gid=854758155#gid=854758155", type: ResourceType.Planilha },
    ]
  },
  {
    id: 'devolucao',
    name: "DEVOLUÇÃO",
    description: "Ferramentas para gestão de devoluções.",
    icon: icons.Devolucao,
    sas: [
      { id: 'dev-sas-dash-1', title: "Acompanhamento Devolução SAS", description: "Dashboard de acompanhamento de devoluções SAS.", link: "https://lookerstudio.google.com/reporting/46b6bb2a-8377-42a6-88e1-59017586bd25", type: ResourceType.Dashboard },
      { id: 'dev-sas-planilha-1', title: "Base Devolução SAS", description: "Planilha com a base de dados de devoluções SAS.", link: "https://docs.google.com/spreadsheets/d/1wJXUZDyPdjVNHZIx0j0ZIB-tI9MpthLLLiL_sth1pEI/edit?gid=1328020650#gid=1328020650", type: ResourceType.Planilha },
    ],
    sae: [
      { id: 'dev-sae-dash-1', title: "Acompanhamento Devolução SAE", description: "Dashboard de acompanhamento de devoluções SAE.", link: "https://lookerstudio.google.com/reporting/9b7ff014-b514-41de-acf7-0619e25c155f", type: ResourceType.Dashboard },
      { id: 'dev-sae-planilha-1', title: "Base Devolução SAE", description: "Planilha com a base de dados de devoluções SAE.", link: "https://docs.google.com/spreadsheets/d/1wJXUZDyPdjVNHZIx0j0ZIB-tI9MpthLLLiL_sth1pEI/edit?gid=1328020650#gid=1328020650", type: ResourceType.Planilha },
    ]
  },
  {
    id: 'qualidade',
    name: "QUALIDADE",
    description: "Ferramentas para controle e gestão da qualidade.",
    icon: icons.Qualidade,
    sas: [
      { id: 'sas-rep-6', title: "Reclamações", description: "Dashboard de reclamações de clientes SAS.", link: "dashboards", type: ResourceType.Dashboard },
      { id: 'sas-avarias-1', title: "Avarias SAS", description: "Relatório de avarias de materiais SAS.", link: "https://docs.google.com/spreadsheets/d/17sUbGtqY5iBElDar_K-3u3_VS0RlUPAp0PuuT7Dv0eE/edit?gid=737987169#gid=737987169", type: ResourceType.Planilha },
      { id: 'inv-1', title: "QLOG Inspeção", description: "Ferramenta para inspeção de qualidade no recebimento.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbzQv4ZYUbU8xy6bqqWf3MkHEdOtbC8ujfYsWx-GMbHHmtD4xt92ub7BCJDrsnP7nCMM/exec", type: ResourceType.Ferramenta },
      { id: 'inv-2', title: "Etiqueta SAS", description: "Gerador de etiquetas de inventário para SAS.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbzwtLpRov-bBJ8Y8sJNA_NJz_vZRtZhZS7eZoWFBKaKdjLR02l9nC9NY4CopKDNAXjV/exec", type: ResourceType.Ferramenta },
    ],
    sae: [
      { id: 'sae-rep-5', title: "Reclamações", description: "Dashboard de reclamações de clientes SAE.", link: "dashboards", type: ResourceType.Dashboard },
      { id: 'inv-1-sae', title: "QLOG Inspeção", description: "Ferramenta para inspeção de qualidade no recebimento.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbzQv4ZYUbU8xy6bqqWf3MkHEdOtbC8ujfYsWx-GMbHHmtD4xt92ub7BCJDrsnP7nCMM/exec", type: ResourceType.Ferramenta },
      { id: 'inv-3', title: "Etiqueta SAE", description: "Gerador de etiquetas de inventário para SAE.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbxIz9xoPTOVTyBSFJtQavNtu8105RAr2NObUDCWtdRuiYLm55Owc39HUBgitYCb9wfAvw/exec", type: ResourceType.Ferramenta },
    ]
  },
  {
    id: 'qg',
    name: "QG",
    description: "Ferramentas de controle do QG de operações.",
    icon: icons.QG,
    sas: [
       { id: 'sup-8', title: "Controle QG", description: "Ferramenta para controle do QG de operações.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbyMOB0V5P4hXgT5uqfsuFbEzCTpqTVsWeoYWuhgApRvoHlhRPevZee-cG3vvdOoP9pW/exec", type: ResourceType.Ferramenta },
       { id: 'sup-neon-ppm', title: "Neon P.M.M", description: "Ferramenta para gestão e controle de P.P.M.", link: "https://www.appsheet.com/start/651a74e6-7bf0-46e7-ad61-e23668cfb828?platform=desktop#appName=NeonQG-23996491&vss=H4sIAAAAAAAAA62PywrCMBBFf0VmHaWtVmi26kJEFyouNCKxmUKwbYqNL0r-3akPXIgbdTl3OGfmVnDUeJpZGe-Ar6rXNMILcKgEzC8FCuACeia3e5MKYAImMruHEzw1ZqmOsRFs-milpr0Dt2ZPk8USePWtiP_rIwZaYW51onFfW2sH2R4GWtc8Be80OAbZwcptirc6Nf3APjMMpsZY2qnn3JdWEp8VFAZeEDa9qOlHc7_N2xH3g1an0_VDL1yCc3QwMfGhRLWg7j91Lof54FzIXI2NolcTmZborrQCkrP0AQAA&view=New%20Slice%202_Detail", type: ResourceType.Ferramenta },
    ],
    sae: []
  },
  {
    id: 'inventario',
    name: "INVENTÁRIO",
    description: "Ferramentas para gestão e controle de inventário.",
    icon: icons.Inventario,
    sas: [
      { id: 'sas-rep-2', title: "ILA", description: "Índice de Acuracidade de Localização SAS.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbxK9DU1t_xklaDhgPmgZTGpbMOIjIM65xv2lZyXaw3stQKh27B8-GhipX065Wd1-Du0/exec", type: ResourceType.Ferramenta },
      { id: 'sup-5', title: "Mapeamento Reverso", description: "Ferramenta para mapeamento de logística reversa.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycby_K0m7vApx57y91YOjCwwpSej9knPEVOeG_GeKcptaUhHX9fZb0eXDg8ywWz--3VA/exec", type: ResourceType.Ferramenta },
    ],
    sae: [
      { id: 'sae-rep-4', title: "ILA", description: "Índice de Acuracidade de Localização SAE.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbxWLkSSkQttbooQ5hSWO_okAnhAAwBeSjuV_BC-MyFZwQC6s2rTIJ7FlKPwGnMSY1QL/exec", type: ResourceType.Ferramenta },
      { id: 'sup-5-sae', title: "Mapeamento Reverso", description: "Ferramenta para mapeamento de logística reversa.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycby_K0m7vApx57y91YOjCwwpSej9knPEVOeG_GeKcptaUhHX9fZb0eXDg8ywWz--3VA/exec", type: ResourceType.Ferramenta },
    ]
  },
  {
    id: 'suporte',
    name: "SUPORTE",
    description: "Ferramentas de suporte e consulta para operações diárias.",
    icon: icons.Suporte,
    sas: [
      { id: 'sup-6', title: "Incompatibilidade de SKUS", description: "Verificação de incompatibilidade de SKUs.", link: "https://sites.google.com/arcoeducacao.com.br/bosas/in%C3%ADcio", type: ResourceType.Ferramenta },
      { id: 'sas-rep-8', title: "Controle de Incompatibilidade", description: "Relatório de controle de incompatibilidades SAS.", link: "dashboards", type: ResourceType.Relatorio },
      { id: 'sas-rep-1', title: "Auditoria de Clientes Críticos", description: "Relatório de auditoria de clientes críticos SAS.", link: "dashboards", type: ResourceType.Relatorio },
    ],
    sae: [
      { id: 'sae-rep-1', title: "Auditoria de Clientes Críticos", description: "Relatório de auditoria de clientes críticos SAE.", link: "dashboards", type: ResourceType.Relatorio },
    ]
  },
  {
    id: 'pedidos',
    name: "PEDIDOS",
    description: "Ferramentas para gestão e mapeamento de pedidos.",
    icon: icons.Pedidos,
    sas: [
      { id: 'sup-3', title: "Mapeamento de Pedidos", description: "Ferramenta para mapear e rastrear pedidos.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbzWrqLzEolj-4Wf_ZsrT7qet8emUuzhNqm7J_AlGnlXqtgN81IvlHRxf9WE7c0PH29P/exec", type: ResourceType.Ferramenta },
    ],
    sae: [
       { id: 'sup-3-sae', title: "Mapeamento de Pedidos", description: "Ferramenta para mapear e rastrear pedidos.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbzWrqLzEolj-4Wf_ZsrT7qet8emUuzhNqm7J_AlGnlXqtgN81IvlHRxf9WE7c0PH29P/exec", type: ResourceType.Ferramenta },
    ]
  },
  {
    id: 'separacao',
    name: "SEPARAÇÃO",
    description: "Recursos e ferramentas para o processo de separação.",
    icon: icons.Separacao,
    sas: [],
    sae: []
  },
  {
    id: 'conferencia',
    name: "CONFERÊNCIA",
    description: "Ferramentas e checklists para conferência.",
    icon: icons.Conferencia,
    sas: [],
    sae: []
  },
  {
    id: 'expedicao',
    name: "EXPEDIÇÃO",
    description: "Relatórios e ferramentas para o processo de expedição.",
    icon: icons.Expedicao,
    sas: [
      { id: 'sas-rep-7', title: "Expedição", description: "Relatório de expedição SAS.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbzwb4rNi1x6B_AlLoq2j9PtIQM2Y4uv7MRyZ6lctXpb3qixWdxPokJcnEkalCVA7vB3/exec", type: ResourceType.Relatorio },
    ],
    sae: [
      { id: 'sae-rep-2', title: "Expedição", description: "Relatório de expedição SAE.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbzBX3HRY57sFUvoPB89bgag5ZX0F1zCW2_OpvQ0RTJTiQ6VwCVyjAeOWbKJjLvE4tWa/exec", type: ResourceType.Relatorio },
    ]
  },
  {
    id: 'gestao',
    name: "GESTÃO",
    description: "Dashboards e ferramentas para gestão estratégica.",
    icon: icons.Gestao,
    sas: [
      { id: 'ges-2', title: "Acompanhamento SAS", description: "Dashboard de acompanhamento de operações SAS.", link: "dashboards", type: ResourceType.Dashboard },
      { id: 'ges-8', title: "Descarte 2025 - SAS", description: "Ferramenta para gestão do descarte de materiais SAS.", link: "https://script.google.com/a/macros/arcoeducacao.com.br/s/AKfycbygFAsxTqY6Q_qd5jqVNUSOF40f2O6Lg0VJVmAowMH5ak-Fv4Nimxiac6UOtjlS6PiH/exec", type: ResourceType.Ferramenta },
    ],
    sae: [
      { id: 'ges-5', title: "Acompanhamento SAE", description: "Dashboard de acompanhamento de operações SAE.", link: "dashboards", type: ResourceType.Dashboard },
    ]
  }
];