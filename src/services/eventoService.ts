import api from '../api/api';

import { Dj } from './djService';

export interface TipoTicket {
    id: number;
    nombre: string;
    precio: number;
    stock_disponible: number;
    orden: number;
}

export interface Evento {
    id: number;
    titulo: string;
    fecha: string;
    ciudad: string;
    lugar: string;
    descripcion?: string;
    imagen_portada?: string;
    precio_entrada: number;
    artistas: Dj[];
    tipos_tickets: TipoTicket[];
}

/**
 * Obtiene la lista completa de eventos desde el backend.
 */
export const getEventos = async (): Promise<Evento[]> => {
    try {
        const response = await api.get<Evento[]>('api/eventos/');
        // Retornamos directamente los datos (el array de eventos)
        return response.data;
    } catch (error: any) {
        // Logueamos el error para que tú como dev sepas qué falló
        console.error("Error en el servicio de eventos:", error.response || error.message);
        
        // Lanzamos el error para que el Hook pueda capturarlo y avisar al usuario
        throw error;
    }
};

/**
 * (Opcional) Obtiene un solo evento por su ID
 */
export const getEventoById = async (id: number | string): Promise<Evento> => {
    try {
        const response = await api.get<Evento>(`api/eventos/${id}/`);
        return response.data;
    } catch (error: any) {
        console.error(`Error al obtener el evento ${id}:`, error);
        throw error;
    }
};