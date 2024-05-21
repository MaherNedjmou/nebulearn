import React, { useState, useRef } from 'react';
import './EditCourseForm.css';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import { toast } from 'react-toastify';

const schema = yup.object().shape({
    title: yup.string().required('Course title is required'),
    topic: yup.string().required('Course topic is required'),
    difficulty: yup.string().required('Course difficulty is required'),
    description: yup.string(),
});

const EditCourseForm = ({ course }) => {
    const token = localStorage.getItem('access') ? JSON.parse(localStorage.getItem('access')) : '';

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data) => {
        // try {
        //     const formData = new FormData();
        //     for (const key in data) {
        //         formData.append(key, data[key]);
        //     }
        //     if (image) {
        //         formData.append('image', image); 
        //     }
        //     await axios.put(`http://127.0.0.1:8000/courses/update/${course.id}`, formData, {
        //         'Content-type':'application/json',
        //         headers: {
        //             'Content-Type': 'multipart/form-data',
        //             'Authorization': localStorage.getItem('access') ? `Bearer ${token}`: null
        //         }
        //     });
        //     reset(); 
        //     setImage(null); 
        //     toast.success('Course updated successfully');
        // } catch (error) {
        //     console.error('Error uploading course data:', error);
        // }
    };

    const difficulties = [
        { value: 'beginner', label: 'Beginner' },
        { value: 'intermediate', label: 'Intermediate' },
        { value: 'advanced', label: 'Advanced' },
    ];

    const [image, setImage] = useState(null);
    const hiddenFileInput = useRef(null);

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
                        console.log(file);
                        setImage(file);
                    },
                    "image/jpeg",
                    0.8
                );
            };
        };
    };


    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} className="add-course-form">
                <input type="text" className='field-add-course' {...register('title', { value: course.title })} placeholder="Course Title" />
                {errors.title && <p>{errors.title.message}</p>}

                <input type="text" className='field-add-course' {...register('topic', { value: course.topic })} placeholder="Course Topic" />
                {errors.topic && <p>{errors.topic.message}</p>}

                <select className='field-add-course' {...register('difficulty', { value: course.difficulty} )} defaultValue={''}>
                    {difficulties.map(difficulty => (
                        <option key={difficulty.value} value={difficulty.value}>{difficulty.label}</option>
                    ))}
                </select>
                {errors.difficulty && <p>{errors.difficulty.message}</p>}

                <textarea type="text" className='textarea-add-course' name='description' placeholder='Course Description' {...register('description', { value: course.description })} />

                <div className="box-decoration">
                    <label htmlFor="image-upload-input" className="image-upload-label">
                        {image ? image.name : "Choose a course cover"}
                    </label>
                    <div style={{ cursor: "pointer" }}>
                        {image ? (
                            <img src={URL.createObjectURL(image)} alt="upload image" className="img-display-after" />
                        ) : (
                            <img src="./photo.png" alt="upload image" className="img-display-before" />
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

                <button type="submit" className='add-course-btn'>Edit</button>
            </form>
        </div>
    );
}

export default EditCourseForm;