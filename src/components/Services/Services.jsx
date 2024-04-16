import React, { useState } from "react";
import './Services.css'
import { motion } from "framer-motion";
import Card from "../Card/Card";
import {Link} from 'react-router-dom' 
import algoLogo from '../../assets/imgs/algoLogo.png'
import Binary from '../../assets/imgs/BinaryCoding.png'
import html from '../../assets/imgs/html.png'


function Services(){
    const transition={duration: 1, type: 'spring'}
    const [hasAnimated, setHasAnimated] = useState(false);
    
    return(
        <div className="services" id="Services">
            {/* left side */}
            <div className="awesome">
                <span >Discover a World Of Knowledge</span>
                <span>We have put a lot of thought into creating our courses to inspire you,<br />
                    ignite your interests, and give you the tools to explore new horizons.
                </span>
                <Link className="s-button">See More</Link>
            </div>
            {/* right side */}
            <div className="cards">
                <motion.div 
                    style={{left: '14rem'}}
                    initial={{left: '25rem'}}
                    whileInView={!hasAnimated && { left: '14rem' }}
                    transition={hasAnimated ? {} : transition}
                    onAnimationComplete={() => setHasAnimated(true)}
                >
                    <Card 
                        heading={'Algorithms'}
                        cover={algoLogo}
                        description={"Basics to algorithms and their importance"}
                    />
                </motion.div>
                <motion.div 
                    style={{top: '12rem', left: '-4rem'}}
                    initial={{left: '-11rem', top: '12rem'}}
                    whileInView={!hasAnimated && {left: '-4rem'}}
                    transition={transition}
                    onAnimationComplete={() => setHasAnimated(true)}
                >
                    <Card 
                        heading={'Computer Coding System'}
                        cover={Binary}
                        description={"Binary coding system for beginners"}
                    />
                </motion.div>
                <motion.div 
                    style={{ top: '19rem', left: '12rem'}}
                    initial={{top: '19rem', left:'25rem'}}
                    whileInView={!hasAnimated && {left: '12rem'}}
                    transition={transition}
                    onAnimationComplete={() => setHasAnimated(true)}
                >
                    <Card 
                        heading={'HTML'}
                        cover={html}
                        description={"Start web development with HTML"}
                    />
                </motion.div>
            </div>
        </div>

    )
}
export default Services