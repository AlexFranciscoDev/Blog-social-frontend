import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';

export const PrivateLayout = () => {
  return (
    <>
        <Header></Header>
        <section>
            <Outlet/>
        </section>
    </>
  )
}
