import React from 'react';

const ChatIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M4.913 2.658c2.141-1.252 4.704-1.583 7.087-.973a.75.75 0 0 1 .533.918l-.782 2.735a.75.75 0 0 1-.918.533c-1.597-.409-3.21.03-4.483 1.218a.75.75 0 1 1-1.1-1.018c1.517-1.682 3.69-2.292 5.814-1.815l.395 1.385-1.833.524a.75.75 0 0 1-.534-.918l.782-2.735a.75.75 0 0 1 .918-.533c2.02.52 3.82.206 5.33-.88a.75.75 0 1 1 .918 1.132c-1.25 1.01-2.924 1.25-4.66.862l-.394-1.385 1.833-.524a.75.75 0 0 1 .533.918l-.782 2.735a.75.75 0 0 1-.918.533c-1.884-.482-3.82.02-5.33.88a.75.75 0 1 1-.918-1.132c1.23-1.026 2.812-1.3 4.483-1.218l-1.1 1.018a.75.75 0 1 1-1.04-1.082l2.75-2.523a.75.75 0 0 1 .998.058l.75.825a.75.75 0 0 1-.058.998l-2.75 2.523a.75.75 0 1 1-1.04-1.082l1.1-1.018-1.597.409a.75.75 0 0 1-.918-.533l.782-2.735a.75.75 0 0 1 .533-.918c2.383-.61 5.044-.28 7.087.973a.75.75 0 0 1 .533.918l-1.78 6.225a.75.75 0 0 1-.918.533l-5.65-1.444a.75.75 0 0 1-.533-.918l1.78-6.225a.75.75 0 0 1 .918-.533l5.65 1.444a.75.75 0 0 1 .533.918L12.48 21.342a.75.75 0 0 1-.918.533l-5.65-1.444a.75.75 0 0 1-.533-.918l1.78-6.225H4.913a.75.75 0 0 1 0-1.5h2.245l-1.78 6.225a.75.75 0 0 1-.918.533l-5.65-1.444a.75.75 0 0 1-.533-.918L4.913 2.658Z" />
    </svg>
);


interface ChatbotFABProps {
    onOpen: () => void;
}

const ChatbotFAB: React.FC<ChatbotFABProps> = ({ onOpen }) => {
    return (
        <button
            onClick={onOpen}
            className="fixed bottom-6 right-6 bg-green-600 text-white rounded-full p-4 shadow-xl hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-400 transform transition-transform duration-200 hover:scale-110"
            aria-label="Abrir chat de ajuda"
        >
            <ChatIcon className="w-8 h-8" />
        </button>
    );
};

export default ChatbotFAB;
