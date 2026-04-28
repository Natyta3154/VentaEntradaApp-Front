import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface StaffRouteProps {
    children: React.ReactNode;
}

const StaffRoute: React.FC<StaffRouteProps> = ({ children }) => {
    const { user, isLogged, loading } = useAuth();

    if (loading) return null; // O un spinner

    // Solo permitimos el acceso si es staff (admin) o tiene permisos especificos
    const infoUser = user?.usuario || user?.user || user;
    const hasPermission = isLogged && (infoUser.is_staff || infoUser.is_superuser || infoUser.puedo_escanear);

    if (!hasPermission) {
        console.warn("Acceso denegado: Se requiere rango de STAFF.");
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};

export default StaffRoute;
