import { useState } from "react";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { login } = useAuth(); //nuestra función global para loguear emisora de radio
    const navigate = useNavigate();

    const ejecutarLogin = async (email, password) => {
        setLoading(true);
        setError(null);

     try {
        //peticion a django para loguear con axios
        const response = await api.post('login/', { 
            username: email, 
            password: password
         });

         //Si la respuesta es exitosa
         login (response.data); //actualizamos el contexto global

         //Redirigimos al home
            navigate('/');

    }catch (err) {
        //capturamos el error
        const mensajeError = err.response?.data?.detail || 'Error de login. Revisa tus credenciales.';
        setError(mensajeError);
    } finally {
        setLoading(false);
    }
    }; 
    return { ejecutarLogin, loading, error };
}