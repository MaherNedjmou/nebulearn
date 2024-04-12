import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import Select from 'react-select'
import { useNavigate } from 'react-router-dom'
import './SignUpForms.css'
import axios from 'axios'

const schema = yup.object().shape({
    first_name: yup.string().required('First name is required'),
    last_name: yup.string().required('Last name is required'),
    institution: yup.string().required('Institution Name is required'),
    email: yup.string().email().matches(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(dz|edu|com)\b/, 'Enter a valid email (e.g: hjS3x@example.edu)').required(),
    username: yup.string().required('Username is required'),
    password: yup.string().min(8, 'Password must be at least 8 characters').required(),
    confirmPassword: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match'),
})

const SignUpTeacher = () => {
    let navigate = useNavigate()

    const { register, handleSubmit, formState: { errors }, control } = useForm({
        resolver: yupResolver(schema),
    })
    const [visible, setVisible] = useState(false)

    const onSubmit = async (data) => {
        const response = await axios.post('http://127.0.0.1:8000/users/multi/signup/teacher', data);
        console.log(response.data);
        if (response.status === 201) {
            navigate('/otp')
            // toast.success(response.data.message)
        }
    }

    const courses = [
        { value: 'course1', label: 'Course1' },
        { value: 'course2', label: 'Course2' },
        { value: 'course3', label: 'Course3' },
        { value: 'course4', label: 'Course4' },
    ];
    
    return (
        <div className='inputs-signup'>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input type="text" className='field' name="firstname" placeholder='First Name' {...register('first_name')}/>
                <p className='error'>{errors.first_name?.message}</p>

                <input type="text" className='field' name="lastname" placeholder='Last Name' {...register('last_name')}/>
                <p className='error'>{errors.last_name?.message}</p>

                <input style={{marginBottom: '1rem'}} type='text' className='field' name="institution" placeholder='Institution' {...register('institution')}/>
                <p className='error'>{errors.institution?.message}</p>

                <Controller name='courses' control={control} 
                    render={({ field }) => <Select {...field} 
                                                options={courses} 
                                                isMulti 
                                                closeMenuOnSelect={false} 
                                                noOptionsMessage={() => 'No courses found'} 
                                                placeholder='Courses (optional)'/> } />

                <input style={{marginTop: '1rem'}} type="email" className='field' name="email" placeholder='Instirutional Email' {...register('email')}/>
                <p className='error'>{errors.email?.message}</p>

                <input type="text" className='field' name="username" placeholder='Username' {...register('username')}/>

                <div className='password-container'>
                    <input type={visible ? "text" : "password"} autoComplete='off'
                    className='field' name="password" placeholder='Password' {...register('password')}/>
                    <div className='eye' onClick={() => setVisible(!visible)}>
                        {visible ? <i className='bx bxs-show'></i> : <i className='bx bxs-hide'></i>} 
                    </div>
                </div>
                <p className='error'>{errors.password?.message}</p>

                <div className='password-container'>
                    <input type={visible ? "text" : "password"} autoComplete='off'
                    className='field' name="confirmPassword" placeholder='Confirm Password' {...register('confirmPassword')}/>
                    <div className='eye' onClick={() => setVisible(!visible)}>
                        {visible ? <i className='bx bxs-show'></i> : <i className='bx bxs-hide'></i>} 
                    </div>
                </div>
                <p className='error'>{errors.confirmPassword?.message}</p>
                
                <input className='signup-btn' type="submit" value="Sign Up"/>
            </form>
        </div>
    )
}

export default SignUpTeacher