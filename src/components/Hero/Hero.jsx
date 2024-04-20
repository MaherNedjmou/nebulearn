import React from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const Hero = () => {
    return (
        <div className="hero" id='Hero'>
            <div className="title">
                <h1>
                    <span>Empower Your Computer </span>
                    <span>Science Journey With </span>
                    <span className='colored-span'>Nebulearn</span>
                </h1>
            </div>
            <div className="text">
                <p> Discover a gamified e-learning platform designed to make computer science education </p>
                <p>engaging and accessible for Algerian students</p>
            </div>
            <div className="btn-start">
                <Link className='btn-started' to={'/signup'}>
                    Get Started
                    <i className='bx bx-chevrons-right'></i>    
                </Link>
            </div>
            <div className="blob"></div>
            <div className="mini-blob"></div>
        </div>
    )
}

export default Hero