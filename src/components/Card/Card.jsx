import React from "react";
import { Link } from "react-router-dom";
import Tilt from 'react-parallax-tilt'
import './Card.css'

function Card({heading, cover, description }){
    return(
        <Tilt tiltMaxAngleX={10} >
            <div className="card">
                <span>{heading}</span>
                <img src={cover} />
                <span>{description}</span>
                <Link className="c-button">Learn more</Link>
            </div>
        </Tilt>
    )
}
export default Card