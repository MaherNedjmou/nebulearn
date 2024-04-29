// import React, { useState } from 'react'
// import './AddCourseForm.css'
// import { useForm, Controller } from 'react-hook-form'
// import { yupResolver } from '@hookform/resolvers/yup'
// import * as yup from 'yup'
// import { Image, Upload } from 'antd'

// const schema = yup.object().shape({
//     course_title: yup.string().required('Course title is required'),
//     course_topic: yup.string().required('Course topic is required'),
//     course_difficulty: yup.string().required('Course difficulty is required'),
//     course_description: yup.string(),
//     course_cover: yup.mixed(),
// })

// const AddCourseForm = () => {
//     const { register, handleSubmit, formState: { errors }, control, reset } = useForm({
//         resolver: yupResolver(schema)
//     })

//     const onSubmit = (data) => {
//         const courseCover= data.course_cover.name
//         data.course_cover = `/course_images/${courseCover}`
//         console.log(data)
//         reset()
//     }

//     const difficulties = [
//         { value: 'beginner', label: 'Beginner' },
//         { value: 'intermediate', label: 'Intermediate' },
//         { value: 'advanced', label: 'Advanced' },
//     ]

//     const [previewOpen, setPreviewOpen] = useState(false);
//     const [previewImage, setPreviewImage] = useState('');

//     const getBase64 = (file) => {
//         return new Promise((resolve, reject) => {
//             const reader = new FileReader();
//             reader.readAsDataURL(file);
//             reader.onload = () => resolve(reader.result);
//             reader.onerror = error => reject(error);
//         });
//     }

//     const handlePreview = async (file) => {
//         if (!file.url && !file.preview) {
//             file.preview = await getBase64(file.originFileObj);
//         }
//         setPreviewImage(file.url || file.preview);
//         setPreviewOpen(true);
//     };
    
//     return (
//         <form onSubmit={handleSubmit(onSubmit)} className="add-course-form">
//             <input type="text" className='field-add-course' name='course_title' placeholder='Course Title' {...register('course_title')} />
//             <p className='error'>{errors.course_title?.message}</p>

//             <input type="text" className='field-add-course' name='course_topic' placeholder='Course Topic' {...register('course_topic')} />
//             <p className='error'>{errors.course_topic?.message}</p>

//             <select className='field-add-course' name='course_difficulty' {...register('course_difficulty')}>
//                 <option value='' disabled>Select Course Difficulty</option>
//                 {difficulties.map((difficulty) => (
//                     <option key={difficulty.value} value={difficulty.value}>{difficulty.label}</option>
//                 ))}
//             </select>

//             <textarea type="text" className='textarea-add-course' name='course_description' placeholder='Course Description' {...register('course_description')} />

//             <Controller 
//                 name="course_cover"
//                 control={control}
//                 render={({ field }) => (
//                     <Upload className='upload-cover' listType="picture-card" maxCount={1} type='/image/*'
//                         action={"https://api.escuelajs.co/api/v1/files/upload"}     // MOCK_API , replace with your API endpoint (where storing images)
//                         method='POST' onChange={({ fileList }) => field.onChange(fileList[0])}
//                         onPreview={handlePreview} >
//                         Click or a drag a cover
//                         <i className='bx bx-upload'></i>
//                     </Upload>
//                 )}
//             />
//             {previewImage && (
//                 <Image wrapperStyle={{ display: 'none'}}
//                 preview={{ visible: previewOpen,
//                     onVisibleChange: (visible) => setPreviewOpen(visible),
//                     afterOpenChange: (visible) => !visible && setPreviewImage(''),
//                 }}
//                 src={previewImage}/>
//             )}
            
//             <button type='submit' className='add-course-btn'>Add</button>
//         </form>
//     )
// }

// export default AddCourseForm




import React, { useState } from 'react';
import './AddCourseForm.css';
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

const AddCourseForm = () => {
    const [image, setImage] = useState(null); 
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const handleImageChange = (e) => {
        setImage(e.target.files[0]); 
    };

    // const onSubmit = async (data) => {
    //     try {
    //         const formData = new FormData();
    //         for (const key in data) {
    //             formData.append(key, data[key]);
    //         }
    //         formData.append('image', image); 

    //         const response = await axios.post('http://127.0.0.1:8000/courses/create', formData, {
    //             headers: {
    //                 'Content-Type': 'multipart/form-data'
    //             }
    //         });
    //         console.log(response.data);
    //         reset();
    //     } catch (error) {
    //         console.error('Error uploading course data:', error);
    //     }
    // };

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

export default AddCourseForm;
