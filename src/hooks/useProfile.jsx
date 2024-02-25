import React, { useEffect, useState } from 'react';
import useAuth from './useAuth';
import { Global } from '../helpers/Global';

const useProfile = (idUser) => {
    useEffect(() => {
        getProfileData(idUser);
    }, [])
    const { auth } = useAuth();
    const [user, setUser] = useState({});
    const token = localStorage.getItem('token');
    const getProfileData = async () => {
        if (auth._id === idUser) {
            posts.length = 0;
        }
        const request = await fetch(Global.url + 'user/profile/' + idUser, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            }
        });
        const data = await request.json();
        if (data.status === 'Success') {
            setUser(data.user);
        }
    }
    return user;
}


export default useProfile;