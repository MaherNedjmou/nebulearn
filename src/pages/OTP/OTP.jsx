import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import './OTP.css';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const schema = yup.object().shape({
    otp: yup.string().required('OTP is required').matches(/^\d{6}$/, 'OTP must be 6 numbers')
});

const OTP = () => {
    let navigate = useNavigate();

    const [timer, setTimer] = useState(() => {
        const storedTimer = parseInt(sessionStorage.getItem('otpTimer'));
        return isNaN(storedTimer) ? 100 : storedTimer;
    });
    const [isTimerExpired, setIsTimerExpired] = useState(false);

    useEffect(() => {
        const countdown = setInterval(() => {
            if (timer > 0) {
                setTimer(timer - 1);
                sessionStorage.setItem('otpTimer', timer - 1);
            } else {
                setIsTimerExpired(true);
                clearInterval(countdown);
            }
        }, 1000);

        return () => clearInterval(countdown);
    }, [timer]);

    const { handleSubmit, register, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data) => {
        const response = await axios.post('http://127.0.0.1:8000/users/multi/verify/otp', data);
        if (response.status === 200) {
            localStorage.setItem('username', JSON.stringify(response.data.username));
            localStorage.setItem('access', JSON.stringify(response.data.access_token));
            localStorage.setItem('refresh', JSON.stringify(response.data.refresh_token));
            navigate('/dashboard');
            toast.success('Account created successfully')
        } else {
            toast.error('Wrong code, please check it again')
        }
    };

    const handleResendOTP = async () => {
        const user_id=JSON.parse(localStorage.getItem('user_id'));
        await axios.delete(`http://127.0.0.1:8000/users/multi/resend/otp/${user_id}`);
        setTimer(100);
        sessionStorage.setItem('otpTimer', 100);
        setIsTimerExpired(false);
    };

    return (
        <div className='otp-container'>
            <form className='otp-form' onSubmit={handleSubmit(onSubmit)}>
                <p className='otp-text'>
                    <i className='bx bxs-hand-right'></i>
                    Check your email for the OTP code...
                </p>
                <input
                    type="text"
                    placeholder="Enter OTP"
                    autoComplete='off'
                    {...register('otp')}
                    disabled={isTimerExpired}
                    className={isTimerExpired ? 'expired' : ''}
                />
                {errors.otp && <p className="error">{errors.otp.message}</p>}
                <div className='timer'>
                    Time remaining: {timer} seconds
                </div>
                <button className='otp-btn' type='submit' disabled={isTimerExpired}>Submit</button>
                {isTimerExpired && <div className="resend-otp-link">
                    <p>Didn't receive a code? <span onClick={handleResendOTP} className="resend-link">Resend OTP</span></p>
                </div>}
            </form>
            <div className='canvas-container'>
                <Canvas>
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                </Canvas>
            </div>
        </div>
    );
};

export default OTP;
