import React from 'react';
import { Season, MONTHS_BY_SEASON } from '../types';

interface MonthSelectorProps {
  season: Season;
  onSelectMonth: (month: string) => void;
  onBack: () => void;
  isLoading: boolean;
}

const MonthSelector: React.FC<MonthSelectorProps> = ({ season, onSelectMonth, onBack, isLoading }) => {
  const months = MONTHS_BY_SEASON[season];

  return (
    <div className="animate-fade-in text-center">
      <h2 className="text-3xl font-bold text-green-800 mb-2">
        Meses da <span className="text-green-600">{season}</span>
      </h2>
      <p className="text-gray-600 mb-8">Selecione um mês para ver as recomendações.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        {months.map((month) => (
          <button
            key={month}
            onClick={() => onSelectMonth(month)}
            disabled={isLoading}
            className="p-6 rounded-xl shadow-lg bg-green-100 hover:bg-green-200 text-green-800
                       cursor-pointer transition-all duration-300 transform hover:scale-105
                       focus:outline-none focus:ring-4 focus:ring-green-500
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-2xl font-semibold tracking-wide">{month}</span>
          </button>
        ))}
      </div>
      
      <div className="mt-8">
        <button
          onClick={onBack}
          disabled={isLoading}
          className="text-green-700 hover:text-green-900 font-semibold transition-colors disabled:opacity-50"
        >
          &larr; Voltar para as estações
        </button>
      </div>
    </div>
  );
};

export default MonthSelector;
