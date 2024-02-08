import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from '../../hooks/useForm';
import { Global } from '../../helpers/Global';
import useAuth from '../../hooks/useAuth';


export const Login = () => {
  const [ loggedIn, setLoggedIn ] = useState('');
  const { form, changed } = useForm({});
  const [ errorMessage, setErrorMessage ] = useState('');
  const { auth } = useAuth();
  const [ nombre, setNombre ] = useState('');
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    const userLogin = form;
    const request = await fetch(Global.url + 'user/login', {
      method: 'POST',
      body: JSON.stringify(form),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const data = await request.json();
    if (data.status === 'Success') {
      setLoggedIn('Logged in');
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
    } else {
      setLoggedIn('Error');
      setErrorMessage(data.message);
    }
    setTimeout(() => {
      window.location.reload();
    }, 1500)
  }
  return (
    <div className='container'>
      <div className="signup">
        <div className="section-img">
          <h1 className='header-login'>Welcome to Our Digital Square: Where Connections Come to Life</h1>
          <img className='img-login' src="../src/assets/img/blog-login.svg" alt='signup' />
        </div>
        <div className='section-form'>
          {loggedIn == 'Logged in' && <span className='alert alert-success'>You logged in succesfully</span>}
          {loggedIn == 'Error' && <span className='alert alert-danger'>{errorMessage}</span>}
          <form action="" onSubmit={login}>
            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor="email">Email</label><br />
                <input type="email" name="email" id="email" onChange={changed} />
              </div>
            </div>
            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor="password">Password</label>  <br />
                <input type="password" name="password" id="password" onChange={changed} />
              </div>
            </div>
            <p>You don't have an account? <Link to='/signup' className='link'>Sign up</Link></p>
            <input type="submit" value="Log in" className='btn' />
          </form>
        </div>
      </div>
    </div>
  )
}
