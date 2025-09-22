import React from 'react';
import type { Category, ResourceItem } from '../types';
import { ResourceCard } from './ResourceCard';
import { ResourceListItem } from './ResourceListItem';

interface ContentDisplayProps {
  category: Category;
  searchResults: ResourceItem[] | null;
  isSearching: boolean;
}

interface ResourceSectionProps {
  title: React.ReactNode;
  items: ResourceItem[];
  logoHeightClass?: string;
}

const ResourceSection: React.FC<ResourceSectionProps> = ({ title, items, logoHeightClass = 'h-12' }) => (
  <div className="bg-white dark:bg-dark-surface p-6 rounded-lg shadow-md">
    <div className={`flex items-center ${logoHeightClass} mb-4 border-b border-neutral-2 dark:border-dark-border pb-2`}>
      {title}
    </div>
    {items.length > 0 ? (
      <ul className="space-y-2">
        {items.map(item => (
          <ResourceListItem key={item.id} item={item} />
        ))}
      </ul>
    ) : (
      <p className="text-medium dark:text-dark-medium text-center py-4">Nenhum recurso disponível nesta seção.</p>
    )}
  </div>
);


export const ContentDisplay: React.FC<ContentDisplayProps> = ({ category, searchResults, isSearching }) => {
  const hasSearchResults = isSearching && searchResults !== null;

  if (hasSearchResults) {
    return (
      <div>
        <h2 className="text-3xl font-bold text-neutral-4 dark:text-dark-text mb-2 transition-colors duration-300">Resultados da Busca</h2>
        {searchResults.length > 0 ? (
          <>
            <p className="text-medium dark:text-dark-medium mb-8 transition-colors duration-300">{searchResults.length} recurso(s) encontrado(s).</p>
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {searchResults.map(item => (
                <ResourceCard key={item.id} item={item} />
              ))}
            </div>
          </>
        ) : (
          <p className="text-medium dark:text-dark-medium text-center py-10 transition-colors duration-300">Nenhum resultado encontrado. Tente uma busca diferente.</p>
        )}
      </div>
    );
  }
  
  const sasLogo = <img src="https://i.imgur.com/VNOcPph.png" alt="SAS Logo" className="h-full object-contain" />;
  const saeLogo = <img src="https://i.imgur.com/mBRkvYx.png" alt="SAE Logo" className="h-full object-contain" />;

  return (
    <div>
      <h2 className="text-3xl font-bold text-neutral-4 dark:text-dark-text mb-2 transition-colors duration-300">{category.name}</h2>
      <p className="text-medium dark:text-dark-medium mb-8 transition-colors duration-300">{category.description}</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ResourceSection title={sasLogo} items={category.sas} logoHeightClass="h-16" />
        <ResourceSection title={saeLogo} items={category.sae} />
      </div>
    </div>
  );
};