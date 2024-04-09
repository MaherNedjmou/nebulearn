import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import './OTP.css'

const schema = yup.object().shape({
    otp: yup.string().required('OTP is required').matches(/^\d{6}$/, 'OTP must be 6 numbers')
})

const OTP = () => {
    const { handleSubmit, register, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    })

    const onSubmit = (data) => {
        console.log(data) 
    }

    return (
        <div className='otp-container'>
            <form className='otp-form' onSubmit={handleSubmit(onSubmit)}>
                <p className='otp-text'>
                    <i class='bx bxs-hand-right'></i>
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