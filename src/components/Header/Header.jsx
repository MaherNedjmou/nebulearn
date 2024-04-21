import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'


const Header = () => {

    const handleScroll = () => {
        const scrolled = window.scrollY > 0;
        document.body.classList.toggle('scrolled', scrolled); 
    }
    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className='header'>
            <Link >
                <div className='logo-head'>
                    <img src="src\assets\imgs\LogoGrad.png" />
                </div>
            </Link>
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
                <Link className='btn-login' to={'/login'}>Log In</Link>
                <Link className='btn-signup' to={'/signup'}>Sign Up</Link>
            </div>
        </div>
    )
}

export default Header