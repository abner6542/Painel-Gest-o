import React from 'react';
import type { ResourceItem } from '../types';
import { ResourceType } from '../types';

interface ResourceCardProps {
  item: ResourceItem;
}

// Using the new palette for badges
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

export const ResourceCard: React.FC<ResourceCardProps> = ({ item }) => {
  const badgeStyle = getBadgeStyle(item.type);

  return (
    <div className="relative bg-white dark:bg-dark-surface rounded-lg shadow-md hover:shadow-xl transition-all duration-300 ease-in-out flex flex-col h-full">
      {item.version && (
        <span className="absolute top-2 right-2 bg-primary text-white text-xs font-semibold px-2 py-1 rounded-full z-10">
          {item.version}
        </span>
      )}
      {item.highlight && (
        <div className="absolute top-0 right-0 -mt-2 -mr-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
            </span>
        </div>
      )}
      <div className="p-6 flex-grow">
        <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-3 ${badgeStyle.background} ${badgeStyle.text}`}>
          {item.type}
        </span>
        <h3 className="text-lg font-semibold text-neutral-4 dark:text-dark-text mb-2 transition-colors duration-300">{item.title}</h3>
        <p className="text-medium dark:text-dark-medium text-sm transition-colors duration-300">{item.description}</p>
      </div>
      <div className="p-6 pt-0 mt-auto">
        <a 
          href={item.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-flex items-center text-sm font-medium text-primary dark:text-secondary hover:text-secondary dark:hover:text-white transition-colors duration-200"
        >
          Acessar Recurso
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </div>
  );
};