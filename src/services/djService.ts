import api from '../api/api';

export interface Dj {
    id: number;
    nombre: string;
    biografia: string;
    estilo_musical: string;
    foto?: string;
}

/**
 * Obtiene la lista completa de DJs desde el backend.
 */
export const getDjs = async (): Promise<Dj[]> => {
    try {
        const response = await api.get<Dj[]>('api/djs/');
        return response.data;
    } catch (error: any) {
        console.error("Error en el servicio de DJs:", error.response || error.message);
        throw error;
    }
};

/**
 * Obtiene un solo DJ por su ID (si es necesario)
 */
export const getDjById = async (id: number | string): Promise<Dj> => {
    try {
        const response = await api.get<Dj>(`api/djs/${id}/`);
        return response.data;
    } catch (error: any) {
        console.error(`Error al obtener el DJ ${id}:`, error);
        throw error;
    }
};
