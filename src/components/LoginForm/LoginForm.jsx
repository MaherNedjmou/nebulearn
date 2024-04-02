import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import './LoginForm.css'

const schema = yup.object().shape({
    username: yup.string().required('Username is required'),
    password: yup.string().required('Wrong password'),
})
const LoginForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    })

    const onSubmit = (data) => {
        console.log(data)
    }
    
    return (
        <div className='inputs-login'>
            <h1>Log In</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className='input-box'>
                    <input type="text" className='field' name="username" placeholder='Username' {...register('username')}/>
                    <i className='bx bxs-user'></i>
                </div>
                <p className='error'>{errors.username?.message}</p>

                <div className='input-box'>
                    <input type="password" className='field' name="password" placeholder='Password' {...register('password')}/>
                    <i className='bx bxs-lock-alt'></i>
                </div>
                <p className='error'>{errors.password?.message}</p>

                <button type='submit' className='login-btn'>Log In</button>

                <div className="register-link">
                    <p>Don't have an account? <a href="/">Sign Up</a></p>
                </div>
            </form>
        </div>
    )
}

export default LoginForm