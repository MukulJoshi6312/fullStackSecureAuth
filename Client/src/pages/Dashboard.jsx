import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const navigate = useNavigate();
    const [userData,setUserData] = useState({});
    const[loading,setLoading] = useState(false);

    const handleLogout = ()=>{
  localStorage.removeItem("token");
  navigate("/login");
  toast.success("User logout successfully!")
    }

    

    const getUserData = async()=>{
        setLoading(true);
          try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${import.meta.env.VITE_SERVER_BASE_URL}/getUserData`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.data.success) {
        setUserData(response?.data?.user);
    } else {
      return null;
    }
  } catch (err) {
    console.error("Token expired or invalid", err);
    return null;
  }
  finally{
    setLoading(false)
  }
    }

    useEffect(()=>{
getUserData();
    },[])
    if (loading) return <p>Loading...</p>
  return (
    <div className='flex justify-center items-center'>

        <div className='mt-12'>
            <h2>This is the user dashboard</h2>

            <div className='shadow-2xl rounded-2xl p-6' >
                <p>{userData?.name}</p>
                <p>{userData?.email}</p>
                <p>{userData?.role}</p>
            </div>
            <button
            onClick={handleLogout}
            className='text-center w-full bg-blue-500 text-white rounded-md mt-4 cursor-pointer scale-110 transition-all duration-300 ease-in-out'
            >Logout</button>

            <button
            onClick={()=>navigate("/password-change")}
            className='text-center w-full bg-blue-500 text-white rounded-md mt-4 cursor-pointer scale-110 transition-all duration-300 ease-in-out'
            >Password Change</button>
        </div>

    </div>
  )
}

export default Dashboard