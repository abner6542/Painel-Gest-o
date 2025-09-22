import React from 'react';
import { SearchBar } from './AISearchBar';
import type { SearchCorpusItem } from '../types';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full text-medium hover:text-dark dark:text-dark-medium dark:hover:text-dark-text hover:bg-neutral-2/50 dark:hover:bg-dark-border/50 transition-colors duration-200"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )}
    </button>
  );
};


interface HeaderProps {
  onSearch: (results: string[]) => void;
  onClearSearch: () => void;
  searchCorpus: SearchCorpusItem[];
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch, onClearSearch, searchCorpus, theme, toggleTheme }) => {
  return (
    <header className="bg-white dark:bg-dark-surface shadow-md z-10 transition-colors duration-300">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center flex-shrink-0 w-40">
           <img src="https://i.imgur.com/eSWdKG2.png" alt="Royal Enfield Logo" className="h-12" />
        </div>

        <div className="flex-1 w-full min-w-0">
           <div className="w-full max-w-lg mx-auto">
              <SearchBar 
                onSearch={onSearch}
                onClear={onClearSearch}
                searchCorpus={searchCorpus}
              />
           </div>
        </div>

        <div className="flex items-center flex-shrink-0 w-40 justify-end gap-4">
           <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
           <img src="https://i.imgur.com/r0Kg9ov.png" alt="Kuehne+Nagel Logo" className="h-10" />
        </div>
      </div>
    </header>
  );
};