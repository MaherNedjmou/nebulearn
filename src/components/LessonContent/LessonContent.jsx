import './LessonContent.css'

const LessonContent = ({ content, onClose }) => {
  return (
    <div className='lesson-content'>
      LESSON CONTENT
      <button onClick={onClose}>Done</button>
    </div>
  )
}

export default LessonContent