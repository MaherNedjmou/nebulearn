import { React, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './AuthComponent.css';
import axiosInstance from '../../utils/axiosInstance';
import {useNavigate} from 'react-router-dom'


const AuthComponent = () => {
    let navigate=useNavigate()
    const user=JSON.parse(localStorage.getItem('user'));
    const jwt_access=localStorage.getItem('access');

    useEffect(() => {
        if (!user || jwt_access===null) {
          navigate('/')
        }
        else{
          getSomeData()
        }
    }, [jwt_access, user]);

    const getSomeData=async()=>{
        const resp=await axiosInstance.get('profile')
        if(resp.status === 200){
          console.log(resp.data)
        }
    };

    const refresh=JSON.parse(localStorage.getItem('refresh'))
    const handleLogout = async () => {
        const res=await axiosInstance.post('logout', {'refresh_token':refresh})
        if(res.status === 200){
          localStorage.removeItem('access')
          localStorage.removeItem('refresh')
          localStorage.removeItem('user')
          navigate('/login')
        }
    };


    const renderAuthContent = () => {
        if (localStorage.getItem('access')) {
            return (
                <button className='btn-logout' onClick={handleLogout}>Logout</button>
            );
        } else {
            return (
                <div className='login-signup'>
                    <Link className='btn-login' to={'/login'}>Log In</Link>
                    <Link className='btn-signup' to={'/signup'}>Sign Up</Link>
                </div>
            );
        }
    };

    return (
        <div>
            {renderAuthContent()}
        </div>
    );
}

export default AuthComponent;