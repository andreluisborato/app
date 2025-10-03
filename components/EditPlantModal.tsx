import React, { useState, useEffect } from 'react';
import { ScheduledPlant } from '../types';

interface EditPlantModalProps {
    isOpen: boolean;
    plant: ScheduledPlant;
    onUpdate: (updatedPlant: ScheduledPlant) => void;
    onClose: () => void;
}

const EditPlantModal: React.FC<EditPlantModalProps> = ({ isOpen, plant, onUpdate, onClose }) => {
    const [plantingDate, setPlantingDate] = useState(plant.plantingDate);
    const [harvestDate, setHarvestDate] = useState(plant.harvestDate);

    useEffect(() => {
        setPlantingDate(plant.plantingDate);
        setHarvestDate(plant.harvestDate);
    }, [plant]);

    if (!isOpen) return null;

    const handleSave = () => {
        onUpdate({
            ...plant,
            plantingDate,
            harvestDate,
        });
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md relative"
                onClick={(e) => e.stopPropagation()} // Impede que o clique dentro do modal o feche
            >
                 <button 
                    onClick={onClose} 
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                    aria-label="Fechar modal"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <h2 className="text-2xl font-bold text-green-800 mb-4">Editar {plant.plantName}</h2>
                
                <div className="space-y-4">
                    <div>
                        <label htmlFor="planting-date-edit" className="block text-sm font-medium text-gray-700 mb-1">
                            Data de Plantio
                        </label>
                        <input
                            id="planting-date-edit"
                            type="date"
                            value={plantingDate}
                            onChange={(e) => setPlantingDate(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="harvest-date-edit" className="block text-sm font-medium text-gray-700 mb-1">
                            Data da Colheita
                        </label>
                        <input
                            id="harvest-date-edit"
                            type="date"
                            value={harvestDate}
                            onChange={(e) => setHarvestDate(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                    <button 
                        onClick={onClose}
                        className="bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                        Cancelar
                    </button>
                    <button 
                        onClick={handleSave}
                        className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                    >
                        Salvar Alterações
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditPlantModal;
