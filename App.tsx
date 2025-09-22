import React, { useState, useMemo, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ContentDisplay } from './components/ContentDisplay';
import { Footer } from './components/Footer';
import { CATEGORIES } from './constants';
import type { Category, ResourceItem, SearchCorpusItem } from './types';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(CATEGORIES[0]);
  const [searchResults, setSearchResults] = useState<ResourceItem[] | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const allResources = useMemo(() => CATEGORIES.flatMap(cat => [...cat.sae, ...cat.sas]), []);
  const resourceMap = useMemo(() => new Map(allResources.map(item => [item.id, item])), [allResources]);

  const searchCorpus: SearchCorpusItem[] = useMemo(() => {
    return CATEGORIES.flatMap(category => 
      [...category.sae, ...category.sas].map(item => ({
        id: item.id,
        title: item.title,
        description: item.description,
        type: item.type,
        category: category.name,
      }))
    );
  }, []);

  const handleSearch = (resultIds: string[]) => {
    const results = resultIds.map(id => resourceMap.get(id)).filter(Boolean) as ResourceItem[];
    setSearchResults(results);
    setIsSearching(true);
  };

  const handleClearSearch = () => {
    setSearchResults(null);
    setIsSearching(false);
  };

  const handleSelectCategory = (category: Category) => {
    setSelectedCategory(category);
    handleClearSearch();
  };

  return (
    <div className="flex flex-col h-screen bg-light dark:bg-dark-bg font-sans transition-colors duration-300">
      <Header 
        onSearch={handleSearch}
        onClearSearch={handleClearSearch}
        searchCorpus={searchCorpus}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-light dark:bg-dark-bg transition-colors duration-300">
          <div className="container mx-auto px-6 py-8">
            <ContentDisplay 
              category={selectedCategory} 
              searchResults={searchResults}
              isSearching={isSearching}
            />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;