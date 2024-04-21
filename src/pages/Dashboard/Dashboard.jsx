import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from '../../components/Sidebar/Sidebar'
import CourseManagement from '../CourseManagement/CourseManagement'

const Dashboard = () => {
    return (
        <div>
            <Sidebar/>
            <Routes>
                <Route path="/course-management" element={<CourseManagement />} />
            </Routes>
        </div>
    )
}

export default Dashboard