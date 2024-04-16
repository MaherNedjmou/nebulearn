import React from 'react'
import LoginForm from '../../components/LoginForm/LoginForm'
import { Stars } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import './Login.css'
import { Link } from 'react-router-dom'
const Login = () => {
    return (
        <div className="login-page">
            <LoginForm/>
            <Link className='Take-me-home' href='' style={{ color:'white'}} >
                Home
            </Link>
            <div className='canvas-container'>
                <Canvas>
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                </Canvas>
            </div>
        </div>    
    )
}

export default Login