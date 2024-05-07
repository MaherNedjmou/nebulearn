import './GameContent.css'

const GameContent = ({ content ,score, onClose, onComplete}) => {
  return (
    <div className='game-content'>
      <iframe src="../../src/Event-rahma/rahma.html"/>
      {sessionStorage.getItem('flappyBirdHighScore')>=2 ? <button onClick={()=>{onClose(); onComplete()}}>Done</button>: "Have a score of 3 or above to complete the game"}
    </div>
  )
}

export default GameContent