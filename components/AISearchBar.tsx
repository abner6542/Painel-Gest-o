import React, { useState } from 'react';
import type { SearchCorpusItem } from '../types';

interface SearchBarProps {
  onSearch: (results: string[]) => void;
  onClear: () => void;
  searchCorpus: SearchCorpusItem[];
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onClear, searchCorpus }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (!query.trim()) {
      onClear();
      return;
    }

    const lowerCaseQuery = query.toLowerCase();
    const results = searchCorpus.filter(item =>
      item.title.toLowerCase().includes(lowerCaseQuery) ||
      item.description.toLowerCase().includes(lowerCaseQuery) ||
      item.category.toLowerCase().includes(lowerCaseQuery) ||
      item.type.toLowerCase().includes(lowerCaseQuery)
    ).map(item => item.id);

    onSearch(results);
  };

  const handleClear = () => {
    setQuery('');
    onClear();
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };


  return (
    <div className="relative w-full max-w-xl mx-auto">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Pesquise por ferramentas, relatórios..."
        className="w-full px-4 py-2 pr-24 border border-neutral-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary text-dark bg-white dark:bg-dark-surface dark:border-dark-border dark:text-dark-text dark:placeholder-dark-medium transition-colors duration-300"
      />
      <div className="absolute inset-y-0 right-0 flex items-center">
        {query && (
          <button
            onClick={handleClear}
            className="p-2 text-medium hover:text-dark dark:text-dark-medium dark:hover:text-dark-text transition-colors duration-200"
            aria-label="Clear search"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </button>
        )}
        <button
          onClick={handleSearch}
          className="bg-primary hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-r-lg h-full"
        >
          Buscar
        </button>
      </div>
    </div>
  );
};