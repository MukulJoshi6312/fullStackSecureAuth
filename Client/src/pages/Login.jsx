import React from 'react'
import { useState } from 'react';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

import {z} from 'zod';
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

// ZOD Schema
const signupSchema = z.object({
    email: z.string().email("Invalid Email"),
    password :z.string().min(6,"Password has atleast 6 digits long"),
})


const Login = () => {
    
    const navigate = useNavigate();
    const [showPassword,setShowPassword] = useState(false);
    const {register,handleSubmit,reset,formState:{errors,isSubmitting}} = useForm({resolver:zodResolver(signupSchema)});
    const [loading, setLoading] = useState(false);


    const onSubmit  = async(data)=>{
        // console.log(data);
        setLoading(true);
        try{

            const response = await axios.post(`${import.meta.env.VITE_SERVER_BASE_URL}/login`,
                data
            )
            console.log(response?.data?.token)

            if(!response.data.success){
                toast.error("Login Failed")
                return;
            }
            toast.success(response.data.message);
            localStorage.setItem("token",response?.data?.token)
            reset();
            navigate("/dashboard")
            

        }catch(error){
         if (error.response?.data?.message) {
      toast.error(error.response.data.message);
    } else {
      toast.error("Something went wrong. Please try again.");
    }
        }
        finally{
            setLoading(false);
        }
    }

  return (
    <div className='w-full h-screen flex justify-center items-center bg-gray-500'>
            <div className='bg-white rounded-2xl shadow-2xl w-[400px] p-6'>
               <h2 className='text-center font-bold text-2xl'>Login </h2>
               <form onSubmit={handleSubmit(onSubmit)}>
              
              <div className='mt-2'>
                <label htmlFor="email" className='text-xs'>Email<span className='text-red-500'>*</span></label>
                <input 
                {...register("email")}
                type="email" name='email' placeholder='Enter You Email'
                className='w-full text-base border p-2 rounded-lg'
                />
                {errors.email && <span className='text-red-500 text-xs'>{errors.email.message}</span> }
               </div>

              <div className='mt-2 relative'>
                <label htmlFor="password" className='text-xs'>Password<span className='text-red-500'>*</span></label>
                <input 
                {...register("password")}
                type={ showPassword ? "text" : "password" } name='password' placeholder='Enter You password'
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
                {errors.password && <span className='text-red-500 text-xs'>{errors.password.message}</span> }

               </div>

               

                <button className='w-full bg-blue-500 mt-6 p-2 text-white' disabled={loading}>
                    {loading ? "Please Wait..." : "Login" }
                </button>
                </form>

                 <div className='mt-4 cursor-pointer'>
                      <p  onClick={()=>navigate("/sign-up")}>Don't have an account? SignUp</p>
                  </div>

            </div>

    </div>
  )
}

export default Login