import { current } from '@reduxjs/toolkit';
import axios from 'axios';
import React, { useEffect } from 'react'
import { useRef } from 'react';
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Otp = ({otpLength}) => {
    const [otp,setOtp] = useState(new Array(otpLength).fill(""));
    const inputRef = useRef([]);
    const[email,setEmail] = useState("");
    const navigate = useNavigate();

    const handleChange = (value,index)=>{
        if(isNaN(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if(value && index < otpLength-1){
            inputRef.current[index+1].focus();
        }
        if(newOtp.every(d=>d!=="")){
            console.log(newOtp.join(""))
        }
    }

    const handleOtpverification =async(e)=>{
        e.preventDefault();
        const realOtp = otp.join("").toString();
        const data = {email,otp:realOtp}
        try{

            const response = await axios.post(`${import.meta.env.VITE_SERVER_BASE_URL}/verify-otp`,
                data
            );
            if(!response.data.success){
                toast.error("OTP verification failed")
            }
            toast.success("OTP verified successfully!")
            navigate('/login')
        }catch(error){
            console.log(error);
            toast.error(error.message)
        }
    }

    const handleKeyDown =(e,index)=>{
        
        if(e.key === 'Backspace'){
            if(otp[index]){
                const newOtp = [...otp];
                newOtp[index] = "";
                setOtp(newOtp);
            }else if(index > 0){
                inputRef.current[index-1].focus();
            }
        }
    }
    useEffect(()=>{
        inputRef.current[0].focus();
    },[])

  return (
    <form>
    <div>
        <label htmlFor="email" className='text-xs'>Email</label>
        <input
        onChange={(e)=>setEmail(e.target.value)}
        type="email" placeholder='Enter your email' required
        className='w-full border-2 p-2 rounded-md'/>
    </div>
    <div className='flex gap-2 mt-4'>
        {
            otp.map((value,index)=>(
                <input key={index} 
                value={value}
                maxLength={1}
                onChange={(e)=>handleChange(e.target.value,index)}
                ref={(el)=>inputRef.current[index] = el}
                onKeyDown={(key)=>handleKeyDown(key,index)}
                type="text"
                className='w-12 h-12  rounded-md text-center font-black text-base border-[2px] border-black'
                />
            ))
        }
    </div>

    <button 
    onClick={handleOtpverification}
    className='text-center w-full bg-blue-500 p-2 text-white mt-6 hover:bg-blue-800'>
        Verify OTP
    </button>
    </form>
  )
}

export default Otp