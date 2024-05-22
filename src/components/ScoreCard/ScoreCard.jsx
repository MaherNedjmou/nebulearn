// import React from 'react'
// import './ScoreCard.css'
// const ScoreCard = () => {
//   return (
//     <div className='score-card'>
//       <div className='profile'>
//         <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" />
//         <div className='profile-info'>
//           <h4>Student Name</h4>
//           <h4>Level</h4>
//         </div>
//       </div>
//       <div className='score'>
//         <h4>Score</h4>
//         <h3>100</h3>
//       </div>
//     </div>
//   )
// }

// export default ScoreCard












import React from 'react'
import './ScoreCard.css'
const ScoreCard = ({name, level, score}) => {
  return (
    <div className='score-card'>
      <div className='profile'>
        <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" />
        <div className='profile-info'>
          <h4>{name}</h4>
          <h4>{level}</h4>
        </div>
      </div>
      <div className='score'>
        <h4>Score</h4>
        <h3>{score}</h3>
      </div>
    </div>
  )
}

export default ScoreCard