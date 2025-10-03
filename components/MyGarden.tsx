import React, { useState, useEffect } from 'react';
import { ScheduledPlant } from '../types';
import EditPlantModal from './EditPlantModal';
import ConfirmationModal from './ConfirmationModal';

interface MyGardenProps {
    currentUser: string;
    onBack: () => void;
}

const EditIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M5.433 13.917l1.262-3.155A4 4 0 017.58 9.42l6.92-6.918a2.121 2.121 0 013 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 01-.65-.65z" />
        <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0010 3H4.75A2.75 2.75 0 002 5.75v9.5A2.75 2.75 0 004.75 18h9.5A2.75 2.75 0 0017 15.25V10a.75.75 0 00-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5z" />
    </svg>
);

const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.58.22-2.365.468a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clipRule="evenodd" />
    </svg>
);


const MyGarden: React.FC<MyGardenProps> = ({ currentUser, onBack }) => {
    const [myPlants, setMyPlants] = useState<ScheduledPlant[]>([]);
    const [editingPlant, setEditingPlant] = useState<ScheduledPlant | null>(null);
    const [deletingPlant, setDeletingPlant] = useState<ScheduledPlant | null>(null);

    const gardenKey = `myGarden_${currentUser}`;

    useEffect(() => {
        const myGardenJSON = localStorage.getItem(gardenKey);
        const garden: ScheduledPlant[] = myGardenJSON ? JSON.parse(myGardenJSON) : [];
        garden.sort((a, b) => new Date(a.plantingDate).getTime() - new Date(b.plantingDate).getTime());
        setMyPlants(garden);
    }, [currentUser, gardenKey]);

    const handleUpdatePlant = (updatedPlant: ScheduledPlant) => {
        const updatedPlants = myPlants.map(p => p.id === updatedPlant.id ? updatedPlant : p);
        updatedPlants.sort((a, b) => new Date(a.plantingDate).getTime() - new Date(b.plantingDate).getTime());
        localStorage.setItem(gardenKey, JSON.stringify(updatedPlants));
        setMyPlants(updatedPlants);
        setEditingPlant(null);
    };

    const handleDeletePlant = (plantId: string) => {
        const updatedPlants = myPlants.filter(p => p.id !== plantId);
        localStorage.setItem(gardenKey, JSON.stringify(updatedPlants));
        setMyPlants(updatedPlants);
        setDeletingPlant(null);
    };
    
    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const [year, month, day] = dateString.split('-');
        return `${day}/${month}/${year}`;
    }

    return (
        <div className="animate-fade-in max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-green-800 mb-8">
                Meu Jardim
            </h2>

            {myPlants.length === 0 ? (
                <div className="text-center bg-white p-8 rounded-lg shadow-md border">
                    <p className="text-gray-600 text-lg">Você ainda não agendou nenhum plantio.</p>
                    <p className="mt-2 text-gray-500">Volte para as sugestões e comece a plantar!</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {myPlants.map(plant => (
                        <div key={plant.id} className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-green-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="flex-grow">
                                <h3 className="text-xl font-bold text-green-900">{plant.plantName}</h3>
                                <p className="text-gray-500">{plant.plantType}</p>
                            </div>
                            <div className="flex flex-row sm:flex-col text-left sm:text-right w-full sm:w-auto">
                                <p className="text-sm text-gray-600 mr-2 sm:mr-0">Plantado em:</p>
                                <p className="font-semibold text-green-800">{formatDate(plant.plantingDate)}</p>
                            </div>
                             <div className="flex flex-row sm:flex-col text-left sm:text-right w-full sm:w-auto">
                                <p className="text-sm text-gray-600 mr-2 sm:mr-0">Colheita estimada:</p>
                                <p className="font-semibold text-lime-700">{formatDate(plant.harvestDate)}</p>
                            </div>
                             <div className="flex items-center gap-2 self-end sm:self-center">
                                <button onClick={() => setEditingPlant(plant)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-full transition-colors" aria-label={`Editar ${plant.plantName}`}>
                                    <EditIcon className="w-5 h-5" />
                                </button>
                                <button onClick={() => setDeletingPlant(plant)} className="p-2 text-red-600 hover:bg-red-100 rounded-full transition-colors" aria-label={`Excluir ${plant.plantName}`}>
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-8 text-center">
                <button
                    onClick={onBack}
                    className="text-green-700 hover:text-green-900 font-semibold transition-colors"
                >
                    &larr; Voltar para o início
                </button>
            </div>

            {editingPlant && (
                <EditPlantModal
                    isOpen={!!editingPlant}
                    plant={editingPlant}
                    onUpdate={handleUpdatePlant}
                    onClose={() => setEditingPlant(null)}
                />
            )}
            {deletingPlant && (
                <ConfirmationModal 
                    isOpen={!!deletingPlant}
                    title="Confirmar Exclusão"
                    message={`Tem certeza de que deseja remover "${deletingPlant.plantName}" do seu jardim? Esta ação não pode ser desfeita.`}
                    onConfirm={() => handleDeletePlant(deletingPlant.id)}
                    onCancel={() => setDeletingPlant(null)}
                    confirmText="Excluir"
                />
            )}
        </div>
    );
};

export default MyGarden;
