import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import Select from 'react-select'
import './SignUpForms.css'

const schema = yup.object().shape({
    firstname: yup.string().required('First name is required'),
    lastname: yup.string().required('Last name is required'),
    institution: yup.string().required('Institution Name is required'),
    email: yup.string().email().matches(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(dz|edu)\b/, 'Enter a valid email (e.g: hjS3x@example.edu)').required(),
    username: yup.string().required('Username is required'),
    password: yup.string().min(8, 'Password must be at least 8 characters').required(),
    confirmPassword: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match'),
})

const SignUpTeacher = () => {

    const { register, handleSubmit, formState: { errors }, control } = useForm({
        resolver: yupResolver(schema),
    })
    const [visible, setVisible] = useState(false)

    const onSubmit = (data) => {
        console.log(data)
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
                <input type="text" className='field' name="firstname" placeholder='First Name' {...register('firstname')}/>
                <p className='error'>{errors.firstname?.message}</p>

                <input type="text" className='field' name="lastname" placeholder='Last Name' {...register('lastname')}/>
                <p className='error'>{errors.lastname?.message}</p>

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