import React from 'react'
import './Statistics.css'
import ScoreCard from '../../components/ScoreCard/ScoreCard'
import CourseStat from '../../components/CourseStat/CourseStat'
import PieChartCompo from '../../components/PieChartCompo/PieChartCompo'
import LineChartCompo from '../../components/LineChartCompo/LineChartCompo'
import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg'
const Statistics = () => {
    return (
        <div className='statistics'>
            <ParticlesComponent/>
            <div className="upper-section">
                <div className="left-side">
                    <div className="nbr-students">
                        <div className="reg-students">
                            <h2>Registered Students</h2>
                            <h1 className='colored-span'>500</h1>
                        </div>
                        <div className="act-students"> 
                            <h2>Active Students</h2>
                            <h1 className='colored-span'>300</h1>
                        </div>
                    </div>
                    <div className="high-scores">
                        <div className='left'>

                            <h2>Highest Scores</h2>
                            <ScoreCard/>
                            <ScoreCard/>
                            <ScoreCard/>
                        </div>
                        <div className='right'>
                            <h1>Average Score</h1>
                            <h1 className='colored-span'>2004</h1>
                        </div>
                    </div>
                </div>

                <div className="right-side">
                    <h1>Top Courses</h1>
                    <CourseStat/>
                    <CourseStat/>
                    <CourseStat/>
                    <CourseStat/>
                </div>

            </div>

            <div className="lower-section">
                <PieChartCompo/>
                <LineChartCompo/>
            </div>
        </div>
    )
}

export default Statistics