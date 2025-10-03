import React, { useState } from 'react';

interface AuthProps {
    onLogin: (username: string, pass: string) => Promise<void>;
    onRegister: (username: string, pass: string) => Promise<void>;
    authError: string | null;
    setAuthError: (error: string | null) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin, onRegister, authError, setAuthError }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleAction = async (action: 'login' | 'register') => {
        setAuthError(null);
        if (!username.trim() || !password.trim()) {
            setAuthError('Nome de usuário e senha são obrigatórios.');
            return;
        }
        setIsLoading(true);
        try {
            if (action === 'login') {
                await onLogin(username, password);
            } else {
                await onRegister(username, password);
            }
        } catch (e: any) {
            setAuthError(e.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-200 animate-fade-in">
            <h2 className="text-3xl font-bold text-center text-green-800 mb-2">Bem-vindo!</h2>
            <p className="text-center text-gray-600 mb-8">Acesse sua conta ou crie uma nova para começar.</p>
            
            <div className="space-y-6">
                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Nome de Usuário</label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="ex: joao_silva"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        disabled={isLoading}
                        aria-label="Nome de Usuário"
                    />
                </div>
                <div>
                    <label htmlFor="password"className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        disabled={isLoading}
                        aria-label="Senha"
                    />
                </div>
            </div>

            {authError && (
                <div className="mt-6 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
                    <p>{authError}</p>
                </div>
            )}

            <div className="mt-8 space-y-4">
                 <button
                    onClick={() => handleAction('login')}
                    disabled={isLoading}
                    className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-400 transition-colors disabled:bg-gray-400"
                >
                    {isLoading ? 'Entrando...' : 'Entrar'}
                </button>
                 <button
                    onClick={() => handleAction('register')}
                    disabled={isLoading}
                    className="w-full bg-lime-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-lime-700 focus:outline-none focus:ring-4 focus:ring-lime-400 transition-colors disabled:bg-gray-400"
                >
                    {isLoading ? 'Criando...' : 'Criar Conta'}
                </button>
            </div>
        </div>
    );
};

export default Auth;
