import api from '../api/api';

export interface GaleriaMedia {
    id: number;
    titulo: string;
    archivo_url: string;
    thumbnail_url: string;
    categoria: 'evento' | 'promo' | 'dj';
    es_video: boolean;
    fecha_subida: string;
}

/**
 * Obtiene la lista completa de la galería de medios.
 */
export const getGaleria = async (limit?: number): Promise<GaleriaMedia[]> => {
    try {
        const url = limit ? `api/galeria/?limit=${limit}` : 'api/galeria/';
        const response = await api.get<GaleriaMedia[]>(url);
        return response.data;
    } catch (error: any) {
        console.error("Error en el servicio de galería:", error.response || error.message);
        throw error;
    }
};
