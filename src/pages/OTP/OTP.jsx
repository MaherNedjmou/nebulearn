import React, { useState } from 'react'
import OTPInput from 'react-otp-input'
import './OTP.css'

const OTP = () => {
    const [otp, setOtp] = useState('')

    return (
        <div className='otp-container'>
            <form className='otp-form'>
                <OTPInput
                value={otp}
                onChange={setOtp}
                numInputs={6}
                renderSeparator={<span>-</span>}
                renderInput={(props) => <input {...props} />}
                />

                <button type='submit'>Submit</button>
            </form>

        </div>
    )
}

export default OTP