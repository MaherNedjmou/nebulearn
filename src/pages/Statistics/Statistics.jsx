// import React from 'react'
// import './Statistics.css'
// import ScoreCard from '../../components/ScoreCard/ScoreCard'
// import CourseStat from '../../components/CourseStat/CourseStat'
// import PieChartCompo from '../../components/PieChartCompo/PieChartCompo'
// import LineChartCompo from '../../components/LineChartCompo/LineChartCompo'
// import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg'
// const Statistics = () => {
//     const course_data = [
//         {
//             title: 'HTML',
//             num_students: 200,
//             cover: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
//         },
//         {
//             title: 'CSS',
//             num_students: 300,
//             cover: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
//         },
//         {
//             title: 'Javascript',
//             num_students: 400,
//             cover: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
//         },
//         {
//             title: 'React',
//             num_students: 500,
//             cover: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
//         }
//     ]

//     return (
//         <div className='statistics'>
//             <ParticlesComponent/>
//             <div className="upper-section">
//                 <div className="left-side">
//                     <div className="nbr-students">
//                         <div className="reg-students">
//                             <h2>Registered Students</h2>
//                             <h1 className='colored-span'>500</h1>
//                         </div>
//                         <div className="act-students"> 
//                             <h2>Active Students</h2>
//                             <h1 className='colored-span'>300</h1>
//                         </div>
//                     </div>
//                     <div className="high-scores">
//                         <div className='left'>

//                             <h2>Highest Scores</h2>
//                             <ScoreCard/>
//                             <ScoreCard/>
//                             <ScoreCard/>
//                         </div>
//                         <div className='right'>
//                             <h1>Average Score</h1>
//                             <h1 className='colored-span'>2004</h1>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="right-side">
//                     <h1>Top Courses</h1>
//                         {course_data.map((course) => (
//                         <CourseStat key={course.name} {...course} />
//                     ))}
//                 </div>

//             </div>

//             <div className="lower-section">
//                 <PieChartCompo/>
//                 <LineChartCompo/>
//             </div>
//         </div>
//     )
// }

// export default Statistics






import React, { useState, useEffect } from 'react';
import './Statistics.css';
import ScoreCard from '../../components/ScoreCard/ScoreCard';
import CourseStat from '../../components/CourseStat/CourseStat';
import PieChartCompo from '../../components/PieChartCompo/PieChartCompo';
import LineChartCompo from '../../components/LineChartCompo/LineChartCompo';
import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg';
import axiosInstance from '../../utils/axiosInstance';

const Statistics = () => {
    const [stats, setStats] = useState({});
    const [courses, setCourses] = useState([]);
    const [scores, setScores] = useState([]);
    const [mScore, setMScore] = useState('');

    useEffect(() => {
        register_active();
        enrolled_courses();
        top_scores();
        average_score();
    }, []);
          
    async function register_active() {
        const response = await axiosInstance.get('students-stats');
        setStats(response.data);
    }

    async function enrolled_courses() {
        const response = await axiosInstance.get('most-enrolled-courses');
        setCourses(response.data);
        console.log(response.data)
    }
    async function top_scores() {
        const response = await axiosInstance.get('top-scores');
        setScores(response.data);
    }

    async function average_score() {
        const response = await axiosInstance.get('average-score');
        setMScore(response.data);
    }

    return (
        <div className='statistics'>
            <ParticlesComponent/>
            <div className="upper-section">
                <div className="left-side">
                    <div className="nbr-students">
                        <div className="reg-students">
                            <h2>Registered Students</h2>
                            <h1 className='colored-span'>{stats ? stats.registered_students : 'Loading...'}</h1>
                        </div>
                        <div className="act-students"> 
                            <h2>Active Students</h2>
                            <h1 className='colored-span'>{stats ? stats.active_students : 'Loading...'}</h1>
                        </div>
                    </div>
                    <div className="high-scores">
                        <div className='left'>
                            <h2>Highest Scores</h2>
                            {scores? scores.map((scores, index) => (
                                <ScoreCard key={index} score={scores.score} name={scores.student_name} level={scores.level} />
                            )) : 'Loading...'}
                        </div>
                        <div className='right'>
                            <h1>Average Score</h1>
                            <h1 className='colored-span'>{mScore.average_score}</h1>
                        </div>
                    </div>
                </div>
                <div className="right-side">
                    <h1>Top Courses</h1>
                    {courses ? courses.map((course, index) => (
                        <CourseStat key={index} title={course.name} num_students={course.student_count} cover={course.image}/>
                    )) : 'Loading...'}
                </div>
            </div>
            <div className="lower-section">
                <PieChartCompo/>
                <LineChartCompo/>
            </div>
        </div>
    );
}

export default Statistics;