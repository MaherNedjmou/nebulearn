import React, { useState, useEffect } from 'react'
import { Link,  useParams } from 'react-router-dom'
import './Course.css'

const Course = () => {
    
    return (
        <div className='course-page'>
            <div className='course-header'>
                <Link to={'/dashboard/courses'}>Go back</Link>

                <div className="course-def">
                    <img className='course-pic' src="https://images.pexels.com/photos/1624484/pexels-photo-1624484.jpeg?" />

                    <div className="course-info">
                        <h1>Introduction to Java</h1>
                        <p>Learn the basics of Java programming language</p>
                        <p>Difficulty: Easy</p>
                    </div>
                </div>
            </div>
            
            <div className='course-container'>
                <div className="content-btns">
                    <button className="content-btn">Lessons & Games</button>
                    <button className="content-btn">Feedback</button>
                </div>
                <div className='course-content'>
                    
                </div>
            </div>
        </div>
    )
}

export default Course