import React from 'react'
import circle_svg from '../../assets/svg/why-svg.svg'
import './WhyUs.css'

const WhyUs = () => {
    return (
        <div className="why-us"> 
            <div className="circle-container">
                <img src={circle_svg} />
            </div>
            
        </div>
    )
}

export default WhyUs