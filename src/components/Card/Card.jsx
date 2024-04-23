import React from "react";
import { Link } from "react-router-dom";
import './Card.css'

function Card({heading, cover, description }){
    return(
        <div className="card">
            <span>{heading}</span>
            <img src={cover} />
            <span>{description}</span>
            <Link className="c-button">Learn more</Link>
        </div>
    )
}
export default Card