import './GameContent.css'

const GameContent = ({ id, content ,score, onClose, onComplete}) => {
  return (
    <div className='game-content'>
      <iframe src={content}/>
      { <button onClick={()=>{onClose(); onComplete()}}>Unlock next</button>}      
    </div>
  )
}

export default GameContent