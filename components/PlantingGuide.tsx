import React from 'react';
import { Season, PlantSuggestion, PlantType } from '../types';

interface PlantingGuideProps {
  season: Season;
  month: string;
  plantType: PlantType;
  data: PlantSuggestion[];
  onSchedulePlant: (plant: PlantSuggestion) => void;
}

const getTypeColor = (type: PlantType): string => {
    switch(type) {
        case 'Fruta':
            return 'bg-red-200 text-red-800';
        case 'Verdura':
            return 'bg-green-200 text-green-800';
        case 'Legume':
            return 'bg-yellow-200 text-yellow-800'
        case 'Erva':
            return 'bg-teal-200 text-teal-800';
        default:
            return 'bg-gray-200 text-gray-800';
    }
}

interface PlantCardProps {
    plant: PlantSuggestion;
    onSchedule: (plant: PlantSuggestion) => void;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant, onSchedule }) => (
    <div className="bg-white/70 backdrop-blur-sm p-5 rounded-lg border border-green-200 shadow-sm transition-shadow hover:shadow-lg flex flex-col justify-between">
        <div>
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-green-900">{plant.nome}</h3>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTypeColor(plant.tipo)}`}>
                    {plant.tipo}
                </span>
            </div>
            <p className="text-gray-600 mt-3">{plant.descricao}</p>
        </div>
        <button
            onClick={() => onSchedule(plant)}
            className="mt-4 w-full bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition-colors"
        >
            Plantar
        </button>
    </div>
);

const PlantingGuide: React.FC<PlantingGuideProps> = ({ season, month, plantType, data, onSchedulePlant }) => {
  const pluralPlantType = `${plantType}s`;

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-8">
        Sugestões de <span className="text-green-600 capitalize">{pluralPlantType}</span> para <span className="text-green-600">{month}</span> ({season})
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((plant, index) => (
          <PlantCard key={index} plant={plant} onSchedule={onSchedulePlant} />
        ))}
      </div>
    </div>
  );
};

export default PlantingGuide;