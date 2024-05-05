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