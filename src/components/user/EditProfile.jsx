import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Global } from '../../helpers/Global'
import useAuth from '../../hooks/useAuth';
import useProfile from '../../hooks/useProfile';

export const EditProfile = () => {
    const params = useParams();
    const [profile, setProfile] = useState({});
    const { auth } = useAuth();
    const { user, getProfileData } = useProfile(params.id);
    const dialog = document.querySelector('#dialogDelete');
    useEffect(() => {
        getProfileData();
    }, [])
    const openDialog = () => {
        dialog.showModal();
    }
    const closeDialog = () => {
        dialog.close();
    }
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
                        {/* Button modal to delete user */}
                        <button className='btn btn-danger' onClick={openDialogButton}>Delete profile</button>
                        {/* Dialog */}
                        <dialog id='dialogDelete' className='dialogDelete'>
                            <p>modal test</p>
                        </dialog>
                    </div>
                </div>
            </div>
        </div>
    )
}
