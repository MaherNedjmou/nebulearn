import { useState } from 'react';
import './Lesson.css'
import { MdOutlinePlayLesson } from "react-icons/md";
import Modal from 'react-modal'; 
import LessonContent from '../LessonContent/LessonContent';


Modal.setAppElement('#root'); 
const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
        border: 'none',
        width: '90%',
        height: '90%',
        boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
        background: 'var(--cyber-light-gray)'
    },
};

const Lesson = ({content, title, estimatedTime, onClickLesson, onComplete, index}) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);

    const handleClick = () => {
        setIsModalOpen(!isModalOpen);
        onClickLesson && onClickLesson(); 
    };

    const handleLessonCompletion = () => {
        if (!isCompleted) { 
            onComplete(index);
            setIsCompleted(true);
        }
    };

    return (
        <div className='lesson'>
            <div className='lesson-header'>
                <div className="lesson-left">
                    <div className="play-icon" onClick={handleClick}>
                        <MdOutlinePlayLesson />
                    </div>
                    <p>Lesson : {title}</p>
                </div>
                <p style={{ marginRight: '1rem' }}>{estimatedTime}</p>
            </div>
            <Modal
                isOpen={isModalOpen}
                onRequestClose={() => setIsModalOpen(false)}
                style={customStyles}
                contentLabel="Lesson Content"
            >
                <LessonContent content={content} title={title} onClose={() => setIsModalOpen(false)} onComplete={handleLessonCompletion} /> 
            </Modal>
        </div>
    );
};

export default Lesson;








// import { useState } from 'react';
// import './Lesson.css'
// import { MdOutlinePlayLesson } from "react-icons/md";
// import Modal from 'react-modal'; 
// import LessonContent from '../LessonContent/LessonContent';


// Modal.setAppElement('#root'); 
// const customStyles = {
//     content: {
//         top: '50%',
//         left: '50%',
//         right: 'auto',
//         bottom: 'auto',
//         marginRight: '-50%',
//         transform: 'translate(-50%, -50%)',
//         border: 'none',
//         width: '90%',
//         height: '90%',
//         boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
//         background: 'var(--cyber-light-gray)'
//     },
// };

// const Lesson = ({content, title, estimated_duration, onClickLesson, onComplete, index}) => {
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [isCompleted, setIsCompleted] = useState(false);

//     const handleClick = () => {
//         setIsModalOpen(!isModalOpen);
//         onClickLesson && onClickLesson(); 
//     };

//     const handleLessonCompletion = () => {
//         if (!isCompleted) { 
//             onComplete(index);
//             setIsCompleted(true);
//         }
//     };

//     return (
//         <div className='lesson'>
//             <div className='lesson-header'>
//                 <div className="lesson-left">
//                     <div className="play-icon" onClick={handleClick}>
//                         <MdOutlinePlayLesson />
//                     </div>
//                     <p>Lesson : {title}</p>
//                 </div>
//                 <p style={{ marginRight: '1rem' }}>{estimated_duration} min</p>
//             </div>
//             <Modal
//                 isOpen={isModalOpen}
//                 onRequestClose={() => setIsModalOpen(false)}
//                 style={customStyles}
//                 contentLabel="Lesson Content"
//             >
//                 <LessonContent content={content} title={title} onClose={() => setIsModalOpen(false)} onComplete={handleLessonCompletion} /> 
//             </Modal>
//         </div>
//     );
// };

// export default Lesson;
