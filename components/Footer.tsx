import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-dark-surface shadow-inner mt-auto z-10 transition-colors duration-300">
      <div className="container mx-auto px-6 py-3 flex items-center justify-center text-dark dark:text-dark-text">
        <div className="text-center text-sm text-medium dark:text-dark-medium transition-colors duration-300">
          <p>Desenvolvido por Abner Soares</p>
          <p>Contato: abner.soares@kuehne-nagel.com</p>
        </div>
      </div>
    </footer>
  );
};