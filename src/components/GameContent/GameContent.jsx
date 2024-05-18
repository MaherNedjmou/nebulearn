import './GameContent.css'

const GameContent = ({ content ,score, onClose, onComplete}) => {
  return (
    <div className='game-content'>
      <iframe src={content}/>
      {sessionStorage.getItem(score)>= 50 ? <button onClick={()=>{onClose(); onComplete()}}>Unlock next</button>: ""}      
    </div>
  )
}

export default GameContent