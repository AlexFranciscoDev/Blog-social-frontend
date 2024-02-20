import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Header } from './Header';
import useAuth from '../../../hooks/useAuth';

export const PrivateLayout = () => {
  const userId = localStorage.getItem('user');
  return (
    <>
        <Header></Header>
        <section>
            {userId ? <Outlet/>: <Navigate to='/'/>}
        </section>
    </>
  )
}
