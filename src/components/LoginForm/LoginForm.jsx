import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import axios from 'axios'
import * as yup from 'yup'
import './LoginForm.css'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const schema = yup.object().shape({
    username: yup.string().required('Username is required'),
    password: yup.string().required('Wrong password'),
})
const LoginForm = () => {
    let navigate = useNavigate()

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    })
    const [visible, setVisible] = useState(false)
    
    const onSubmit = async (data)=>{
        const response = await axios.post('http://127.0.0.1:8000/users/multi/login', data)
        if (response.status === 200) {
            localStorage.setItem('username', JSON.stringify(response.data.username))
            localStorage.setItem('access', JSON.stringify(response.data.access_token))
            localStorage.setItem('refresh', JSON.stringify(response.data.refresh_token))
            navigate('/dashboard')
            location.reload()
            toast.success('Login successful')
        } else {
            toast.error('Username or Paswword is wrong');
        }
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
                    <input type={visible ? 'text' : 'password'} autoComplete='off'
                    className='field' name="password" placeholder='Password' {...register('password')}/>
                    <div className='eye' onClick={() => setVisible(!visible)}>
                        {visible ? <i className='bx bxs-show'></i> : <i className='bx bxs-hide'></i>} 
                    </div>
                </div>
                <p className='error'>{errors.password?.message}</p>

                <button type='submit' className='login-btn'>Log In</button>

                <div className="register-link">
                    <p>Don't have an account? <Link to={'/signup'}>Sign Up</Link></p>
                </div>
            </form>
            <Link className='take-me-home' to={'/'} >
                <i className='bx bxs-home'></i>
                <span className="tooltip">Home</span>
            </Link>
        </div>
    )
}

export default LoginForm