import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import axios from 'axios';
import './OTP.css'

const schema = yup.object().shape({
    otp: yup.string().required('OTP is required').matches(/^\d{6}$/, 'OTP must be 6 numbers')
})

const OTP = () => {
    const { handleSubmit, register, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    })

    const onSubmit=async(data)=>{
        const response = await axios.post('http://127.0.0.1:8000/users/auth/verify', data)
        if(response.status === 200){
            localStorage.setItem('access', JSON.stringify(response.data.access_token))
            localStorage.setItem('refresh', JSON.stringify(response.data.refresh_token))
            console.log('ok')
            navigate('/')
            // toast.success(response.data.message)
        }
    }

    return (
        <div className='otp-container'>
            <form className='otp-form' onSubmit={handleSubmit(onSubmit)}>
                <input
                    type="text"
                    className="otp-input"
                    placeholder="Enter OTP"
                    {...register('otp')}
                />
                {errors.otp && <p className="error">{errors.otp.message}</p>}
                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default OTP
