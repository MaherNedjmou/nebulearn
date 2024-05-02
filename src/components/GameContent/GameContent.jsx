import './GameContent.css'

const GameContent = ({ content , onClose}) => {
  return (
    <div className='game-content'>
      GAME CONTENT
      <button onClick={onClose}>Close</button>
    </div>
  )
}

export default GameContent