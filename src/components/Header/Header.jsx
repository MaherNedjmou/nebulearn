import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

const Header = () => {
    return (
        <div className='header'>
            <div className='logo'>
                LOGO
            </div>
            <div className='menu'>
                <ul>
                    <li>
                        <Link className='menu-link' href="">Why Us</Link>
                    </li>
                    <li>
                        <Link className='menu-link' href="">Courses</Link>
                    </li>
                    <li>
                        <Link className='menu-link' href="">About</Link>
                    </li>
                    <li>
                        <Link className='menu-link' href="">Contact Us</Link>
                    </li>
                </ul>
            </div>
            <div className='login-signup'>
                <button className='btn-login'>Log In</button>
                <button className='btn-signup'>Sign Up</button>
            </div>
        </div>
    )
}

export default Header