import React, { useState, useEffect } from 'react'
import { Link,  useParams } from 'react-router-dom'
import './Course.css'

const Course = () => {
    
    return (
        <div className='course-page'>
            <div className='course-header'>
                <Link className='btn-back' to={'/dashboard/courses'}>Go back</Link>

                <div className="course-def">

                    <div className="course-pic">
                        <img src="" />
                    </div>

                    <div className="course-info">
                        <h1>Course Title</h1>
                        <p>Course Description</p>
                        <p>difficulty</p>
                    </div>

                </div>
            </div>
            
            <div className='course-container'>
                <div className="content-btns">
                    <button className="content-btn">Lessons & Games</button>
                    <button className="content-btn">Feedback</button>
                </div>

            </div>
        </div>
    )
}

export default Course