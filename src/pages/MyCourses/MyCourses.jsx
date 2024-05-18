import React, { useEffect, useState } from 'react'
import './MyCourses.css'
import CourseCard from '../../components/CourseCard/CourseCard'
import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg'
import axiosInstance from '../../utils/axiosInstance'

const MyCourses = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        Load();
    }, []);
    
    async function Load() {
        const result = await axiosInstance.get("student/courses/");
        setCourses(result.data);
    }

    return (
        <div className='courses'>
            <ParticlesComponent/>
            <h1>My Courses</h1>
            <div className='card-container'>
                {courses.map((course) => (
                    <CourseCard
                        key={course.id}
                        id={course.id}
                        title={course.title}
                        description={course.description}
                        cover={course.image}
                    />
                ))}
            </div>
        </div>
    )
    // return (
    //     <div className='courses'>
    //     <ParticlesComponent/>
    //     <div className='card-container'>
    //         <CourseCard />
    //         <CourseCard />
    //         <CourseCard />
    //         <CourseCard />
    //         <CourseCard />
    //     </div>
    // </div>
    // )
}

export default MyCourses