import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { Global } from '../../helpers/Global';
import useAuth from '../../hooks/useAuth';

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

export const Signup = () => {
 
  const [newUser, setNewUser] = useState({});
  const [saved, setSaved] = useState('Saving user');
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {},
    validationSchema,
    onSubmit: async (values) => {
      saveUser(values);
    }
  })

  const saveUser = async (user) => {
    const request = await fetch(Global.url + 'user/signup', {
      method: 'POST',
      body: JSON.stringify(user),
      headers: {
        'Content-type': 'application/json'
      }
    })
    const data = await request.json();
    console.log(data);
    data.status === 'Success' ? setSaved('Saved') : setSaved('Error');
    setTimeout(() => {
      navigate("/login");
    }, 3000);
  }

  return (
    <div className='container'>
      <div className="signup">
        <div className="section-img">
          <img className='img-home' src="/img/blog-post.svg" alt='signup-img' />
        </div>
        <div className='section-form'>
          {saved == 'Saved' && <span className='alert alert-success'>User registed succesfully</span>}
          {saved == 'Error' && <span className='alert alert-danger'>User not saved</span>}
          <form action="" onSubmit={formik.handleSubmit}>
            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor="name">Name</label>  <br />
                <input type="text" name="name" id="name" onChange={formik.handleChange} />
                <span className='message-error'>
                  {formik.errors.name && formik.touched.name ? formik.errors.name : ''}
                </span>
              </div>
              <div className='form-group'>
                <label htmlFor="surname">Surname</label> <br />
                <input type="text" name="surname" id="surname" onChange={formik.handleChange} />
                <span className='message-error'>
                  {formik.errors.surname && formik.touched.surname ? formik.errors.surname : ''}
                </span>
              </div>
            </div>

            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor="nick">Nick</label>  <br />
                <input type="text" name="nick" id="nick" onChange={formik.handleChange} />
                <span className='message-error'>
                  {formik.errors.nick && formik.touched.nick ? formik.errors.nick : ''}
                </span>
              </div>
              <div className='form-group'>
                <label htmlFor="email">Email</label> <br />
                <input type="email" name="email" id="email" onChange={formik.handleChange} />
                <span className='message-error'>
                  {formik.errors.email && formik.touched.email ? formik.errors.email : ''}
                </span>
              </div>
            </div>

            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor="password">Password</label>  <br />
                <input type="password" name="password" id="password" onChange={formik.handleChange} />
                <span className='message-error'>
                  {formik.errors.password && formik.touched.password ? formik.errors.password : ''}
                </span>
              </div>
            </div>
            <p>Already have an account? <Link to='/login' className='link'>Log in</Link></p>
            <input type="submit" value="Send" className='btn' />
          </form>
        </div>
      </div>
    </div>
  )
}
