import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import Select from 'react-select'
import { useNavigate } from 'react-router-dom'
import './SignUpForms.css'
import axios from 'axios'
import { toast } from 'react-toastify'

const schema = yup.object().shape({
    first_name: yup.string().required('First name is required'),
    last_name: yup.string().required('Last name is required'),
    institution: yup.string().required('Institution Name is required'),
    level: yup.string().required('Level is required'),
    email: yup.string().email().required().matches(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(dz|edu)\b/, 'Enter a valid email (e.g: hjS3x@example.dz)'),
    username: yup.string().required('Username is required'),
    password: yup.string().min(8, 'Password must be at least 8 characters').required(),
    confirmPassword: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match'),
})
const SignUpStudent = () => {
    let navigate = useNavigate()
    const [submitting, setSubmitting] = useState(false)
    const { register, handleSubmit,formState: { errors }, control } = useForm({
        resolver: yupResolver(schema),
    });
    const [visible, setVisible] = useState(false)

    const defaultProfilePic = 'https://cdn-icons-png.flaticon.com/512/149/149071.png';

    const onSubmit = async (data) => {
        console.log({...data, profile_pic: defaultProfilePic})
        setSubmitting(true);
        try {
            const response = await axios.post('http://127.0.0.1:8000/users/multi/register/student', {...data, profile_pic: defaultProfilePic});
            console.log(response.data);
            if (response.status === 201) {
                localStorage.setItem('user_id', response.data.data.id);
                navigate('/otp');
            }
        } catch (error) {
            if (error.response && error.response.status === 400) {
                toast.error('Enter another username or email');
            } else {
                toast.error('An error occurred. Please try again later.');
            }
        } finally {
            setTimeout(() => {
                setSubmitting(false); 
            }, 2000);
        }
    };

    const levels = [
        { value: 'bachelor1', label: 'Bachelor1' },
        { value: 'bachelor2', label: 'Bachelor2' },
        { value: 'bachelor3', label: 'Bachelor3' },
        { value: 'master1', label: 'Master1' },
        { value: 'master2', label: 'Master2' },
    ];
    
    
    return (
    <div className="inputs-signup">
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text" className='field' name='first_name' placeholder='First Name' {...register('first_name')} />
            <p className='error'>{errors.first_name?.message}</p>

            <input type="text" className='field' name='last_name' placeholder='Last Name' {...register("last_name")} />
            <p className='error'>{errors.last_name?.message}</p>

            <input  type="text" className='field' name='institution' placeholder='Institution' {...register('institution')} />
            <p className='error'>{errors.institution?.message}</p>

            <select className='field' {...register('level')} defaultValue={''}>
                <option value={''} disabled>Select level</option>
                {levels.map(level => (
                    <option key={level.value} value={level.value}>{level.label}</option>
                ))}
            </select>

            <input  type="email" className='field' name='email' placeholder='Instirutional Email' {...register('email')} />
            <p className='error'>{errors.email?.message}</p>

            <input type="text" className='field' name='username' placeholder='Username' {...register('username')} />

            <div className='password-container'>
                <input type={visible ? 'text' : 'password'} autoComplete='off'
                className='field' name='password' placeholder='Password'  {...register('password')}  />
                <div className='eye' onClick={() => setVisible(!visible)}>
                    {visible ? <i className='bx bxs-show'></i> : <i className='bx bxs-hide'></i>} 
                </div>
                
            </div>
            <p className='error'>{errors.password?.message}</p>

            <div className='password-container'>
                <input type={visible ? 'text' : 'password'}  autoComplete='off'
                className='field' name='confirmPassword' placeholder='Confirm Password' {...register('confirmPassword')} />
                <div className='eye' onClick={() => setVisible(!visible)}>
                    {visible ? <i className='bx bxs-show'></i> : <i className='bx bxs-hide'></i>} 
                </div>
            </div>
            <p className='error'>{errors.confirmPassword?.message}</p>

            <input className='signup-btn' type="submit" value={submitting ? "submitting ..." : "Sign Up"} 
                disabled={submitting} style={{ cursor: submitting ? 'not-allowed' : 'pointer' }}/>

            <input type="hidden" name="profile_pic" value="defaultProfilePic" />
        </form>
    </div>
    )
}

export default SignUpStudent