import React, { useState, useEffect } from 'react'
import astro_laying from '../../assets/imgs/astronaut_laying.png'
import './Footer.css'
import Nebu from '../../assets/imgs/NebulearnLogo.png'

const Bubble = ({message, isVisible}) => {
    return (
        <div className={`bubble left ${isVisible ? 'visible' : ''}`}>
            {message}
        </div>
    );
}

const date = new Date();

const Footer = () => {
    const [visibleBubble, setVisibleBubble] = useState(0);
    
    useEffect(() => {
        const intervalId = setInterval(() => {
            setVisibleBubble(prevVisibleBubble => (prevVisibleBubble + 1) % 6);
        }, 5000);
        return () => clearInterval(intervalId);
    }, []);
   
    return (
        <div className="footer" id='Contact-Us'>
            <div className='banner'>
                <svg className='wave' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#2B2E4A" fillOpacity="1" d="M0,96L34.3,117.3C68.6,139,137,181,206,170.7C274.3,160,343,96,411,58.7C480,21,549,11,617,16C685.7,21,754,43,823,48C891.4,53,960,43,1029,80C1097.1,117,1166,203,1234,224C1302.9,245,1371,203,1406,181.3L1440,160L1440,0L1405.7,0C1371.4,0,1303,0,1234,0C1165.7,0,1097,0,1029,0C960,0,891,0,823,0C754.3,0,686,0,617,0C548.6,0,480,0,411,0C342.9,0,274,0,206,0C137.1,0,69,0,34,0L0,0Z"></path>
                </svg>
                <img className="astro" src={astro_laying} />
                <Bubble message={"For Nebulearn and beyond"} isVisible={visibleBubble === 0} />
                <Bubble message={"Let the lines of code take you higher"} isVisible={visibleBubble === 1} />
                <Bubble message={"Hah! Another one BYTEs the dust"} isVisible={visibleBubble === 2} />
                <Bubble message={"It's time to level up!"} isVisible={visibleBubble === 3} />
                <Bubble message={"Fly me to the moon"} isVisible={visibleBubble === 4} />
                <Bubble message={"I've got codes from the stars"} isVisible={visibleBubble === 5} />
            </div>
            
            <img className='logo-foot' src={Nebu} alt="Nebulearn Logo" />
            
            <div className="contact-section">
                <h3 className="contact-title">Contact Us</h3>
                <div className="contact-info">
                    <div className="contact-item">
                        <span className="contact-icon">📧</span>
                        <span className="contact-text">contact@nebulearn.dz</span>
                    </div>
                    <div className="contact-item">
                        <span className="contact-icon">📱</span>
                        <span className="contact-text">+213 00 00 00 00</span>
                    </div>
                </div>
            </div>
            
            <div className="social-links">
                <div className="social-icons">
                    <a href="#" className="social-link">
                        <span className="social-icon Instagram">
                            <i className='bx bxl-instagram' style={{color: 'white', fontSize: '1.5rem'}}></i>
                        </span>
                    </a>
                    <a href="#" className="social-link">
                        <span className="social-icon">
                            <i className='bx bxl-linkedin' style={{color: 'white', fontSize: '1.5rem'}}></i>
                        </span>
                    </a>
                    <a href="#" className="social-link">
                        <span className="social-icon">
                            <i className='bx bxl-facebook' style={{color: 'white', fontSize: '1.5rem'}}></i>
                        </span>
                    </a>
                    <a href="#" className="social-link">
                        <span className="social-icon">
                            <i className='bx bxl-twitter' style={{color: 'white', fontSize: '1.5rem'}}></i>
                        </span>
                    </a>
                </div>
            </div>
            
            <p className='rights'>©2024-{date.getFullYear()} Nebulearn - All rights reserved</p>
        </div>
    )
}

export default Footer