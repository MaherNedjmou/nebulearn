import React from 'react'
import './MyCourses.css'
import CourseCard from '../../components/CourseCard/CourseCard'
import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg'

const MyCourses = () => {
    return (
        <div className='courses'>
        <ParticlesComponent/>
        <div className='card-container'>
            <CourseCard />
            <CourseCard />
            <CourseCard />
            <CourseCard />
            <CourseCard />
        </div>
    </div>
    )
}

export default MyCourses