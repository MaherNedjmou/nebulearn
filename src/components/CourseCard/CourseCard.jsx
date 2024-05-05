import { useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { Link, useNavigate } from 'react-router-dom'; 
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import './CourseCard.css';

const CourseCard = ({ title, cover, description, enrolled, id }) => {
    const navigate = useNavigate(); 
    const handleClick = () => {
        navigate(`/courses/${id}`); 
    };

    const handleClickLink = async () => {
        // Enroll the user in the course (API call or update local state)
        //const enrolled = await enrollInCourse(id); 
        navigate(`/courses/${id}`); 
    };

    const [userRole] = useState('student');

    return (
        <Tilt glareEnable={true} tiltMaxAngleX={20} 
            tiltMaxAngleY={20} perspective={1000} 
            glareColor={"var(--cyber-mauve)"} glareMaxOpacity={0.3} 
            glareBorderRadius="20px" tiltReverse={true}>
            <div className="course-card"> 
                <span onClick={handleClick}>{title}</span>
                <img src={cover}/>
                <span>{description}</span>
                {userRole === 'student' && <Link className="btn-enroll" {...{onClick: handleClickLink}}> 
                    {enrolled ? 'Continue' : 'Enroll '} {!enrolled && <MdOutlineKeyboardDoubleArrowRight />}
                </Link>}
                {userRole === 'teacher' && <Link className="btn-enroll" {...{onClick: handleClickLink}}> 
                    {enrolled ? 'view' : 'Adopt '} {!enrolled && <MdOutlineKeyboardDoubleArrowRight />}
                </Link>}
            </div>
        </Tilt>
    );
};

export default CourseCard;
