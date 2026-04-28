import api from './api';

export interface User {
    id: number;
    username: string;
    email: string;
    first_name?: string;
    last_name?: string;
}

export interface LoginCredentials {
    username: string;
    password: string;
}

export const authService = {
    // Función para registrar nuevos usuarios
    registro: async (userData: any): Promise<any> => {
        try {
            const response = await api.post('api/registro/', userData);
            return response.data;
        } catch (error: any) {
            const errorMsg = error.response?.data || { mensaje: "Error en el servidor" };
            throw errorMsg;
        }
    },

    // Función para iniciar sesión
    login: async (credentials: LoginCredentials): Promise<any> => {
        try {
            const response = await api.post('login/', credentials);
            return response.data;
        } catch (error: any) {
            throw error.response?.data || { mensaje: "Credenciales inválidas" };
        }
    },

    // Función para obtener la info del usuario (usada en el AuthContext)
    getUserInfo: async (): Promise<User> => {
        try {
            const response = await api.get<User>('api/user-info/');
            return response.data;
        } catch (error: any) {
            throw error.response?.data;
        }
    },

    // Función para cerrar sesión
    logout: async (): Promise<any> => {
        try {
            const response = await api.post('api/logout/');
            return response.data;
        } catch (error: any) {
            throw error.response?.data;
        }
    },

    // NUEVA: Función para actualizar perfil de usuario en la tabla auth_user
    updateUserProfile: async (userData: Partial<User>): Promise<User> => {
        try {
            // Enviamos first_name, last_name y email a la misma ruta de user-info
            const response = await api.patch<User>('api/user-info/', userData);
            return response.data;
        } catch (error: any) {
            throw error.response?.data || { mensaje: "Error al actualizar el perfil" };
        }
    }
};

export default authService;