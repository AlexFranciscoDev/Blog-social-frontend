import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Header } from './Header';
import useAuth from '../../../hooks/useAuth';

export const PrivateLayout = () => {
  const { auth } = useAuth();
  console.log('private layoyut');
  console.log(auth);
  return (
    <>
        <Header></Header>
        <section>
            {auth._id ? <Outlet/> : <Navigate to='/' />}
        </section>
    </>
  )
}
