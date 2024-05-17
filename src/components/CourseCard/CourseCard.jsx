// import { useState } from 'react';
// import Tilt from 'react-parallax-tilt';
// import { Link, useNavigate } from 'react-router-dom'; 
// import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
// import './CourseCard.css';

// const CourseCard = ({ title, cover, description, enrolled, id }) => {
//     const navigate = useNavigate(); 
//     const handleClick = () => {
//         navigate(`/courses/${id}`); 
//     };

//     const handleClickLink = async () => {
//         // Enroll the user in the course (API call or update local state)
//         //const enrolled = await enrollInCourse(id); 
//         navigate(`/courses/${id}`); 
//     };

//     const [userRole] = useState('student');

//     return (
//         <Tilt glareEnable={true} tiltMaxAngleX={20} 
//             tiltMaxAngleY={20} perspective={1000} 
//             glareColor={"var(--cyber-mauve)"} glareMaxOpacity={0.3} 
//             glareBorderRadius="20px" tiltReverse={true}>
//             <div className="course-card"> 
//                 <span onClick={handleClick}>{title}</span>
//                 <img src={cover}/>
//                 <span>{description}</span>
//                 {userRole === 'student' && <Link className="btn-enroll" {...{onClick: handleClickLink}}> 
//                     {enrolled ? 'Continue' : 'Enroll '} {!enrolled && <MdOutlineKeyboardDoubleArrowRight />}
//                 </Link>}
//                 {userRole === 'teacher' && <Link className="btn-enroll" {...{onClick: handleClickLink}}> 
//                     {enrolled ? 'view' : 'Adopt '} {!enrolled && <MdOutlineKeyboardDoubleArrowRight />}
//                 </Link>}
//             </div>
//         </Tilt>
//     );
// };

// export default CourseCard;











import { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { Link, useNavigate } from 'react-router-dom'; 
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import './CourseCard.css';
import axiosInstance from '../../utils/axiosInstance';

const CourseCard = ({ title, cover, description, id }) => {
    const navigate = useNavigate(); 
    // const [userRole, setUserRole] = useState('');
    // const [enrolled, setEnrolled] = useState(false);
    // const [associated, setAssociated] = useState(false);

    // useEffect(() => {
    //     const getUserRole = async () => {
    //         try {
    //             const responseRole = await axiosInstance.get('role');
    //             setUserRole(responseRole.data.role);
                
    //             let endpoint;
    //             if (responseRole.data.role === 'teacher') {
    //                 endpoint = 'checkAssociation';
    //             } else {
    //                 endpoint = 'checkEnrollment';
    //             }

    //             const responseStatus = await axiosInstance.get(endpoint + `/${id}`);
    //             if (responseRole.data.role !== 'teacher') {
    //                 setEnrolled(responseStatus.data.enrolled);
    //             } else {
    //                 setAssociated(responseStatus.data.associated);
    //             }
    //         } catch (error) {
    //             console.error('Error fetching data:', error);
    //         }
    //     };

    //     getUserRole();
    // }, [id]);

    const handleClick = () => {
        navigate(`/courses/${id}`); 
    };

    // const handleClickLink = async () => {
    //     let endpoint;
    //     if (userRole === 'teacher') {
    //         endpoint = 'adopt/course';
    //     } else {
    //         endpoint = 'enroll/course';
    //     }

    //     await axiosInstance.post(endpoint, { course_ids: [id] });
    //     if (userRole === 'teacher') {
    //         alert('Adopted successfully!');
    //     } else {
    //         alert('Enrolled successfully!');
    //     }

    //     navigate(`/courses/${id}`); 
    // };

    // const [userRole] = useState('student');

    return (
        <Tilt glareEnable={true} tiltMaxAngleX={20} 
            tiltMaxAngleY={20} perspective={1000} 
            glareColor={"var(--cyber-mauve)"} glareMaxOpacity={0.3} 
            glareBorderRadius="20px" tiltReverse={true}>
            <div className="course-card"> 
                <span>{title}</span>
                <img src={cover}/>
                <span>{description}</span>
                <button className="btn-enroll" {...{onClick: handleClick}}> 
                    Learn more  <MdOutlineKeyboardDoubleArrowRight />
                </button>
                {/* {userRole === 'student' && <Link className="btn-enroll" {...{onClick: handleClickLink}}> 
                    {enrolled ? 'Continue' : 'Enroll '} {!enrolled && <MdOutlineKeyboardDoubleArrowRight />}
                </Link>}
                {userRole === 'teacher' && <Link className="btn-enroll" {...{onClick: handleClickLink}}> 
                    {associated ? 'View' : 'Adopt '} {!associated && <MdOutlineKeyboardDoubleArrowRight />}
                </Link>} */}
            </div>
        </Tilt>
    );
};

export default CourseCard;
