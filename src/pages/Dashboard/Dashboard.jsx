import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from '../../components/Sidebar/Sidebar'
import CourseManagement from '../CourseManagement/CourseManagement'
import Courses from '../Courses/Courses'
import Statistics from '../Statistics/Statistics'
import Leaderboard from '../Leaderboard/Leaderboard'
import MyCourses from '../MyCourses/MyCourses'
import Profile from '../ProfilePage/Profile'
import EditProfile from '../EditProfile/EditProfile'
import Loading from '../LoadingPage/Loading'

const Dashboard = () => {
    return (
        <>
            <Sidebar/>
            <Routes>
                <Route path="/course-management" element={<CourseManagement />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/statistics" element={<Statistics />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/my-courses" element={<MyCourses />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/edit-profile" element={<EditProfile />} />
                <Route path="/loading" element={<Loading />} />
            </Routes>
        </>
    )
}

export default Dashboard