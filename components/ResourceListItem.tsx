import React from 'react';
import type { ResourceItem } from '../types';
import { ResourceType } from '../types';

interface ResourceListItemProps {
  item: ResourceItem;
}

const getBadgeStyle = (type: ResourceType): { background: string; text: string; } => {
  switch(type) {
    case ResourceType.Script: return { background: 'bg-danger', text: 'text-white' };
    case ResourceType.Planilha: return { background: 'bg-accent', text: 'text-white' };
    case ResourceType.Dashboard: return { background: 'bg-secondary', text: 'text-white' };
    case ResourceType.Ferramenta: return { background: 'bg-neutral-4', text: 'text-white' };
    case ResourceType.Relatorio: return { background: 'bg-primary', text: 'text-white' };
    case ResourceType.Checklist: return { background: 'bg-neutral-2', text: 'text-dark' };
    case ResourceType.Auditoria: return { background: 'bg-medium', text: 'text-white' };
    case ResourceType.Treinamento: return { background: 'bg-medium', text: 'text-white' };
    default: return { background: 'bg-neutral-2', text: 'text-dark' };
  }
}

export const ResourceListItem: React.FC<ResourceListItemProps> = ({ item }) => {
  const badgeStyle = getBadgeStyle(item.type);

  return (
    <li className="border-b border-neutral-2/50 dark:border-dark-border/50 py-3 last:border-b-0">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h4 className="font-semibold text-dark dark:text-dark-text">{item.title}</h4>
          <p className="text-sm text-medium dark:text-dark-medium mt-1">{item.description}</p>
          <span className={`inline-block px-2 py-0.5 text-xs font-semibold rounded-full mt-2 ${badgeStyle.background} ${badgeStyle.text}`}>
            {item.type}
          </span>
        </div>
        <a 
          href={item.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex-shrink-0 inline-flex items-center text-sm font-medium text-primary dark:text-secondary hover:text-secondary dark:hover:text-white transition-colors duration-200"
          aria-label={`Acessar ${item.title}`}
        >
          <span>Acessar</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </li>
  );
};