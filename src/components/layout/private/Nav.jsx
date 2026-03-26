import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import { getProfileImageUrl } from '../../../helpers/imageHelpers';

export const Nav = () => {
    const { auth } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <header className='navbar'>
                <div className="container-navbar">
                    <Link to='/blog' className='link'><h3 className='logo'>Social blog</h3></Link>

                    <button className='hamburger' onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <nav className={`navbar-container${menuOpen ? ' menu-open' : ''}`}>
                        <ul className='navbar-list'>
                            <li><NavLink to='/blog' onClick={closeMenu}>Discover</NavLink></li>
                            <li><NavLink to={'/blog/new'} onClick={closeMenu}>New post+</NavLink></li>
                            <li><NavLink to={'/blog/posts/' + auth._id} onClick={closeMenu}>My posts</NavLink></li>
                            <li><NavLink to={'/blog/user/' + auth._id} onClick={closeMenu}>Profile</NavLink></li>
                            <li><NavLink to="/blog/logout" onClick={closeMenu}>Logout</NavLink></li>
                            <li>
                                <NavLink to={'/blog/user/' + auth._id} onClick={closeMenu}>
                                    <img className='profileImage' width='45' height='45' src={getProfileImageUrl(auth.image)} alt="profile-img" />
                                </NavLink>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    )
}
