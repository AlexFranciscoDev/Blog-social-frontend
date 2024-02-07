import React, { createContext } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from '../context/AuthProvider';
import { PublicLayout } from '../components/layout/public/PublicLayout';
import { PrivateLayout } from '../components/layout/private/PrivateLayout';
import { Login } from '../components/user/Login';
import { Signup } from '../components/user/Signup';
import { Discover } from '../components/layout/private/posts/Discover';
import useAuth from '../hooks/useAuth';

export const Routing = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
          <Routes>
            <Route path='/' element={<PublicLayout />}>
              <Route index element={<Login />}></Route>
              <Route path='/login' element={<Login />}></Route>
              <Route path='/signup' element={<Signup />}></Route>
            </Route>
            <Route path='/blog' element={<PrivateLayout />}>
              <Route index element={<Discover/>}></Route>
              <Route path='discover' element={<Discover/>}></Route>
            </Route>
            <Route path='*' element={
              <>
                <h3>Error 404</h3>
                <p>Page not found</p>
                <Link to={'/'}>Go back to home</Link>
              </>
            }>
            </Route>
          </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
