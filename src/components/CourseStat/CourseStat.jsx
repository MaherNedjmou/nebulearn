import React from 'react'
import './CourseStat.css'
const CourseStat = ({name, num_students}) => {
  return (
    <div className='course-stat' style={{background:'url("https://picsum.photos/500/180") no-repeat center/cover '}}>  {/* URL of the course cover */}
      <h2>{name}</h2>
      <h3>Nbr students enrolled: {num_students}</h3>
    </div>
  )
}

export default CourseStat