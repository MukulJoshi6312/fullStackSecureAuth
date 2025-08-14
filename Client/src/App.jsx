import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import SignUp from './pages/SignUp'
import OtpVerification from './pages/OtpVerification'
import { ToastContainer } from 'react-toastify'
import Login from './pages/Login'
import ProtectedRoute from './pages/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import PasswordChange from './pages/PasswordChange'

const App = () => {
  return (
    <div className=''>
      <ToastContainer/>
    
      <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/sign-up' element={<SignUp/>}/>
      <Route path='/otp-verification' element={<OtpVerification/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/password-change' element={<PasswordChange/>}/>


      {/* protacted routes */}
    <Route path='/dashboard' element={
         <ProtectedRoute>
          <Dashboard/>
      </ProtectedRoute>}>
      </Route>


      </Routes>
    </div>
  )
}

export default App