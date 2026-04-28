import { useState } from 'react';
import { authService } from '../api/authService';

export const useRegistro = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const registrarUsuario = async (datos) => {
        setLoading(true);
        setError(null);
        try {
            const data = await authService.registro(datos);
            return { success: true, data };
        } catch (err) {
            // El error ya viene formateado desde authService
            setError(err);
            return { success: false, error: err };
        } finally {
            setLoading(false);
        }
    };

    return { registrarUsuario, loading, error };
};
