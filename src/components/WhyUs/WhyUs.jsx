import React from 'react'
import circle_svg from '../../assets/svg/why-svg.svg'
import astro_sitting from '../../assets/imgs/astronaut_sitting.png'
import './WhyUs.css'

const WhyUs = () => {
    return (
        <div className="why-us" id="Why-Us"> 
            <div className="circle-container">
                <img src={circle_svg} />
                <img className="astro-sitting" src={astro_sitting} />
                <div className="astro-shadow"></div>
            </div>
        </div>
    )
}

export default WhyUs