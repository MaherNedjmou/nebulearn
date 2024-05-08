import { useState } from 'react'
import './OneStat.css'
import BarChartCompo from '../../components/BarChartCompo/BarChartCompo'
import ScoreOne from '../../components/ScoreOne/ScoreOne'
const OneStat = () => {
  const levels= ["Bachelor1", "Bachelor2", "Bachelor3", "Master1", "Master2"]
  const [selectedLevel, setSelectedLevel] = useState(levels[0]);
  function handleLevelChange(event) {
    setSelectedLevel(event.target.value);
  }
  return (
    <div className='one-stat'>
      <div className='charts-stat'>
        <div className='total-students'>
          <h2>Total students of this course </h2>
          <h1 className='colored-span'>41</h1>
        </div>
        <BarChartCompo/>
      </div>
      <div className='course-score'>
        <h2>Level:
          <select name="level" value={selectedLevel} onChange={(e) => setSelectedLevel(e.target.value)} className="" id="">
            {levels.map((level, index) => (
              <option key={index} value={level}>{level}</option>
            ))}
          </select>
        </h2>
        <ScoreOne/>
        <ScoreOne/>
        <ScoreOne/>
        <ScoreOne/>
      </div>
    </div>
  )
}

export default OneStat








// import { useState, useEffect } from 'react';
// import './OneStat.css';
// import BarChartCompo from '../../components/BarChartCompo/BarChartCompo';
// import ScoreOne from '../../components/ScoreOne/ScoreOne';
// import axiosInstance from '../../utils/axiosInstance';
// import { useParams } from 'react-router-dom';

// const OneStat = () => {
//   const levels = ["Bachelor1", "Bachelor2", "Bachelor3", "Master1", "Master2"];
//   const [selectedLevel, setSelectedLevel] = useState(levels[0]);
//   const [totalStudents, setTotalStudents] = useState(0);
//   const [topScores, setTopScores] = useState([]);

//   const { id } = useParams()

//   useEffect(() => {
//     StudentsCount();
//     fetchTopScores();
//   }, [id, selectedLevel]);

//   const StudentsCount = async () => {
//     try {
//       const response = await axiosInstance.get(`student-count-by-course/${id}/`);
//       setTotalStudents(response.data.total_students);
//     } catch (error) {
//       console.error('Error fetching student data:', error);
//     }
//   };

//   const fetchTopScores = async () => {
//     try {
//       const response = await axiosInstance.get(`top-scores/${id}/${selectedLevel}/`);
//       setTopScores(response.data);
//     } catch (error) {
//       console.error('Error fetching top scores:', error);
//     }
//   };

//   return (
//     <div className='one-stat'>
//       <div className='charts-stat'>
//         <div className='total-students'>
//           <h2>Total students of this course</h2>
//           <h1 className='colored-span'>{totalStudents}</h1>
//         </div>
//         <BarChartCompo />
//       </div>
//       <div className='course-score'>
//         <h2>Level:
//           <select name="level" value={selectedLevel} onChange={(e) => setSelectedLevel(e.target.value)}>
//             {levels.map((level, index) => (
//               <option key={index} value={level}>{level}</option>
//             ))}
//           </select>
//         </h2>
//         {topScores.map((score, index) => (
//           <ScoreOne key={index} {...score} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OneStat;
