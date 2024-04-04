import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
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
