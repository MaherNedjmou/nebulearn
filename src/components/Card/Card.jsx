import React from "react";
import { useNavigate } from "react-router-dom";
import './Card.css'

function Card({ heading, cover, description, id }){
    let navigate = useNavigate();
    
    const handleClick = () => {
        navigate(`/courses/${id}`); 
    };

    return(
        <div className="card">
            <span>{heading}</span>
            <img src={cover} />
            <span>{description}</span>
            <button className="c-button" {...{onClick: handleClick}}>Learn more</button>
        </div>
    )
}
export default Card