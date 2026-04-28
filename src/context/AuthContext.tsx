import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../api/authService';

interface AuthContextType {
    user: any;
    login: (userData: any) => void;
    logout: () => Promise<void>;
    isLogged: boolean;
    loading: boolean;
    verificarSesion?: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const verificarSesion = async () => {
        try {
            const data = await authService.getUserInfo();
            setUser(data); 
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        verificarSesion();
    }, []);

    const login = (userData: any) => {
        setUser(userData); 
    };

    const logout = async () => {
        try {
            await authService.logout();
            setUser(null);
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLogged: !!user, loading, verificarSesion }}>
            {!loading ? children : (
                <div className="loading-screen" style={{ textAlign: 'center', padding: '100px' }}>
                    <h2>Preparando la pista... 💃🕺</h2>
                </div>
            )}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};