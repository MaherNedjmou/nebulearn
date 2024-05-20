import { useState } from 'react'
import './EditProfile.css'
import EditStudent from '../../components/EditProfileForms/EditStudent'
import EditTeacher from '../../components/EditProfileForms/EditTeacher'

const EditProfile = () => {
    const [userRole] = useState('teacher')

    return (
        <div className='edit-profile-page'>
            {userRole === 'student' ? <EditStudent /> : <EditTeacher />}
        </div>
    )
}

export default EditProfile









// import { useEffect, useState } from 'react'
// import './EditProfile.css'
// import EditStudent from '../../components/EditProfileForms/EditStudent'
// import EditTeacher from '../../components/EditProfileForms/EditTeacher'
// import axiosInstance from '../../utils/axiosInstance'

// const EditProfile = () => {
//     const [userRole, setUserRole] = useState();

//     useEffect(() => {
//         const getUserRole = async () => {
//             const responseRole = await axiosInstance.get('role');
//             setUserRole(responseRole.data.role);
//         };
//         getUserRole();
//     }, []);        

//     return (
//         <div className='edit-profile-page'>
//             {userRole === 'student' ? <EditStudent /> : <EditTeacher />}
//         </div>
//     )
// }

// export default EditProfile