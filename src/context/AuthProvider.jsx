import React, { createContext, useState, useEffect } from 'react';
import { Global } from '../helpers/Global';


const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState({});
    const [compartido, setCompartido] = useState('COMPARTIENDO EN TODOS LOS COMPONENTES');
    
    useEffect(() => {
        authUser();
    }, []);

    const authUser = async () => {
        // Datos del local storage
        const user = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        if (!user || !token) {
            return false;
        }
        // Transformar user en objeto
        let userObj = JSON.parse(user);
        let userId = userObj._id;
        // Petición a la base de datos para recupera los sus datos
        const request = await fetch(Global.url + 'user/profile/' + userId, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            }
        });
        const data = await request.json();
        // Cambiamos el valor de auth
        setAuth(data.user);
    }

    return (
        <AuthContext.Provider
            value={{
                auth, setAuth, compartido
            }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext;