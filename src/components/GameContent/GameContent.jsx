import './GameContent.css'

const GameContent = ({ content , onClose, onComplete}) => {
  return (
    <div className='game-content'>
      {content}
      <button onClick={()=>{onClose(); onComplete()}}>Done</button>
    </div>
  )
}

export default GameContent