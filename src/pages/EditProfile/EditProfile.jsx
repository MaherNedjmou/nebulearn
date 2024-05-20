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