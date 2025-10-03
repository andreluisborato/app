import React, { useState } from 'react';
import { PlantSuggestion, ScheduledPlant } from '../types';
import { getHarvestDate } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';

interface PlantSchedulerProps {
    plant: PlantSuggestion;
    currentUser: string;
    onBack: () => void;
    onScheduleComplete: () => void;
}

const PlantScheduler: React.FC<PlantSchedulerProps> = ({ plant, currentUser, onBack, onScheduleComplete }) => {
    const [plantingDate, setPlantingDate] = useState(new Date().toISOString().split('T')[0]);
    const [harvestDate, setHarvestDate] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleCalculateHarvest = async () => {
        setIsLoading(true);
        setError(null);
        setHarvestDate(null);
        try {
            const hDate = await getHarvestDate(plant.nome, plantingDate);
            setHarvestDate(hDate);
        } catch (e: any) {
            setError(e.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleConfirmPlanting = () => {
        if (!harvestDate) return;
        const newPlanting: ScheduledPlant = {
            id: new Date().toISOString(),
            plantName: plant.nome,
            plantType: plant.tipo,
            plantingDate,
            harvestDate
        };

        const gardenKey = `myGarden_${currentUser}`;
        const myGardenJSON = localStorage.getItem(gardenKey);
        const myGarden: ScheduledPlant[] = myGardenJSON ? JSON.parse(myGardenJSON) : [];
        myGarden.push(newPlanting);
        localStorage.setItem(gardenKey, JSON.stringify(myGarden));
        onScheduleComplete();
    };
    
    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const [year, month, day] = dateString.split('-');
        return `${day}/${month}/${year}`;
    }

    return (
        <div className="animate-fade-in text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-green-800 mb-2">
                Agendar Plantio: <span className="text-green-600">{plant.nome}</span>
            </h2>
            <p className="text-gray-600 mb-8">Confirme a data de plantio para estimar a colheita.</p>

            <div className="bg-white p-8 rounded-lg shadow-md border">
                <div className="mb-6">
                    <label htmlFor="planting-date" className="block text-lg font-medium text-gray-700 mb-2">
                        Data de Plantio
                    </label>
                    <input
                        id="planting-date"
                        type="date"
                        value={plantingDate}
                        onChange={(e) => setPlantingDate(e.target.value)}
                        className="w-full max-w-xs mx-auto px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-center text-lg"
                    />
                </div>

                {!harvestDate && !isLoading && !error && (
                    <button
                        onClick={handleCalculateHarvest}
                        disabled={isLoading}
                        className="w-full max-w-xs bg-lime-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-lime-700 focus:outline-none focus:ring-4 focus:ring-lime-400 transition-colors"
                    >
                        Estimar Colheita
                    </button>
                )}
                
                {isLoading && <LoadingSpinner />}

                {error && (
                     <div className="text-center p-4 my-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                        <p className="font-bold">Oops! Algo deu errado.</p>
                        <p>{error}</p>
                        <button onClick={handleCalculateHarvest} className="mt-2 text-sm font-semibold text-red-800 underline">Tentar Novamente</button>
                     </div>
                )}

                {harvestDate && (
                    <div className="animate-fade-in mt-6 text-center bg-green-50 p-6 rounded-lg">
                        <p className="text-lg text-gray-700">
                            Plantando em <span className="font-bold text-green-800">{formatDate(plantingDate)}</span>, a data estimada para a colheita é:
                        </p>
                        <p className="text-3xl font-bold text-green-600 my-2">{formatDate(harvestDate)}</p>
                        <button
                            onClick={handleConfirmPlanting}
                            className="mt-4 w-full max-w-xs bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-400 transition-colors"
                        >
                            Confirmar Plantio
                        </button>
                    </div>
                )}
            </div>
            
            <div className="mt-8">
                <button
                    onClick={onBack}
                    className="text-green-700 hover:text-green-900 font-semibold transition-colors disabled:opacity-50"
                >
                    &larr; Voltar
                </button>
            </div>
        </div>
    );
};

export default PlantScheduler;