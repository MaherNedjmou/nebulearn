import SignUp from './pages/SignUp/SignUp'
import Login from './pages/Login/Login'
import OTP from './pages/OTP/OTP'
import Home from './pages/Home/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

const App = () => {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/signup" element={<SignUp/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/otp" element={<OTP/>}/>
                </Routes>
            </div>
        </Router>
    )
}

export default App