import React from 'react';

const LeafIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12.378 1.602a.75.75 0 00-.756 0L3.322 6.098a.75.75 0 00-.297.962l1.259 3.023a.75.75 0 00.962.297l4.38-1.826a.75.75 0 01.695 0l4.38 1.826a.75.75 0 00.962-.297l1.259-3.023a.75.75 0 00-.297-.962L12.378 1.602zM12 7.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
        <path fillRule="evenodd" d="M12 22.5c-4.142 0-7.5-3.358-7.5-7.5 0-2.653 1.365-5.013 3.44-6.394a.75.75 0 01.92 1.296A6 6 0 006 15c0 3.314 2.686 6 6 6s6-2.686 6-6a6 6 0 00-2.86-5.1a.75.75 0 01.92-1.296C18.135 9.987 19.5 12.347 19.5 15c0 4.142-3.358 7.5-7.5 7.5z" clipRule="evenodd" />
    </svg>
);

interface HeaderProps {
    currentUser: string | null;
    onLogout: () => void;
    onNavigateToGarden: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentUser, onLogout, onNavigateToGarden }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center justify-center gap-3">
                <LeafIcon className="w-10 h-10 text-green-600" />
                <div className="text-center sm:text-left">
                    <h1 className="text-3xl sm:text-4xl font-bold text-green-800 tracking-tight">
                        Guia de Plantio Sazonal
                    </h1>
                    <p className="hidden md:block mt-1 text-lg text-gray-600">
                        Descubra as melhores culturas para cada estação no Brasil.
                    </p>
                </div>
            </div>
            {currentUser && (
                <div className="flex items-center gap-2 sm:gap-4">
                    <span className="text-gray-700 text-sm sm:text-base hidden sm:inline">
                        Bem-vindo(a), <span className="font-bold text-green-700">{currentUser}</span>!
                    </span>
                    <button
                        onClick={onNavigateToGarden}
                        className="bg-green-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition-colors text-sm sm:text-base"
                    >
                        Meu Jardim
                    </button>
                    <button 
                        onClick={onLogout} 
                        className="bg-red-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75 transition-colors text-sm sm:text-base"
                    >
                        Sair
                    </button>
                </div>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;