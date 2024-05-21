import React from 'react'
import './CourseStat.css'
import { Opacity } from '@tsparticles/engine';
const CourseStat = ({title, num_students, cover}) => {

  const backgroundImageStyle = {
    backgroundImage: `url("${cover}")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
  };

  return (
    <div className='course-stat' style={backgroundImageStyle}>  
      <h2>{title}</h2>
      <h3>Nbr students enrolled: {num_students}</h3>
    </div>
  )
}

export default CourseStat