import React, { useState } from 'react';
import './EditCourseForm.css';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';

const schema = yup.object().shape({
    title: yup.string().required('Course title is required'),
    topic: yup.string().required('Course topic is required'),
    difficulty: yup.string().required('Course difficulty is required'),
    description: yup.string(),
});

const EditCourseForm = () => {
    const [image, setImage] = useState(null); 
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const handleImageChange = (e) => {
        setImage(e.target.files[0]); 
    };

    const onSubmit = async (data) => {
        // try {
        //     const formData = new FormData();
        //     for (const key in data) {
        //         formData.append(key, data[key]);
        //     }
        //     formData.append('image', image); 

        //     const response = await axios.post('http://127.0.0.1:8000/courses/create', formData, {
        //         headers: {
        //             'Content-Type': 'multipart/form-data'
        //         }
        //     });
        //     console.log(response.data);
        //     reset();
        // } catch (error) {
        //     console.error('Error uploading course data:', error);
        // }
        console.log(data);
    };

    const difficulties = [
        { value: 'beginner', label: 'Beginner' },
        { value: 'intermediate', label: 'Intermediate' },
        { value: 'advanced', label: 'Advanced' },
    ];

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} className="add-course-form">
                <input type="text" className='field-add-course' {...register('title')} placeholder="Course Title" />
                {errors.title && <p>{errors.title.message}</p>}

                <input type="text" className='field-add-course' {...register('topic')} placeholder="Course Topic" />
                {errors.topic && <p>{errors.topic.message}</p>}

                <select className='field-add-course' {...register('difficulty')}>
                    <option value={''} disabled selected>Select Difficulty</option>
                    {difficulties.map(difficulty => (
                        <option key={difficulty.value} value={difficulty.value}>{difficulty.label}</option>
                    ))}
                </select>
                {errors.difficulty && <p>{errors.difficulty.message}</p>}

                <textarea type="text" className='textarea-add-course' name='description' placeholder='Course Description' {...register('description')} />

                <input type="file" accept="image/*" onChange={handleImageChange} />

                <button type="submit" className='add-course-btn'>Add</button>
            </form>
        </div>
    );
}

export default EditCourseForm;