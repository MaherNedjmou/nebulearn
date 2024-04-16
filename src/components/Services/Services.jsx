import React from "react";
import './Services.css'
import { motion } from "framer-motion";
import Card from "../Card/Card";
import {Link} from 'react-router-dom' 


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
                <Link className="s-button">Download CV</Link>
                <div className="s-blur1" ></div>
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
                        heading={'Design'}
                        detail={"Figma, Sketch, Photoshop, Adobe"}
                    />
                </motion.div>
                <motion.div 
                    style={{top: '12rem', left: '-4rem'}}
                    initial={{left: '-11rem', top: '12rem'}}
                    whileInView={{left: '-4rem'}}
                    transition={transition}
                >
                    <Card 
                        heading={'Developper'}
                        detail={"Html, Css, JavaScript, React"}
                    />
                </motion.div>
                <motion.div 
                    style={{ top: '19rem', left: '12rem'}}
                    initial={{top: '19rem', left:'25rem'}}
                    whileInView={{left: '12rem'}}
                    transition={transition}
                >
                    <Card 
                        heading={'UI/UX'}
                        detail={"Lorem ipsum dolor sit amet consectetur adipisicing elit"}
                    />
                </motion.div>
                <div className="s-blur2" ></div>
            </div>
        </div>

    )
}
export default Services