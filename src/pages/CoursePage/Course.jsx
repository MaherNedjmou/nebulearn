import React, { useState } from 'react';
import { Link, useParams} from 'react-router-dom';
import { TfiBackLeft } from "react-icons/tfi";
import Feedback from '../Feedback/Feedback';
import LessonsAndGames from '../LessonsAndGames/LessonsAndGames';
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import './Course.css';

const COURSE_DATA = {
    id: 1,
    title: "Introduction to Java",
    description: "Learn the basics of Java programming language",
    difficulty: "Intermediate",
    cover: "https://images.pexels.com/photos/1624484/pexels-photo-1624484.jpeg",
    content: [
        { id: 1, type: 'lesson', title: "Lesson 1", content: "Mock lesson content..." },
        { id: 2, type: 'game', title: "Game 1", isActive: true, content: "Mock game content..." },
    ],
    feedback: [
        { name: "User 1", feedback: "Great course! Easy to understand." },
        { name: "User 2", feedback: "I found the lessons very helpful." },
    ],
};

const Course = () => {
    const [activeContent, setActiveContent] = useState('lessons');
    // const { id } = useParams();

    const handleButtonClick = (contentType) => {
        setActiveContent(contentType);
    };

    return (
        <div className='course-page'>
            <div className='course-header'>
                <Link className="back-btn" to={`/dashboard/courses`}>
                    <TfiBackLeft />
                    <span>Return</span>
                </Link>

                <div className="course-def">
                    <img className='course-pic' src={COURSE_DATA.cover} />
                    <div className="course-info">
                        <h1>{COURSE_DATA.title}</h1>
                        <p>{COURSE_DATA.description}</p>
                        <p>Difficulty: {COURSE_DATA.difficulty}</p>
                        <Link className="enroll-btn" > 
                            Enroll <MdOutlineKeyboardDoubleArrowRight />
                        </Link>
                    </div>
                </div>

                <div className="content-btns">
                    <button
                        className={`content-btn ${activeContent === 'lessons' ? 'active' : ''}`}
                        onClick={() => handleButtonClick('lessons')}
                    >
                        Lessons & Games
                    </button>
                    <button
                        className={`content-btn ${activeContent === 'feedback' ? 'active' : ''}`}
                        onClick={() => handleButtonClick('feedback')}
                    >
                        Feedback
                    </button>
                </div>
            </div>

            <div className='course-container'>
                {activeContent === 'lessons' && <LessonsAndGames content={COURSE_DATA.content}/>} 
                {activeContent === 'feedback' && <Feedback content={COURSE_DATA.feedback}/>} 
            </div>
        </div>
    );
};

export default Course;



// import React, { useState, useEffect } from 'react';
// import { Link, useParams} from 'react-router-dom';
// import { TfiBackLeft } from "react-icons/tfi";
// import Feedback from '../Feedback/Feedback';
// import LessonsAndGames from '../LessonsAndGames/LessonsAndGames';
// import './Course.css';
// import axios from 'axios';

// const COURSE_DATA = {
//     feedback: [
//       { name: "User 1", feedback: "Great course! Easy to understand." },
//       { name: "User 2", feedback: "I found the lessons very helpful." },
//     ],
//   };

// const Course = () => {
//     const [course, setCourse] = useState();
//     const [lessons, setLessons] = useState([]);
//     const [activeContent, setActiveContent] = useState('lessons');
//     const { id } = useParams();

//     useEffect(() => {
//         Load();
//     }, [id]);
            
//     async function Load() {
//         const result = await axios.get(`http://127.0.0.1:8000/courses/get_course/${id}`);
//         setCourse(result.data);
//     }

//     const handleButtonClick = (contentType) => {
//         setActiveContent(contentType);
//     };
    
//     useEffect(() => {
//         if (activeContent === 'lessons') {
//             loadLessons();
//         }
//     }, [activeContent, id]);

//     const loadLessons = async () => {
//         try {
//             const response = await axios.get(`http://127.0.0.1:8000/courses/get_course/${id}/get_all_lessons`);
//             setLessons(response.data);
//         } catch (error) {
//             console.error('Error fetching lessons:', error);
//         }
//     };

//     return (
//         <div className='course-page'>
//             <div className='course-header'>
//                 <Link className="back-btn" to={`/dashboard/courses`}>
//                     <TfiBackLeft />
//                     <span>Return</span>
//                 </Link>

//                 <div className="course-def">
//                     <img className='course-pic' src={course? course.image : ''} />
//                     <div className="course-info">
//                         {course && (
//                             <>
//                                 <h1>{course.title}</h1>
//                                 <p>{course.description}</p>
//                                 <p>Difficulty: {course.difficulty}</p>
//                             </>
//                         )}
//                     </div>
//                 </div>

//                 <div className="content-btns">
//                     <button
//                         className={`content-btn ${activeContent === 'lessons' ? 'active' : ''}`}
//                         onClick={() => handleButtonClick('lessons')}
//                     >
//                         Lessons & Games
//                     </button>
//                     <button
//                         className={`content-btn ${activeContent === 'feedback' ? 'active' : ''}`}
//                         onClick={() => handleButtonClick('feedback')}
//                     >
//                         Feedback
//                     </button>
//                 </div>
//             </div>

//             <div className='course-container'>
//                 {activeContent === 'lessons' && <LessonsAndGames lessons={lessons}/>} 
//                 {activeContent === 'feedback' && <Feedback content={COURSE_DATA.feedback}/>} 
//             </div>
//         </div>
//     );
// };

// export default Course;
