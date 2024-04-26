import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import SignUp from './pages/SignUp/SignUp'
import Login from './pages/Login/Login'
import OTP from './pages/OTP/OTP'
import Home from './pages/Home/Home'
import Dashboard from './pages/Dashboard/Dashboard'
import Course from './pages/CoursePage/Course'
import Courses from './pages/Courses/Courses'
import Statistics from './pages/Statistics/Statistics'

const App = () => {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/signup" element={<SignUp/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/otp" element={<OTP/>}/>
                    <Route path="/dashboard/*" element={<Dashboard/>}/>
                    <Route path="/course-management" element={<Dashboard/>}/>
                    <Route path="/courses/:id" element={<Course/>}/>
                    <Route path="/courses" element={<Courses/>}/>
                </Routes>
            </div>
        </Router>
    )
}

export default App