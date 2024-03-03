import React from 'react'
import { Link, NavLink } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import { Global } from '../../../helpers/Global';

export const Nav = () => {
    const { auth } = useAuth();
    return (
        <>
            <header className='navbar'>
                <div className="container-navbar">
                    <Link to='/blog' className='link'><h3 className='logo'>Social blog</h3></Link>
                    <nav className='navbar-container'>
                        <ul className='navbar-list'>
                            <li><NavLink to='/blog'>Discover</NavLink></li>
                            <li><NavLink to={'/blog/new'}>New post+</NavLink></li>
                            <li><NavLink to={'/blog/posts/' + auth._id}>My posts</NavLink></li>
                            <li><NavLink to={'/blog/user/' + auth._id}>Profile</NavLink></li>
                            <li><NavLink to="/blog/logout">Logout</NavLink></li>
                            <li>
                                <NavLink to={'/blog/user/' + auth._id}>
                                    {auth.image != 'default.png' ?
                                        <img className='profileImage' width='45' height='45' src={Global.url + 'user/profileimage/' + auth.image} alt="profile-img" />
                                        :
                                        <img className='profileImage' width='45' height='45' src={Global.url + 'user/profileimage/default.jpg'} alt="profile-img" />
                                    }
                                </NavLink>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    )
}
