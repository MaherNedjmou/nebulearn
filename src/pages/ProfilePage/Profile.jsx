import { Link } from 'react-router-dom'
import './Profile.css'
import { useState } from 'react'

const Profile = () => {
    const [userRole] = useState('student')

    return (
        <div className='profile-page' style={ userRole === 'student' ? {background: 'url(../../src/assets/imgs/bg-student.jpg) center center/cover'} : {background: 'url(../../src/assets/imgs/bg-teacher.jpg) center center/cover'}} >
            <div className='inside-profile' >
                {userRole === 'student' && <div className='couverture' style={{background: 'url(../../src/assets/imgs/graduation.jpg) center center/cover'}}>
                    <p>Student</p>
                </div>}
                {userRole === 'teacher' && <div className='couverture' style={{background: 'url(../../src/assets/imgs/e-learning.jpg) center center/cover'}}>
                    <p>Teacher</p>
                </div>}
                <div className='profile-content'>
                    <div className='left-sec'>
                        <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
                        <div className='prof-info'>
                            <h4>First name</h4>
                            <h4>Last name</h4>
                        </div>
                        {userRole === 'student' && <div className='profile-stats'>
                            <div className='prof-score'>
                                <p>
                                    <span className='colored-span'>200</span> XP
                                </p>
                            </div>
                            <div className='prof-rank'>
                                <p>
                                    <span className='colored-span'>1</span> Rank
                                </p>
                            </div>
                        </div>}
                        {userRole === 'teacher' && <div className='profile-stats'>
                            <div className='prof-score'>
                                <p>
                                    <span>5</span> Adopted Courses
                                </p>
                            </div>
                        </div>}
                    </div>
                    <div className='right-sec'>
                        <h1>Profile details</h1>
                        <div className='profile-desc'>
                            <h3>Username: </h3>
                            {userRole === 'student' ? <h3>Title: </h3> : null}
                            <h3>Email: </h3>
                            <h3>Instituion Name: </h3>
                            {userRole === 'student' ? <h3>Level: </h3> : null}
                            <h3>Password: </h3>
                        </div>
                        <Link className='to-edit' to='/dashboard/edit-profile'>Edit Profile</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile












// import { Link } from 'react-router-dom'
// import './Profile.css'
// import { useState, useEffect } from 'react'
// import axiosInstance from '../../utils/axiosInstance'

// const Profile = () => {

//     const [userRole, setUserRole] = useState();
//     const [userInfos, setUserInfos] = useState([]);

//     useEffect(() => {
//         const getUserRole = async () => {
//             const responseRole = await axiosInstance.get('role');
//             setUserRole(responseRole.data.role);

//             if (responseRole.data.role === 'student') {
//                 const response = await axiosInstance.get('student/details/');
//                 setUserInfos(response.data)
//             } else {
//                 const response = await axiosInstance.get('teacher/details/');
//                 setUserInfos(response.data)
//                 console.log(response.data)
//             }
//         };
//         getUserRole();
//     }, []);

//     return (
//         <div className='profile-page' style={ userRole === 'student' ? {background: 'url(../../src/assets/imgs/bg-student.jpg) center center/cover'} : {background: 'url(../../src/assets/imgs/bg-teacher.jpg) center center/cover'}} >
//             <div className='inside-profile' >
//                 {userRole === 'student' && <div className='couverture' style={{background: 'url(../../src/assets/imgs/graduation.jpg) center center/cover'}}>
//                     <p>Student</p>
//                 </div>}
//                 {userRole === 'teacher' && <div className='couverture' style={{background: 'url(../../src/assets/imgs/e-learning.jpg) center center/cover'}}>
//                     <p>Teacher</p>
//                 </div>}
//                 <div className='profile-content'>
//                     <div className='left-sec'>
//                         <img src={userInfos.profile_image? userInfos.profile_image : "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="" />
//                         <div className='prof-info'>
// <<<<<<< HEAD
//                         <h3>{userInfos.username}</h3>
// =======
//                             <h4>Username</h4>
// >>>>>>> a5a21b56fb66bdd9538752be2763886094a79131
//                         </div>
//                         {userRole === 'student' && <div className='profile-stats'>
//                             <div className='prof-score'>
//                                 <p>
//                                     <span className='colored-span'>{userInfos.total_score}</span> XP
//                                 </p>
//                             </div>
//                             <div className='prof-rank'>
//                                 <p>
//                                     <span className='colored-span'>{userInfos.rank}</span> Rank
//                                 </p>
//                             </div>
//                         </div>}
//                         {userRole === 'teacher' && <div className='profile-stats'>
//                             <div className='prof-score'>
//                                 <p>
//                                     <span>{userInfos.total_adopted_courses}</span> Adopted Courses
//                                 </p>
//                             </div>
//                         </div>}
//                     </div>
//                     <div className='right-sec'>
//                         <h1>Profile details</h1>
//                         <div className='profile-desc'>
// <<<<<<< HEAD
//                             <h3>First name: {userInfos.first_name}</h3>
//                             <h3>Last name: {userInfos.last_name}</h3>
//                             {userRole === 'student' ? <h3>Title: {userInfos.latest_award}</h3> : null}
//                             <h3>Email: {userInfos.email}</h3>
//                             <h3>Institution Name: {userInfos.institution}</h3>
//                             {userRole === 'student' ? <h3>Level: {userInfos.level}</h3> : null}
// =======
//                             <h3><span>Firstname: </span> Maher Nedjem Eddine </h3>
//                             <h3><span>Lastname: </span> Saad Azzem</h3>
//                             {userRole === 'student' ? <h3><span>Title: </span> Legend</h3> : null}
//                             <h3><span>Email:</span> maher.saadazzem@univ-constantine2.dz</h3>
//                             <h3><span>Instituion Name: </span> Univ-constantine2</h3>
//                             {userRole === 'student' ? <h3><span>Level: </span> Bachelor3</h3> : null}
//                             <h3><span>Password: </span> 22052002</h3>
// >>>>>>> a5a21b56fb66bdd9538752be2763886094a79131
//                         </div>
//                         <Link className='to-edit' to='/dashboard/edit-profile'>Edit Profile</Link>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Profile