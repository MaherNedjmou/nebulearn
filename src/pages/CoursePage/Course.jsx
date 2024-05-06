import React, { useState } from 'react';
import { Link, useParams} from 'react-router-dom';
import { TfiBackLeft } from "react-icons/tfi";
import Feedback from '../Feedback/Feedback';
import LessonsAndGames from '../LessonsAndGames/LessonsAndGames';
import OneStat from '../OneStat/OneStat'
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import './Course.css';
import axiosInstance from '../../utils/axiosInstance';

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
    const { id } = useParams();

    const handleButtonClick = (contentType) => {
        setActiveContent(contentType);
    };

    // const handleEnroll = async () => {
    //     await axiosInstance.post(`course/selection`, { course_ids: [id] });
    //     alert('Enrolled successfully!');
    // };

    const getUserRole = async () => {
        try {
            const response = await axiosInstance.get('role/');
            console.log(response.data.role);
            return response.data.role;
            
        } catch (error) {
            console.error('Error fetching user role:', error);
            throw new Error('Failed to fetch user role');
        }
    };
    
    const handleEnroll = async () => {
        try {
            const userType = await getUserRole();
            let endpoint;

            if (userType === 'teacher') {
                endpoint = 'course/select';
            } else {
                endpoint = 'course/selection';
            }
    
            await axiosInstance.post(endpoint, { course_ids: [id] });
            alert('Enrolled successfully!');
        } catch (error) {
            console.error('Error enrolling:', error);
            alert('Failed to enroll in the course');
        }
    };

    const [userRole] = useState("teacher");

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
                        <Link className="enroll-btn" onClick={handleEnroll}> 
                            {userRole === 'student' ? 'Enroll': 'Adopt'} <MdOutlineKeyboardDoubleArrowRight />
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
                    { userRole === 'student' && <button
                        className={`content-btn ${activeContent === 'feedback' ? 'active' : ''}`}
                        onClick={() => handleButtonClick('feedback')}
                    >
                        Feedback
                    </button>}

                    {userRole === 'teacher' && <button
                        className={`content-btn ${activeContent === 'stats' ? 'active' : ''}`}
                        onClick={() => handleButtonClick('stats')}
                    >
                        Statistics
                    </button>}
                </div>
            </div>

            <div className='course-container'>
                {activeContent === 'lessons' && <LessonsAndGames content={COURSE_DATA.content}/>} 
                {activeContent === 'feedback' && <Feedback content={COURSE_DATA.feedback}/>} 
                {activeContent === 'stats' && <OneStat content={COURSE_DATA.stats}/>} 
            </div>
        </div>
    );
};

export default Course;








// import React, { useState, useEffect } from 'react';
// import { Link, useParams } from 'react-router-dom';
// import { TfiBackLeft } from "react-icons/tfi";
// import OneStat from '../OneStat/OneStat';
// import Feedback from '../Feedback/Feedback';
// import LessonsAndGames from '../LessonsAndGames/LessonsAndGames';
// import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
// import './Course.css';
// import axios from 'axios';
// import axiosInstance from '../../utils/axiosInstance';

// const COURSE_DATA = {
//     feedback: [
//       { name: "User 1", feedback: "Great course! Easy to understand." },
//       { name: "User 2", feedback: "I found the lessons very helpful." },
//     ],
//   };

// const Course = () => {
//     const [course, setCourse] = useState();
//     const [content, setContent] = useState([]);
//     const [userRole, setUserRole] = useState('');
//     const [activeContent, setActiveContent] = useState('lessons');
//     const { id } = useParams();

//     useEffect(() => {
//         getCourseDetails();
//         getUserRole();
//         loadContent();
//     }, [activeContent,id]);
            
//     async function getCourseDetails() {
//         const result = await axios.get(`http://127.0.0.1:8000/courses/get_course/${id}`);
//         setCourse(result.data);
//     }

//     const handleButtonClick = (contentType) => {
//         setActiveContent(contentType);
//     };

//     const loadContent = async () => {
//         try {
//             const response = await axios.get(`http://127.0.0.1:8000/courses/get_course/${id}/get_all_content`);
//             setContent(response.data);
//             console.log(response.data);
//         } catch (error) {
//             console.error('Error fetching lessons:', error);
//         }
//     };

//     // const handleEnroll = async () => {
//     //     await axiosInstance.post(`course/selection`, { course_ids: [id] });
//     //     alert('Enrolled successfully!');
//     // };

//     const getUserRole = async () => {
//         try {
//             const response = await axiosInstance.get('role');
//             setUserRole(response.data.role);
//         } catch (error) {
//             console.error('Error fetching user role:', error);
//             throw new Error('Failed to fetch user role');
//         }
//     };

//     const handleEnroll =  async() => {
//         try {
//             let endpoint;
//             if (userRole === 'teacher') {
//                 endpoint = 'adopt/course';
//             } else {
//                 endpoint = 'enroll/course';
//             }

//             await axiosInstance.post(endpoint, { course_ids: [id] });
//             alert('Enrolled successfully!');
//         } catch (error) {
//             console.error('Error enrolling:', error);
//             alert('Failed to enroll in the course');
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
//                                 <Link className="enroll-btn" onClick={handleEnroll}> 
//                                     {userRole === 'student' ? 'Enroll': 'Adopt'} <MdOutlineKeyboardDoubleArrowRight />
//                                 </Link>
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

//                     { userRole === 'student' && <button
//                         className={`content-btn ${activeContent === 'feedback' ? 'active' : ''}`}
//                         onClick={() => handleButtonClick('feedback')}
//                     >
//                         Feedback
//                     </button>}

//                     {userRole === 'teacher' && <button
//                         className={`content-btn ${activeContent === 'stats' ? 'active' : ''}`}
//                         onClick={() => handleButtonClick('stats')}
//                     >
//                         Statistics
//                     </button>}
//                 </div>
//             </div>

//             <div className='course-container'>
//                 {activeContent === 'lessons' && <LessonsAndGames content={content}/>} 
//                 {activeContent === 'feedback' && <Feedback content={COURSE_DATA.feedback}/>} 
//                 {activeContent === 'stats' && <OneStat content={COURSE_DATA.stats}/>} 
//             </div>
//         </div>
//     );
// };

// export default Course;
