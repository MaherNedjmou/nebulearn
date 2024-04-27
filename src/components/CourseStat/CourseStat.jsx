import React from 'react'
import './CourseStat.css'
const CourseStat = () => {
  return (
    <div className='course-stat' style={{background:'url("https://picsum.photos/500/180") no-repeat center/cover '}}>  {/* URL of the course cover */}
      <h2>Course Name</h2>
      <h3>Nbr students enrolled</h3>
    </div>
  )
}

export default CourseStat