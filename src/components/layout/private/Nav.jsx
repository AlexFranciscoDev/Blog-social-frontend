import React from 'react'

export const Nav = () => {
    return (
        <>
            <header className='navbar'>
                <div className="container-navbar">
                    <h3 className='logo'>Social blog</h3>
                    <nav className='navbar-container'>
                        <ul className='navbar-list'>
                            <li><a href="">Discover</a></li>
                            <li><a href="">My posts</a></li>
                            <li><a href="">Profile</a></li>
                            <li><a href="">Logout</a></li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    )
}
