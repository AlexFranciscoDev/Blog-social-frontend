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
        .email('Must be a valid email'),
    password: Yup.string()
        .min(3, 'Password is too short')
})

export const EditProfile = () => {
    const params = useParams();
    const [profile, setProfile] = useState({});
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const { auth } = useAuth();
    const { user, getProfileData } = useProfile(params.id);

    const formik = useFormik({
        initialValues: {},
        validationSchema,
        onSubmit: async (values) => {
            saveUser(values);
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
        console.log('changing profile picture');
        const imageInput = document.querySelector('#featuredImage');
        console.log(imageInput);
        const formData = new FormData();
        formData.append('featuredImage', imageInput.files[0]);
        const request = await fetch(Global.url + 'user/upload', {
            method: 'POST',
            body: formData,
            headers: {
                Authorization: localStorage.getItem('token')
            }
        })
        const data = await request.json();
        setLoading(true);
        setTimeout(() => {
            window.location.reload();
            setLoading(false);
        }, 2000)
    }

    return (
        // <div class="loadingio-spinner-rolling-9o7iyipvbda"><div class="ldio-2jbs1tgnxnc">
        //                     <div></div>
        //                 </div></div>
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
                                <form action="">
                                    <div className='form-row'>
                                        <div className='form-group'>
                                            <label htmlFor="name">Name</label>  <br />
                                            <input type="text" name="name" id="name" onChange={formik.handleChange} />
                                            <span className='message-error'>
                                                {/* {formik.errors.name && formik.touched.name ? formik.errors.name : ''} */}
                                            </span>
                                        </div>
                                        <div className='form-group'>
                                            <label htmlFor="surname">Surname</label> <br />
                                            <input type="text" name="surname" id="surname" onChange={formik.handleChange} />
                                            <span className='message-error'>
                                                {/* {formik.errors.surname && formik.touched.surname ? formik.errors.surname : ''} */}
                                            </span>
                                        </div>
                                    </div>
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
                                <form action="" onSubmit={changeProfilePicture}>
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
