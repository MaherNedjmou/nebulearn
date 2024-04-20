import React, { useState } from 'react'
import SignUpStudent from '../../components/SignUpForms/SignUpStudent'
import SignUpTeacher from '../../components/SignUpForms/SignUpTeacher'
import { Stars } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import Lottie from 'lottie-react'
import PClottie from '../../assets/lotties/PClottie.json'
import { motion } from 'framer-motion'
import './SignUp.css'
import { Link } from 'react-router-dom'


const SignUp = () => {
    const [role, setRole] = useState("student")

    return (
        <div className='signup-page'>
            <div className='signup'>
                <Lottie animationData={PClottie} loop={true} style={{width: '', height: '50vh', margin: '0'}} />
                <div className='sign-form'>
                    <h2>Create Your Account</h2>
                    <div className='roles'>
                        <button className={`role-btn ${role === "student" && "clicked"}`} onClick={() => setRole("student")}>Student</button>
                        <button className={`role-btn ${role === "teacher" && "clicked"}`} onClick={() => setRole("teacher")}>Teacher</button>
                    </div>
                    <motion.div
                        className="form-container"
                        key={role}
                        initial={{ opacity: 0, rotateY: role === "student" ? -90 : 90 }}
                        animate={{ opacity: 1, rotateY: 0 }}
                        exit={{ opacity: 0, rotateY: role === "student" ? 90 : -90 }}
                        transition={{ type: 'spring', stiffness: 100, damping: 30}}    
                    >
                        {role === "student" ? <SignUpStudent /> : <SignUpTeacher />}
                    </motion.div>
                    <p className='login-link'>Already have an account?<Link to={'/login'}> Log in</Link></p>
                </div>
                <Link className='take-me-home' to={'/'} >
                    <i className='bx bxs-home'></i>
                    <span className="tooltip">Home</span>
                </Link>
            </div>
            <div className='canvas-container'>
                <Canvas>
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                </Canvas>
            </div>
        </div>
    
    )
}

export default SignUp