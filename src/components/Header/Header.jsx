import React, { useEffect } from 'react'
import { Link as RouterLink  } from 'react-router-dom'
import { Link as ScrollLink} from 'react-scroll'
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
            <ScrollLink smooth={true} spy={true} to={'Hero'} >
                <div className='logo-head'>
                    <img src="src\assets\imgs\LogoGrad.png" />
                </div>
            </ScrollLink>
            <div className='menu'>
                <ul>
                    <ScrollLink smooth={true} spy={true} to='Why-Us'>
                        <li className='menu-link'>Why Us</li>
                    </ScrollLink>
                    <ScrollLink smooth={true} spy={true} to='Courses'>
                        <li className='menu-link'>Courses</li>
                    </ScrollLink>
                    <ScrollLink smooth={true} spy={true} to='About'>
                        <li className='menu-link'>About Us</li>
                    </ScrollLink>
                    <ScrollLink smooth={true} spy={true} to='Contact-Us'>
                        <li className='menu-link'>Contact Us</li>
                    </ScrollLink>
                </ul>
            </div>
            <div className='login-signup'>
                <RouterLink  className='btn-login' to={'/login'}>Log In</RouterLink>
                <RouterLink  className='btn-signup' to={'/signup'}>Sign Up</RouterLink>
            </div>
        </div>
    )
}

export default Header