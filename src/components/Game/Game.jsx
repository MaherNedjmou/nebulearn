import React from 'react'
import { CgController } from "react-icons/cg";
import './Game.css'

const Game = () => {
    return (
        <div className='game'>

            <div className='game-header'>
                <div className="play-icon">
                    <CgController />
                </div>
                <p>game title</p>
            </div>

            {/* <div className='lesson-content'>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo recusandae rerum dolorum, ipsa cumque ipsum minima, animi natus nihil laudantium amet obcaecati, labore atque mollitia eligendi nobis reiciendis! Quisquam, reiciendis.</p>
            </div> */}

        </div>
    )
}

export default Game