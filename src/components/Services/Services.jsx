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
    const [hasAnimated, setHasAnimated] = useState(false) 
    return(
        <div className="services" id="Courses">
            {/* left side */}
            <div className="awesome">
                <span >Discover a World Of Knowledge</span>
                <span>We have put a lot of thought into creating our courses to inspire you,<br />
                    ignite your interests, and give you the tools to explore new horizons.
                </span>
                <Link className="s-button" to={'/courses'}>See More</Link>
            </div>
            {/* right side */}
            <div className="cards">
                <motion.div 
                    style={{left: '14rem'}}
                    initial={{left: '25rem'}}
                    whileInView={!hasAnimated && { left: '14rem' }}
                    viewport={{amount: 'all'}}
                    // transition={hasAnimated ? {} : transition}
                    // onAnimationComplete={() => setHasAnimated(true)}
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
                    viewport={{amount: 'all'}}
                    // transition={transition}
                    // onAnimationComplete={() => setHasAnimated(true)}
                >
                    <Card 
                        heading={'Computer Coding System'}
                        cover={Binary}
                        description={"Binary coding system for beginners"}
                    />
                </motion.div>
                <motion.div 
                    style={{ top: '19rem', left: '12rem'}}
                    initial={{ left:'25rem'}}
                    whileInView={!hasAnimated && {left: '12rem'}}
                    viewport={{amount: 'all'}}
                    // transition={transition}
                    // onAnimationComplete={() => setHasAnimated(true)}
                >
                    <Card 
                        heading={'HTML5'}
                        cover={html}
                        description={"Start web development with HTML5"}
                    />
                </motion.div>
            </div>
        </div>
    )
}
export default Services







// import React, { useState, useEffect } from "react";
// import './Services.css';
// import { motion } from "framer-motion";
// import Card from "../Card/Card";
// import { Link } from 'react-router-dom'; 
// import axios from 'axios';

// function Services() {
//     const [hasAnimated, setHasAnimated] = useState(false);
//     const transition = { duration: 1, type: 'spring' };
//     const [course1, setCourse1] = useState();
//     const [course2, setCourse2] = useState();
//     const [course3, setCourse3] = useState();

//     useEffect(() => {
//         Load();
//     }, []);
            
//     async function Load() {
//         const result1 = await axios.get("http://127.0.0.1:8000/courses/get_course/1");
//         setCourse1(result1.data);
//         console.log(result1.data)
//         const result2 = await axios.get("http://127.0.0.1:8000/courses/get_course/2");
//         setCourse2(result2.data);
//         const result3 = await axios.get("http://127.0.0.1:8000/courses/get_course/3");
//         setCourse3(result3.data);
//     }
    

//     return (
//         <div className="services" id="Courses">
//             {/* left side */}
//             <div className="awesome">
//                 <span>Discover a World Of Knowledge</span>
//                 <span>We have put a lot of thought into creating our courses to inspire you,<br />
//                     ignite your interests, and give you the tools to explore new horizons.
//                 </span>
//                 <Link className="s-button" to={'/courses'}>See More</Link>
//             </div>
//             {/* right side */}
//             <div className="cards">
//                 <motion.div 
//                     style={{left: '14rem'}}
//                     initial={{left: '25rem'}}
//                     whileInView={!hasAnimated && { left: '14rem' }}
//                     transition={hasAnimated ? {} : transition}
//                     onAnimationComplete={() => setHasAnimated(true)}
//                 >
//                     <Card 
//                         id={course1 ? course1.id : ''}
//                         heading={course1 ? course1.title : ''}
//                         cover={course1 ? course1.image : ''}
//                         description={course1 ? course1.description : ''}
//                     />
//                 </motion.div>
//                 <motion.div 
//                     style={{top: '12rem', left: '-4rem'}}
//                     initial={{left: '-11rem', top: '12rem'}}
//                     whileInView={!hasAnimated && {left: '-4rem'}}
//                     transition={transition}
//                     onAnimationComplete={() => setHasAnimated(true)}
//                 >
//                     <Card 
//                         id={course2 ? course2.id : ''}
//                         heading={course2 ? course2.title : ''}
//                         cover={course2 ? course2.image : ''}
//                         description={course2 ? course2.description : ''}
//                     />
//                 </motion.div>
//                 <motion.div 
//                     style={{ top: '19rem', left: '12rem'}}
//                     initial={{ left:'25rem'}}
//                     whileInView={!hasAnimated && {left: '12rem'}}
//                     transition={transition}
//                     onAnimationComplete={() => setHasAnimated(true)}
//                 >
//                     <Card 
//                         id={course3 ? course3.id : ''}
//                         heading={course3 ? course3.title : ''}
//                         cover={course3 ? course3.image : ''}
//                         description={course3 ? course3.description : ''}
//                     />
//                 </motion.div>
//             </div>
//         </div>
//     );
// }

// export default Services;
