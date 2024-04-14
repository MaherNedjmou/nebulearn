import React from "react";
import './Services.css'
import HeartEmoji from '../../img/heartemoji.png'
import Glasses from '../../img/glasses.png'
import Humble from '../../img/humble.png'
import Card from "../Card/Card";
import { motion } from "framer-motion";
import { useContext } from "react";
import { themeContext } from "../../Context";

function Services(){
    const transition={duration: 1, type: 'spring'}
    const theme=useContext(themeContext);
    const darkMode=theme.state.darkMode;
    
    return(
        <div className="services" id="Services">
            {/* left side */}
            <div className="awesome">
                <span style={{color: darkMode? 'white': ''}}>My Awesome</span>
                <span>Services</span>
                <span>Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                    Ab repellat voluptatem repellendus <br /> dolorum eos 
                    minima quos inventore, repudiandae at distinctio aliquam!
                </span>
                <button className="button s-button">Download CV</button>
                <div className="blur s-blur1" style={{ background: "#abf1ff94"}}></div>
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
                        emoji={HeartEmoji} 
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
                        emoji={Glasses} 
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
                        emoji={Humble} 
                        heading={'UI/UX'}
                        detail={"Lorem ipsum dolor sit amet consectetur adipisicing elit"}
                    />
                </motion.div>
                <div className="blur s-blur2" style={{background: 'var(--purple)'}}></div>
            </div>
        </div>

    )
}
export default Services