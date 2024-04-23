import React from 'react'
import './Game.css'

const Game = ({ gameId,gameTitle, content}) => {
    return (
        <div className="game">
            <h2>Game: {gameTitle}</h2>
            <p>{content}</p>
        </div>
    )
}

export default Game