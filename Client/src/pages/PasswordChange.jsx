import React from 'react'
import { useState } from 'react';
import {z} from 'zod';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const passwordSchema = z.object({
    currentPassword :z.string().min(6,"Current Password has atleast 6 digits long"),
    newPassword :z.string().min(6,"New Password has atleast 6 digits long"),
})
const PasswordChange = () => {
        const navigate = useNavigate();
    
        const [showPassword,setShowPassword] = useState(false);
        const [loading, setLoading] = useState(false);
        
    
    const {register,handleSubmit,reset,formState:{errors,isSubmitting}} = useForm({resolver:zodResolver(passwordSchema)});

    const onSubmit = async(data)=>{
        try {
      const token = localStorage.getItem("token");
      const res = await axios.post(`${import.meta.env.VITE_SERVER_BASE_URL}/change-password`,
       data, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (res.data.success) {
        toast.success("Password changed successfully ✅");
        reset();
        navigate("/login")
      } else {
        toast.error(res.data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error occurred");
    }

        

    }
    
  return (
     <div className='w-full h-screen flex justify-center items-center bg-gray-500'>
               <div className='bg-white rounded-2xl shadow-2xl w-[400px] p-6'>
                  <h2 className='text-center font-bold text-2xl'>Password Change </h2>
                  <form onSubmit={handleSubmit(onSubmit)}>
                  
   
                 <div className='mt-2 relative'>
                   <label htmlFor="currentPassword" className='text-xs'>Current Password<span className='text-red-500'>*</span></label>
                   <input 
                   {...register("currentPassword")}
                   type={ showPassword ? "text" : "password" } name='currentPassword' placeholder='Enter You current password'
                   className='w-full text-base border p-2 rounded-lg'
                   />
   
                   {showPassword ?
                   <FaEyeSlash className='absolute top-1/2 right-2 mt-1 cursor-pointer' size={18}
                   onClick={()=>{setShowPassword(prev=> !prev)}}
                   /> :
                   <FaEye
                   className='absolute top-1/2 right-2 mt-1 cursor-pointer' size={18}
                   onClick={()=>{setShowPassword(prev=> !prev)}}
                   />
                   } 
                   {errors.currentPassword && <span className='text-red-500 text-xs'>{errors.currentPassword.message}</span> }
                  </div>

                    <div className='mt-2 relative'>
                   <label htmlFor="newPassword" className='text-xs'>New Password<span className='text-red-500'>*</span></label>
                   <input 
                   {...register("newPassword")}
                   type={ showPassword ? "text" : "password" } name='newPassword' placeholder='Enter You new password'
                   className='w-full text-base border p-2 rounded-lg'
                   />
   
                   {showPassword ?
                   <FaEyeSlash className='absolute top-1/2 right-2 mt-1 cursor-pointer' size={18}
                   onClick={()=>{setShowPassword(prev=> !prev)}}
                   /> :
                   <FaEye
                   className='absolute top-1/2 right-2 mt-1 cursor-pointer' size={18}
                   onClick={()=>{setShowPassword(prev=> !prev)}}
                   />
                   } 
                   {errors.newPassword && <span className='text-red-500 text-xs'>{errors.newPassword.message}</span> }
                  </div>

                   <button className='w-full bg-blue-500 mt-6 p-2 text-white' disabled={loading}>
                       {loading ? "Loading..." : "Change Password" }
                   </button>
                   </form>
   
               </div>
   
       </div>
  )
}

export default PasswordChange