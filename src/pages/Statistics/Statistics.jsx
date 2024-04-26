import React from 'react'
import './Statistics.css'
import ScoreCard from '../../components/ScoreCard/ScoreCard'
import CourseStat from '../../components/CourseStat/CourseStat'
import PieChartCompo from '../../components/PieChartCompo/PieChartCompo'
import LineChartCompo from '../../components/LineChartCompo/LineChartCompo'

const Statistics = () => {
    return (
        <div className='statistics'>
            <div className="upper-section">

                <div className="left-side">
                    <div className="nbr-students">
                        <div className="reg-students">
                            <h3>Registered Students</h3>
                            <h1>500</h1>
                        </div>
                        <div className="act-students"> 
                            <h3>Active Students</h3>
                            <h1>300</h1>
                        </div>
                    </div>
                    <div className="high-scores">
                        <div className='left'>
                            <h3>Highest Scores</h3>
                            <ScoreCard/>
                            <ScoreCard/>
                            <ScoreCard/>
                        </div>
                        <div className='right'>
                            <h3>average Score</h3>
                            <h1>2004</h1>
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
                <div className="pie-chart-stat">
                    <PieChartCompo/>
                </div>

                <div className="line-chart-stat">  
                    <LineChartCompo/>
                </div>
            </div>
        </div>
    )
}

export default Statistics