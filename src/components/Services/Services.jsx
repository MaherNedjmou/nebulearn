import React from "react";
import './Services.css'
import { motion } from "framer-motion";
import Card from "../Card/Card";
import {Link} from 'react-router-dom' 
import algoLogo from '../../assets/imgs/algoLogo.png'
import stack from '../../assets/imgs/stack.png'
import html from '../../assets/imgs/html.png'


function Services(){
    const transition={duration: 1, type: 'spring'}
    
    return(
        <div className="services" id="Services">
            {/* left side */}
            <div className="awesome">
                <span >Discover a World Of Knowledge</span>
                <span>Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                    Ab repellat voluptatem repellendus <br /> dolorum eos 
                    minima quos inventore, repudiandae at distinctio aliquam!
                </span>
                <Link className="s-button">See More</Link>
            </div>
            {/* right side */}
            <div className="cards">
                <motion.div 
                    style={{left: '14rem'}}
                    initial={{left: '25rem'}}
                    whileInView={{left: '14rem'}}
                    transition={transition}
                >
                    <Card 
                        heading={'Algorithms'}
                        cover={algoLogo}
                        description={"Introduction to algorithms and their importance"}
                    />
                </motion.div>
                <motion.div 
                    style={{top: '12rem', left: '-4rem'}}
                    initial={{left: '-11rem', top: '12rem'}}
                    whileInView={{left: '-4rem'}}
                    transition={transition}
                >
                    <Card 
                        heading={'Data Structures'}
                        cover={stack}
                        description={"Learn the different types data structures "}
                    />
                </motion.div>
                <motion.div 
                    style={{ top: '19rem', left: '12rem'}}
                    initial={{top: '19rem', left:'25rem'}}
                    whileInView={{left: '12rem'}}
                    transition={transition}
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