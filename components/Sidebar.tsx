
import React from 'react';
import type { Category } from '../types';

interface SidebarProps {
  categories: Category[];
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="hidden md:flex flex-col w-64 bg-primary text-white">
      <nav className="flex-1 px-2 py-6 space-y-2 overflow-y-auto sidebar-nav">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category)}
            className={`flex items-center px-4 py-2 w-full text-left rounded-lg transition-colors duration-200 ease-in-out ${
              selectedCategory.id === category.id
                ? 'bg-secondary text-white font-semibold border border-white/50'
                : 'text-gray-200 hover:bg-secondary/75 hover:text-white'
            }`}
          >
            {category.icon}
            <span className="ml-3">{category.name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};