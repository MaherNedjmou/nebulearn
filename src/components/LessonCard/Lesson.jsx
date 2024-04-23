import { useState } from 'react'
import './Lesson.css'
const Lesson = ({lessonId, lessonTitle, content}) => {
    // const [isOpen, setIsOpen] = useState(false)
    // const toggleLesson = () => {
    //     setIsOpen(!isOpen)
    // }

    return (
        // <div className='lesson'>
        //     <button className={`lesson-title ${isOpen ? 'open' : ''}`} onClick={toggleLesson}>
        //         Lesson: {lessonTitle}
        //     </button>
        //     {isOpen && (
        //         <div className='lesson-content'>
        //             <pre>{content}</pre>
        //         </div>
        //     )}
        // </div>

        <div className='lesson'>
            <h3>Lesson: {lessonTitle}</h3>
            <p>{content}</p>
        </div>
    )
}

export default Lesson