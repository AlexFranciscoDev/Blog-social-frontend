import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export const Nav = () => {
    return (
        <>
            <header className='navbar'>
                <div className="container-navbar">
                    <Link to='/' className='link'>
                        <h3 className='logo'>Social blog</h3>
                    </Link>
                    <div className='navbar-btn'>
                        <Link to='/login'>
                            <button className='btn' data-testid='login'>Log in</button>
                        </Link>
                        <Link to='/signup'>
                            <button className='btn'>Sign up</button>
                        </Link>
                    </div>
                </div>
            </header>
        </>
    )
}
