import React from "react";
import './Card.css'

function Card({cover, heading, detail}){
    return(
        <div className="card">
            <img src={cover} />
            <span>{heading}</span>
            <span>{detail}</span>
            <button className="c-button">Learn more</button>
        </div>
    )
}
export default Card