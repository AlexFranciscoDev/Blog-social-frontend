import React, { createContext } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from '../context/AuthProvider';
import { PublicLayout } from '../components/layout/public/PublicLayout';
import { PrivateLayout } from '../components/layout/private/PrivateLayout';
import { Login } from '../components/user/Login';
import { Signup } from '../components/user/Signup';
import { Discover } from '../components/post/Discover';
import useAuth from '../hooks/useAuth';
import { Posts } from '../components/post/Posts';
import { Profile } from '../components/user/Profile';
import { Logout } from '../components/user/Logout';
import Counter  from "../components/Counter";
import ParentComponent from '../components/ParentComponent';
import { New } from '../components/post/New';
import { EditProfile } from '../components/user/EditProfile';
import { Edit } from '../components/post/Edit';
import { Post } from '../components/post/Post';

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
              <Route path='new' element={<New/>}></Route>
              <Route path='edit/:id' element={<Edit/>}></Route>
              <Route path='post/:id' element={<Post/>}></Route>
              <Route path='posts/:id' element={<Posts/>}></Route>
              <Route path='user/:id' element={<Profile/>}></Route>
              <Route path='edit-user/:id' element={<EditProfile/>}></Route>
              <Route path='logout' element={<Logout/>}></Route>
              <Route path='counter' element={<Counter/>}></Route>
              <Route path='parent' element={<ParentComponent/>}></Route>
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
