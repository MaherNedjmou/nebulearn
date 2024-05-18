import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './EditProfileForm.css'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
    username: yup.string().required('Username is required'),
    title: yup.string(),
    first_name: yup.string().required('First name is required'),
    last_name: yup.string().required('Last name is required'),
    institution: yup.string().required('Institution Name is required'),
    email: yup.string().email().required().matches(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(dz|edu)\b/, 'Enter a valid email (e.g: hjS3x@example.dz)'),
    password: yup.string().min(8, 'Password must be at least 8 characters').required(),
    confirm_password: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match'),
})

const EditTeacher = () => {
    const navigate = useNavigate();
    const { register, handleSubmit,formState: { errors } } = useForm({
        resolver: yupResolver(schema),
    });

    const [image, setImage] = useState(null);
    const hiddenFileInput = useRef(null);
    const [passwordClicked, setPasswordClicked] = useState(false);

    const handlePasswordClick = () => {
        setPasswordClicked(!passwordClicked);
    };

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        const imgname = event.target.files[0].name;
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => {
            const img = new Image();
            img.src = reader.result;
            img.onload = () => {
                const canvas = document.createElement("canvas");
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(
                    img,
                    img.width/ img.width,
                    img.height / img.height
                );
                canvas.toBlob(
                    (blob) => {
                        const file = new File([blob], imgname, {
                        type: "image/png",
                        lastModified: Date.now(),
                        }); 
                        setImage(file);
                    },
                    "image/jpeg",
                    0.8
                );
            };
        };
    };

    const onSubmit = (data) => {
        console.log(data);
        navigate('/dashboard/profile');
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='edit-profile-form'>
            <div className="box-profile">
                <label htmlFor="image-upload-input" className="image-upload-label">
                    {image ? image.name : "Profile pic"}
                </label>
                <div style={{ cursor: "pointer" }}>
                    {image ? (
                        <img src={URL.createObjectURL(image)} alt="upload image" className="img-display-after" style={{ borderRadius: "50%" }} />
                    ) : (
                        <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="upload image" className="img-display-before"/>
                    )}
                    <input
                        id="image-upload-input"
                        type="file"
                        onChange={handleImageChange}
                        ref={hiddenFileInput}
                        style={{ display: "none" }}
                    />
                </div>
            </div>

            <div className='input-box'>
                <input type="text" className='field' name="username" placeholder='Username' {...register('username')} />
                <i className='bx bxs-user'></i>
            </div>

            <div className='input-box'>
                <input type="text" className='field' name="first_name" placeholder='First Name' {...register('first_name')} />
                <i className='bx bxs-user'></i>
            </div>

            <div className='input-box'>
                <input type="text" className='field' name="last_name" placeholder='Last Name' {...register('last_name')} />
                <i className='bx bxs-user'></i>
            </div>

            <div className='input-box'>
                <input type="text" className='field' name="institution" placeholder='Institution Name' {...register('institution')} />
                <i className='bx bxs-building'></i>
            </div>

            <div className='input-box'>
                <input type="email" className='field' name="email" placeholder='Email' {...register('email')} />
                <i className='bx bxs-envelope'></i>
            </div>

            <div className='input-box'>
                <input type="password" className='field' name="password" placeholder='Password' {...register('password')} onChange={setPasswordClicked}/>
                <i className='bx bxs-lock-alt'></i>
            </div>

            {passwordClicked && <div className='input-box'>
                <input type="password" className='field' name="confirm_password" placeholder='Confirm Password' {...register('confirm_password')} />
                <i className='bx bxs-lock-alt'></i>
            </div>}

            <button type="submit" className='edit-profile-btn'>Modify Profile</button>
        </form>
    )
}

export default EditTeacher