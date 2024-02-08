import React from 'react'
import { Link, NavLink } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';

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
                            <li><NavLink to={'/blog/posts/' + auth._id}>My posts</NavLink></li>
                            <li><NavLink to={'/blog/user/' + auth._id}>Profile</NavLink></li>
                            <li><NavLink to="/blog/logout">Logout</NavLink></li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    )
}
