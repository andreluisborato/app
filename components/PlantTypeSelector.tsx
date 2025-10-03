import React from 'react';
import { PlantType, PLANT_TYPES } from '../types';

interface PlantTypeSelectorProps {
  onSelectPlantType: (plantType: PlantType) => void;
  onBack: () => void;
  isLoading: boolean;
}

const PlantTypeSelector: React.FC<PlantTypeSelectorProps> = ({ onSelectPlantType, onBack, isLoading }) => {
  return (
    <div className="animate-fade-in text-center">
      <h2 className="text-3xl font-bold text-green-800 mb-2">
        Qual tipo de planta você deseja?
      </h2>
      <p className="text-gray-600 mb-8">Selecione um tipo para ver as recomendações.</p>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
        {PLANT_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => onSelectPlantType(type)}
            disabled={isLoading}
            className="p-6 rounded-xl shadow-lg bg-lime-100 hover:bg-lime-200 text-lime-800
                       cursor-pointer transition-all duration-300 transform hover:scale-105
                       focus:outline-none focus:ring-4 focus:ring-lime-500
                       disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center justify-center gap-2"
          >
            <span className="text-2xl font-semibold tracking-wide">{type}</span>
          </button>
        ))}
      </div>
      
      <div className="mt-8">
        <button
          onClick={onBack}
          disabled={isLoading}
          className="text-green-700 hover:text-green-900 font-semibold transition-colors disabled:opacity-50"
        >
          &larr; Voltar para os meses
        </button>
      </div>
    </div>
  );
};

export default PlantTypeSelector;