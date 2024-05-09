import React from 'react'
import './Courses.css'
import CourseCard from '../../components/CourseCard/CourseCard'
import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg'

const Courses = () => {
    const courses = [
        {
            id: 1,
            title: 'Course 1',
            cover: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            description: 'This is the first course',
            enrolled: true
        },
        {
            id: 2,
            title: 'Course 2',
            cover: 'https://images.pexels.com/photos/1624484/pexels-photo-1624484.jpeg?',
            description: 'This is the second course',
            enrolled: false
        },
        {
            id: 3,
            title: 'Course 3',
            description: 'This is the third course',
        },
        {
            id: 4,
            title: 'Course 4',
            description: 'This is the fourth course',
        },
        {
            id: 5,
            title: 'Course 5',
            description: 'This is the fifth course',
        },
        {
            id: 6,
            title: 'Course 6',
            description: 'This is the sixth course',
        }
    ]
    return (
        <div className='courses'>
            <ParticlesComponent/>
            <h1>Courses</h1>
            <div className='card-container'>
                {courses.map((course) => (
                    <CourseCard key={course.id} id={course.id} title={course.title} description={course.description} cover={course.cover} enrolled={course.enrolled}/>
                ))}
            </div>
        </div>
    )
}

export default Courses





// import React, { useEffect, useState } from 'react'
// import './Courses.css'
// import CourseCard from '../../components/CourseCard/CourseCard'
// import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg'
// import axios from 'axios';

// const Courses = () => {
//     const [courses, setCourses] = useState([]);
//     const token = localStorage.getItem('access') ? JSON.parse(localStorage.getItem('access')) : ''

//     useEffect(() => {
//         Load();
//     }, []);
    
//     async function Load() {
//         const result = await axios.get("http://127.0.0.1:8000/courses/get_all_courses",{
//             'Content-type':'application/json',
//             headers:{ 'Authorization': localStorage.getItem('access') ? `Bearer ${token}`: null}});
//         setCourses(result.data);
//     }

//     return (
//         <div className='courses'>
//             <ParticlesComponent/>
//             <h1>Courses</h1>
//             <div className='card-container'>
//                 {courses.map((course) => (
//                     <CourseCard
//                         key={course.id}
//                         id={course.id}
//                         title={course.title}
//                         description={course.description}
//                         cover={course.image}
//                     />
//                 ))}
//             </div>
//         </div>
//     )
// }

// export default Courses