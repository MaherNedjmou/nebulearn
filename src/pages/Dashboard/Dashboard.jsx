import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from '../../components/Sidebar/Sidebar'
import CourseManagement from '../CourseManagement/CourseManagement'
import Courses from '../Courses/Courses'

const Dashboard = () => {
    return (
        <div>
            <Sidebar/>
            <Routes>
                <Route path="/course-management" element={<CourseManagement />} />
                <Route path="/courses" element={<Courses />} />
            </Routes>
        </div>
    )
}

export default Dashboard