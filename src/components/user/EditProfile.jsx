import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Global } from '../../helpers/Global';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import useAuth from '../../hooks/useAuth';
import useProfile from '../../hooks/useProfile';
import '../../assets/css/modal.css';
import { Modal } from './Modal';
import '../../assets/css/loading.css';

const validationSchema = Yup.object().shape({
    name: Yup.string()
        .min(3, 'Name is too short')
        .max(40, 'Name is too long')
        .required('Field is required'),
    surname: Yup.string()
        .min(3, 'Surname is too short')
        .max(80, 'Surname is too long')
        .required('Field is required'),
    nick: Yup.string()
        .min(3, 'Nick is too short')
        .max(30, 'Nick is too long')
        .required('Field is required'),
    email: Yup.string()
        .email('Must be a valid email')
})

export const EditProfile = () => {
    const params = useParams();
    const [profile, setProfile] = useState({});
    const [profileUpdated, setProfileUpdated] = useState(false);
    const [passwordStatus, setPasswordStatus] = useState('');
    const [passwordMessage, setPasswordMessage] = useState('');
    const [profileImageMessage, setProfileImageMessage] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const { auth } = useAuth();
    const { user, getProfileData } = useProfile(params.id);

    const formik = useFormik({
        initialValues: {},
        onSubmit: async (values) => {
            changeProfileData(values);
        }
    })

    useEffect(() => {
        getProfileData();
    }, [])

    /**
     * changeProfilePicture
     */
    const changeProfilePicture = async (e) => {
        e.preventDefault();
        const imageInput = document.querySelector('#featuredImage');
        console.log(imageInput);
        const formData = new FormData();
        if (!imageInput.files[0]) {
            setProfileImageMessage('Error');
            return;
        }
        formData.append('featuredImage', imageInput.files[0]);
        const request = await fetch(Global.url + 'user/upload', {
            method: 'POST',
            body: formData,
            headers: {
                Authorization: localStorage.getItem('token')
            }
        })
        const data = await request.json();
        if (data.status === 'Success') {
            setProfileImageMessage('Image updated');
        }
        setLoading(true);
        setTimeout(() => {
            window.location.reload();
            setLoading(false);
        }, 2000)
    }

    /**
     * changeProfileData
     */
    const changeProfileData = async (user) => {
        console.log('changing data');
        console.log(JSON.stringify(user));
        const request = await fetch(Global.url + 'user/editProfile', {
            method: 'PUT',
            body: JSON.stringify(user),
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('token')
            }
        })
        const data = await request.json();
        if (data.status === 'Success') {
            setProfileUpdated('Updated');
        } else {
            setProfileUpdated('Error');
        }
    }

    /**
     * changePassword
     */
    const changePassword = async (e) => {
        e.preventDefault();
        let target = e.target;
        let passwordsValues = {
            password: target.password.value,
            confirmPassword: target.confirmPassword.value
        };
        console.log(passwordsValues);
        console.log(JSON.stringify(passwordsValues));
        const request = await fetch(Global.url + 'user/changePassword', {
            method: 'PUT',
            body: JSON.stringify(passwordsValues),
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('token')
            }
        });
        const response = await request.json();
        console.log(response);
        if (response.status === 'Error') {
            setPasswordStatus('Error');
            setPasswordMessage(response.message);
        } else {
            setPasswordStatus('Updated');
        }
    }

    return (
        <>
            {loading ?
                <div className="loadingio-spinner-rolling-9o7iyipvbda"><div className="ldio-2jbs1tgnxnc">
                    <div></div>
                </div></div>
                :
                <div className='container'>
                    <div className="editprofile-container">
                        <div className="edit-forms">
                            <div className='form-container'>
                                <h3 className='title'>Change user data</h3>
                                <form onSubmit={formik.handleSubmit}>
                                    {profileUpdated == 'Updated' && <span className='alert alert-success'>User updated succesfully</span>}
                                    {profileUpdated == 'Error' && <span className='alert alert-danger'>User not updated</span>}
                                    <div className='form-row'>
                                        <div className='form-group'>
                                            <label htmlFor="name">Name</label>  <br />
                                            <input type="text" name="name" id="name" onChange={formik.handleChange} defaultValue={user.name} />
                                            <span className='message-error'>
                                                {/* {formik.errors.name && formik.touched.name ? formik.errors.name : ''} */}
                                            </span>
                                        </div>
                                        <div className='form-group'>
                                            <label htmlFor="surname">Surname</label> <br />
                                            <input type="text" name="surname" id="surname" onChange={formik.handleChange} defaultValue={user.surname} />
                                            <span className='message-error'>
                                                {/* {formik.errors.surname && formik.touched.surname ? formik.errors.surname : ''} */}
                                            </span>
                                        </div>
                                    </div>
                                    <div className='form-row'>
                                        <div className='form-group'>
                                            <label htmlFor="nick">Nick</label>  <br />
                                            <input type="text" name="nick" id="nick" onChange={formik.handleChange} defaultValue={user.nick} />
                                            <span className='message-error'>
                                                {formik.errors.nick && formik.touched.nick ? formik.errors.nick : ''}
                                            </span>
                                        </div>
                                        <div className='form-group'>
                                            <label htmlFor="email">Email</label> <br />
                                            <input type="email" name="email" id="email" onChange={formik.handleChange} defaultValue={user.email} />
                                            <span className='message-error'>
                                                {formik.errors.email && formik.touched.email ? formik.errors.email : ''}
                                            </span>
                                        </div>
                                    </div>
                                    <input type="submit" className='btn' value="Edit profile" />
                                </form>
                            </div>
                            <div className='form-container'>
                                <h3 className='title'>Change password</h3>
                                <form onSubmit={changePassword}>
                                    {passwordStatus == 'Updated' && <span className='alert alert-success'>Password changed succesfully</span>}
                                    {passwordStatus == 'Error' && <span className='alert alert-danger'>{passwordMessage}</span>}
                                    <div className='form-row'>
                                        <div className='form-group'>
                                            <label htmlFor="password">Password</label>  <br />
                                            <input type="password" name="password" id="password" />
                                            <span className='message-error'>
                                                {/* {formik.errors.name && formik.touched.name ? formik.errors.name : ''} */}
                                            </span>
                                        </div>
                                        <div className='form-group'>
                                            <label htmlFor="confirmPassword">Confirm password</label> <br />
                                            <input type="password" name="confirmPassword" id="confirmPassword" />
                                            <span className='message-error'>
                                                {/* {formik.errors.surname && formik.touched.surname ? formik.errors.surname : ''} */}
                                            </span>
                                        </div>
                                    </div>

                                    <input type="submit" className='btn' value="Change password" />
                                </form>
                            </div>
                        </div>
                        <div className='sidebar'>
                            <div className='profile'>
                                {user.image !== 'default.png' ?
                                    <img className='profile-img' id='profile-img' width='90' src={Global.url + 'user/profileimage/' + user.image} alt="user-img" />
                                    :
                                    <img className='profile-img' id='profile-img' width='90' src={Global.url + 'user/profileimage/default.jpg'} alt="user-img" />}
                                <h3 className='username'>{user.name} {user.surname}</h3>
                                <p className='nick'>@{user.nick}</p>
                                <form onSubmit={changeProfilePicture}>
                                    {profileImageMessage == 'Image updated' && <span className='alert alert-success'>Image changed succesfully</span>}
                                    {profileImageMessage == 'Error' && <span className='alert alert-danger'>An error occurred</span>}
                                    <label htmlFor="featuredImage">
                                        Change profile picture:
                                        <input type="file" name="featuredImage" id="featuredImage" />
                                    </label>
                                    <input type="submit" className='btn' value="Change picture" />
                                </form>
                                <button className="btn btn-justify" onClick={() => setIsOpen(true)}>
                                    Delete User
                                </button>
                                {isOpen && <Modal setIsOpen={setIsOpen} />}
                            </div>
                        </div>
                    </div>
                </div>
            }
        </>
    )
}
