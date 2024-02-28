import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Global } from '../../helpers/Global'
import useAuth from '../../hooks/useAuth';
import useProfile from '../../hooks/useProfile';
import '../../assets/css/modal.css';
import { Modal } from './Modal';

export const EditProfile = () => {
    const params = useParams();
    const [profile, setProfile] = useState({});
    const [isOpen, setIsOpen] = useState(false);
    const { auth } = useAuth();
    const { user, getProfileData } = useProfile(params.id);
    useEffect(() => {
        getProfileData();
    }, [])
    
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
                        <button className="btn" onClick={() => setIsOpen(true)}>
                            Delete User
                        </button>
                        {isOpen && <Modal setIsOpen={setIsOpen}/>}
                    </div>
                </div>
            </div>
        </div>
    )
}
