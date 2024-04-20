import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import SignUp from './pages/SignUp/SignUp'
import Login from './pages/Login/Login'
import OTP from './pages/OTP/OTP'
import Home from './pages/Home/Home'
import Dashboard from './pages/Dashboard/Dashboard'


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
                </Routes>
            </div>
        </Router>
    )
}

export default App