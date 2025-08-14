import React from 'react'
import Otp from './Otp'

const OtpVerification = () => {
  return (
    <div className=' flex w-full h-screen justify-center items-center'>
        <Otp otpLength = {6} />
    </div>
  )
}

export default OtpVerification