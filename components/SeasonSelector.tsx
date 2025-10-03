
import React from 'react';
import { Season } from '../types';

interface SeasonSelectorProps {
  onSelect: (season: Season) => void;
  selectedSeason: Season | null;
  isLoading: boolean;
}

// FIX: Changed `JSX.Element` to `React.ReactNode` to fix the type error.
const seasons: { name: Season; icon: React.ReactNode, color: string }[] = [
  { 
    name: Season.Primavera, 
    icon: <span className="text-4xl">🌸</span>,
    color: 'pink'
  },
  { 
    name: Season.Verao, 
    icon: <span className="text-4xl">☀️</span>,
    color: 'yellow'
  },
  { 
    name: Season.Outono, 
    icon: <span className="text-4xl">🍂</span>,
    color: 'orange'
  },
  { 
    name: Season.Inverno, 
    icon: <span className="text-4xl">❄️</span>,
    color: 'blue'
  },
];

const colorVariants = {
    pink: {
        bg: 'bg-pink-100',
        hoverBg: 'hover:bg-pink-200',
        ring: 'ring-pink-500',
        text: 'text-pink-800'
    },
    yellow: {
        bg: 'bg-yellow-100',
        hoverBg: 'hover:bg-yellow-200',
        ring: 'ring-yellow-500',
        text: 'text-yellow-800'
    },
    orange: {
        bg: 'bg-orange-100',
        hoverBg: 'hover:bg-orange-200',
        ring: 'ring-orange-500',
        text: 'text-orange-800'
    },
    blue: {
        bg: 'bg-sky-100',
        hoverBg: 'hover:bg-sky-200',
        ring: 'ring-sky-500',
        text: 'text-sky-800'
    },
};


const SeasonSelector: React.FC<SeasonSelectorProps> = ({ onSelect, selectedSeason, isLoading }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {seasons.map((season) => {
        const isSelected = selectedSeason === season.name;
        const colors = colorVariants[season.color as keyof typeof colorVariants];
        return (
            <button
            key={season.name}
            onClick={() => onSelect(season.name)}
            disabled={isLoading}
            className={`
                p-6 rounded-xl shadow-lg flex flex-col items-center justify-center 
                gap-3 cursor-pointer transition-all duration-300 transform 
                focus:outline-none
                ${colors.bg} ${colors.hoverBg} ${colors.text}
                ${isSelected ? `ring-4 ${colors.ring} scale-105` : 'hover:scale-105'}
                ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
            `}
            >
            {season.icon}
            <span className="text-xl font-semibold tracking-wide">{season.name}</span>
            </button>
        );
      })}
    </div>
  );
};

export default SeasonSelector;