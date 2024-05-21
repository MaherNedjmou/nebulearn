// import { useState, useRef } from 'react'
// import './EditProfileForm.css'
// import { useForm } from 'react-hook-form';
// import { yupResolver } from '@hookform/resolvers/yup';
// import * as yup from 'yup';
// import Modal from 'react-modal';


// Modal.setAppElement('#root'); 
// const customStyles = {
//     content: {
//         top: '50%',
//         left: '50%',
//         right: 'auto',
//         bottom: 'auto',
//         marginRight: '-50%',
//         transform: 'translate(-50%, -50%)',
//         border: 'none',
//         width: '500px',
//         height: '500px',
//         boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
//         background: 'var(--cyber-light-gray)',
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//     },
// };

// const schema = yup.object().shape({
//     username: yup.string().required('Username is required'),
//     title: yup.string(),
//     first_name: yup.string().required('First name is required'),
//     last_name: yup.string().required('Last name is required'),
//     institution: yup.string().required('Institution Name is required'),
//     level: yup.string().required('Level is required'),
//     email: yup.string().email().required().matches(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(dz|edu)\b/, 'Enter a valid email (e.g: hjS3x@example.dz)'),
//     password: yup.string().min(8, 'Password must be at least 8 characters').required(),
//     confirm_password: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match'),
// })


// const levels = [
//     { value: 'bachelor1', label: 'Bachelor1' },
//     { value: 'bachelor2', label: 'Bachelor2' },
//     { value: 'bachelor3', label: 'Bachelor3' },
//     { value: 'master1', label: 'Master1' },
//     { value: 'master2', label: 'Master2' },
// ];

// const gamificationTitles = [
//     { id: 1, title: 'Genius', locked: true },
//     { id: 2, title: 'Master', locked: true },
//     { id: 3, title: 'Legend', locked: false },
//     { id: 4, title: 'Grand Master', locked: true },
//     { id: 5, title: 'Immortal', locked: true },
//     { id: 6, title: 'Legendary', locked: true },
//     { id: 7, title: 'Crazy Diamond', locked: true },
//     { id: 8, title: 'Enigma', locked: false },
//     { id: 9, title: 'Bugzilla', locked: false },
//     { id: 10, title: 'Cyberpunch', locked: true },
// ];

// const EditStudent = () => {
//     const { register, handleSubmit,formState: { errors }, setValue } = useForm({
//         resolver: yupResolver(schema),
//     });

//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [image, setImage] = useState(null);
//     const hiddenFileInput = useRef(null);
//     const [selectedTitle, setSelectedTitle] = useState('');
//     const [passwordClicked, setPasswordClicked] = useState(false);

//     const handlePasswordClick = () => {
//         setPasswordClicked(!passwordClicked);
//     };

//     const openModal = () => {
//         setIsModalOpen(!isModalOpen); 
//     };

//     const handleTitleSelect = (title) => {
//         setSelectedTitle(title);
//         setIsModalOpen(false); 
//         setValue('title', title);
//     };

//     const handleImageChange = (event) => {
//         const file = event.target.files[0];
//         const imgname = event.target.files[0].name;
//         const reader = new FileReader();
//         reader.readAsDataURL(file);
//         reader.onloadend = () => {
//             const img = new Image();
//             img.src = reader.result;
//             img.onload = () => {
//                 const canvas = document.createElement("canvas");
//                 canvas.width = img.width;
//                 canvas.height = img.height;
//                 const ctx = canvas.getContext("2d");
//                 ctx.drawImage(
//                     img,
//                     img.width/ img.width,
//                     img.height / img.height
//                 );
//                 canvas.toBlob(
//                     (blob) => {
//                         const file = new File([blob], imgname, {
//                         type: "image/png",
//                         lastModified: Date.now(),
//                         }); 
//                         setImage(file);
//                     },
//                     "image/jpeg",
//                     0.8
//                 );
//             };
//         };
//     };

//     const onSubmit = (data) => {
//         console.log(data);
//         navigate('/dashboard/profile');
//     };

//     return (
//         <form onSubmit={handleSubmit(onSubmit)} className='edit-profile-form'>
//             <div className="box-profile">
//                 <label htmlFor="image-upload-input" className="image-upload-label">
//                     {image ? image.name : "Profile pic"}
//                 </label>
//                 <div style={{ cursor: "pointer" }}>
//                     {image ? (
//                         <img src={URL.createObjectURL(image)} alt="upload image" className="img-display-after" style={{ borderRadius: "50%" }} />
//                     ) : (
//                         <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="upload image" className="img-display-before"/>
//                     )}
//                     <input
//                         id="image-upload-input"
//                         type="file"
//                         onChange={handleImageChange}
//                         ref={hiddenFileInput}
//                         style={{ display: "none" }}
//                     />
//                 </div>
//             </div>

//             <div className='input-box'>
//                 <input type="text" className='field' name="username" placeholder='Username' {...register('username')} />
//                 <i className='bx bxs-user'></i>
//             </div>

//             <div className='title-box'>
//                 <label className='gamification-title-label'>
//                     Title: <span className='colored-span'>{selectedTitle || 'None'}</span>
//                 </label>
//                 <button type="button" className='gamification-title-btn' onClick={openModal}>
//                     Change Title
//                 </button>
//             </div>
//             <input type="hidden" {...register('title')} /> 

//             <div className='input-box'>
//                 <input type="text" className='field' name="first_name" placeholder='First Name' {...register('first_name')} />
//                 <i className='bx bxs-user'></i>
//             </div>

//             <div className='input-box'>
//                 <input type="text" className='field' name="last_name" placeholder='Last Name' {...register('last_name')} />
//                 <i className='bx bxs-user'></i>
//             </div>

//             <div className='input-box'>
//                 <input type="text" className='field' name="institution" placeholder='Institution Name' {...register('institution')} />
//                 <i className='bx bxs-building'></i>
//             </div>

//             <select className='level-box' {...register('level')} defaultValue={''}>
//                 {levels.map(level => (
//                     <option key={level.value} value={level.value}>{level.label}</option>
//                 ))}
//             </select>

//             <div className='input-box'>
//                 <input type="email" className='field' name="email" placeholder='Email' {...register('email')} />
//                 <i className='bx bxs-envelope'></i>
//             </div>

//             <div className='input-box'>
//                 <input type="password" className='field' name="password" placeholder='Password' {...register('password')} onChange={setPasswordClicked}/>
//                 <i className='bx bxs-lock-alt'></i>
//             </div>

//             {passwordClicked && <div className='input-box'>
//                 <input type="password" className='field' name="confirm_password" placeholder='Confirm Password' {...register('confirm_password')} />
//                 <i className='bx bxs-lock-alt'></i>
//             </div>}

//             <button type="submit" className='edit-profile-btn'>Modify Profile</button>

//             <Modal
//                 isOpen={isModalOpen}
//                 onRequestClose={openModal}
//                 style={customStyles}
//             >
//                 <h2>All Titles</h2>
//                 <ul className="gamification-titles-list">
//                     {gamificationTitles.map((title) => (
//                         <li className="title-item" key={title.title}>
//                             <button className={`title-btn ${title.locked ? 'locked-title' : 'unlocked-title'}`} onClick={() => handleTitleSelect(title.title)} disabled={title.locked} title={title.locked ? 'Locked' : ''}>
//                                 {title.title}
//                             </button>
//                         </li>
//                     ))}
//                 </ul>
//             </Modal>
//         </form>
//     )
// }

// export default EditStudent



















import { useState, useEffect, useRef } from 'react';
import './EditProfileForm.css';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Modal from 'react-modal';
import axiosInstance from '../../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';

Modal.setAppElement('#root');

const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
        border: 'none',
        width: '500px',
        height: '500px',
        boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
        background: 'var(--cyber-light-gray)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
};

const schema = yup.object().shape({
    username: yup.string().required('Username is required'),
    title: yup.string(),
    first_name: yup.string().required('First name is required'),
    last_name: yup.string().required('Last name is required'),
    institution: yup.string().required('Institution Name is required'),
    level: yup.string().required('Level is required'),
})


const levels = [
    { value: 'bachelor1', label: 'Bachelor1' },
    { value: 'bachelor2', label: 'Bachelor2' },
    { value: 'bachelor3', label: 'Bachelor3' },
    { value: 'master1', label: 'Master1' },
    { value: 'master2', label: 'Master2' },
];

const gamificationTitles = [
    { id: 1, title: 'Genius', locked: true },
    { id: 2, title: 'Master', locked: true },
    { id: 3, title: 'Legend', locked: false },
    { id: 4, title: 'Grand Master', locked: true },
    { id: 5, title: 'Immortal', locked: true },
    { id: 6, title: 'Legendary', locked: true },
    { id: 7, title: 'Crazy Diamond', locked: true },
    { id: 8, title: 'Enigma', locked: false },
    { id: 9, title: 'Bugzilla', locked: false },
    { id: 10, title: 'Cyberpunch', locked: true },
];

const EditStudent = () => {
    const { register, handleSubmit, formState: { errors }, setValue } = useForm({
        resolver: yupResolver(schema),
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [image, setImage] = useState(null);
    const hiddenFileInput = useRef(null);
    const [selectedTitle, setSelectedTitle] = useState('');
    const [passwordClicked, setPasswordClicked] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStudentData = async () => {
            try {
                const response = await axiosInstance.get('student/details/');
                const data = response.data;
                setValue('username', data.username);
                setValue('title', data.title);
                setValue('first_name', data.first_name);
                setValue('last_name', data.last_name);
                setValue('institution', data.institution);
                setValue('level', data.level);
                setSelectedTitle(data.latest_award);
                if (data.profile_image) {
                    setImage(data.profile_image); 
                }
            } catch (error) {
                console.error('Error fetching student data:', error);
            }
        };

        fetchStudentData();
    }, [setValue]);

    const handlePasswordClick = () => {
        setPasswordClicked(!passwordClicked);
    };

    const openModal = () => {
        setIsModalOpen(!isModalOpen);
    };

    const handleTitleSelect = (title) => {
        setSelectedTitle(title);
        setIsModalOpen(false);
        setValue('title', title);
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
                    img.width / img.width,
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

    const onSubmit = async (data) => {
        console.log(data);

        const formData = new FormData();
        for (let key in data) {
            formData.append(key, data[key]);
        }
        if (image && typeof image !== 'string') {
            formData.append('profile_image', image);
        }

        try {
            const response = await axiosInstance.put('update/student', formData);

            console.log('Profile updated:', response.data);
            navigate('/dashboard/profile');
        } catch (error) {
            console.error('Error updating profile:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='edit-profile-form'>
            <div className="box-profile">
                <label htmlFor="image-upload-input" className="image-upload-label">
                    {image ? (typeof image === 'string' ? "Change profile picture" : image.name) : "Profile pic"}
                </label>
                <div style={{ cursor: "pointer" }}>
                    {image ? (
                        typeof image === 'string' ?
                            <img src={image} alt="Profile" className="img-display-after" style={{ borderRadius: "50%" }} /> :
                            <img src={URL.createObjectURL(image)} alt="upload image" className="img-display-after" style={{ borderRadius: "50%" }} />
                    ) : (
                        <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="upload image" className="img-display-before" />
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
                {errors.username && <p className='error-message'>{errors.username.message}</p>}
            </div>

            <div className='title-box'>
                <label className='gamification-title-label'>
                    Title: <span className='colored-span'>{selectedTitle || 'None'}</span>
                </label>
                <button type="button" className='gamification-title-btn' onClick={openModal}>
                    Change Title
                </button>
            </div>
            <input type="hidden" {...register('title')} />

            <div className='input-box'>
                <input type="text" className='field' name="first_name" placeholder='First Name' {...register('first_name')} />
                <i className='bx bxs-user'></i>
                {errors.first_name && <p className='error-message'>{errors.first_name.message}</p>}
            </div>

            <div className='input-box'>
                <input type="text" className='field' name="last_name" placeholder='Last Name' {...register('last_name')} />
                <i className='bx bxs-user'></i>
                {errors.last_name && <p className='error-message'>{errors.last_name.message}</p>}
            </div>

            <div className='input-box'>
                <input type="text" className='field' name="institution" placeholder='Institution Name' {...register('institution')} />
                <i className='bx bxs-building'></i>
                {errors.institution && <p className='error-message'>{errors.institution.message}</p>}
            </div>

            <select className='level-box' {...register('level')} defaultValue={''}>
                {levels.map(level => (
                    <option key={level.value} value={level.value}>{level.label}</option>
                ))}
            </select>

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

            <Modal
                isOpen={isModalOpen}
                onRequestClose={openModal}
                style={customStyles}
            >
                <h2>All Titles</h2>
                <ul className="gamification-titles-list">
                    {gamificationTitles.map((title) => (
                        <li className="title-item" key={title.title}>
                            <button className={`title-btn ${title.locked ? 'locked-title' : 'unlocked-title'}`} onClick={() => handleTitleSelect(title.title)} disabled={title.locked} title={title.locked ? 'Locked' : ''}>
                                {title.title}
                            </button>
                        </li>
                    ))}
                </ul>
            </Modal>
        </form>
    )
}

export default EditStudent;