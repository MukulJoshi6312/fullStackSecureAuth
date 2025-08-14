import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

    const navigate =  useNavigate();
    const token = localStorage.getItem("token");

  return (
    <div className='w-full'>
        <div className='max-w-7xl mx-auto bg-white  flex justify-between items-center mt-6'>
            <div className='font-bold text-lg'>
                <span className='text-2xl'>Logo</span>
            </div>
            <div className='flex items-center gap-4'>{
                ["Home","About","Services","Contact"]
                .map((item,index)=>(
                    <p key={index} className='text-base text-black hover:underline offset-2 transition-all duration-300 ease-in-out cursor-pointer'>{item}</p>
                ))
            }
            </div>
            <div>
                { token ? 
                 <button 
                onClick={()=>navigate("/dashboard")}
                className='bg-blue-500 border-none px-6 py-2 rounded-md text-white hover:bg-blue-800 transition-all duration-300 ease-in-out text-sm' 
                >Dashboard</button>
                :
                <button 
                onClick={()=>navigate("/sign-up")}
                className='bg-blue-500 border-none px-6 py-2 rounded-md text-white hover:bg-blue-800 transition-all duration-300 ease-in-out text-sm' 
                >Login</button>
                }
            </div>
        </div>
    </div>
  )
}

export default Navbar