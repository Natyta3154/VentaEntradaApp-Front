import { useState, useEffect } from 'react';
import { getDjs, Dj } from '../services/djService';

export const useDjs = () => {
    const [djs, setDjs] = useState<Dj[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const cargarDjs = async () => {
        try {
            setLoading(true);
            const data = await getDjs();
            setDjs(data);
        } catch (err: any) {
            setError("No se pudieron cargar los perfiles de los DJs.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarDjs();
    }, []);

    return { djs, loading, error, refrescar: cargarDjs };
};
