import './LessonContent.css'

const LessonContent = ({ content, onClose, onComplete }) => {
  return (
    <div className='lesson-content'>
      {content}
      <button onClick={()=>{onClose(); onComplete()}}>Done</button>
    </div>
  )
}

export default LessonContent