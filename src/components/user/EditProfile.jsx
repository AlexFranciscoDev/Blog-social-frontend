import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Global } from '../../helpers/Global'
import useAuth from '../../hooks/useAuth';

export const EditProfile = () => {
    const [profile, setProfile] = useState({});
    const { auth } = useAuth();
    return (
        <div className='container'>
            <div className="editprofile-container">
                <div className="edit-forms">
                    <p>hola

                    </p>
                </div>
                <div className='sidebar'>
                    <div className='profile'>
                        {user.image !== 'default.png' ?
                            <img className='profile-img' width='90' src={Global.url + 'user/profileimage/' + user.image} alt="user-img" />
                            :
                            <img className='profile-img' width='90' src={Global.url + 'user/profileimage/default.jpg'} alt="user-img" />}
                        <h3 className='username'>{user.name} {user.surname}</h3>
                        <p className='nick'>@{user.nick}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
