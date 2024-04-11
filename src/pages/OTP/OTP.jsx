import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import './OTP.css'
import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const schema = yup.object().shape({
    otp: yup.string().required('OTP is required').matches(/^\d{6}$/, 'OTP must be 6 numbers')
})

const OTP = () => {
    let navigate = useNavigate()

    const { handleSubmit, register, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    })

    const onSubmit=async(data)=>{
        const response = await axios.post('http://127.0.0.1:8000/users/multi/verify/otp', data)
        if(response.status === 200){
            localStorage.setItem('access', JSON.stringify(response.data.access_token))
            localStorage.setItem('refresh', JSON.stringify(response.data.refresh_token))
            navigate('/')
            // toast.success(response.data.message)
        }
    }

    return (
        <div className='otp-container'>
            <form className='otp-form' onSubmit={handleSubmit(onSubmit)}>
                <p className='otp-text'>
                    <i className='bx bxs-hand-right'></i>
                    Check your email for the OTP code..
                </p>
                    <i className='bx bxs-hand-right'></i>
                    Check your email for the OTP code..</p>
                <input
                    type="text"
                    placeholder="Enter OTP"
                    autoComplete='off'
                    {...register('otp')}
                />
                {errors.otp && <p className="error">{errors.otp.message}</p>}
                <button type='submit'>Submit</button>
            </form>
            <div className='canvas-container'>
                <Canvas>
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                </Canvas>
            </div>
        </div>
    )
}

export default OTP