import { useState } from 'react'
import './App.css'
import {Route,Routes} from 'react-router-dom'
import {Login} from './pages/Login/Login';
import {Register} from './pages/Register/Register';
import { DashBoard } from './pages/Dashboard/DashBoard';
import { ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute';
import { VerifyOtp } from './pages/VerifyOtp/VerifyOtp';
import { Forgotpassword } from './pages/ForgotPassword/ForgotPassword';
import { ResetPassword } from './pages/ResetPassword/ResetPassword';
import { CreateComplaint } from './pages/CreateComplaint/CreateComplaint';
import { MyComplaints } from './pages/Complaints/MyComplaints';
import { ComplaintDetails } from './pages/ComplaintDetails/ComplaintDetails';
function App() {
  return(
    <div className='container'>
    <Routes>
      <Route path="/login" element={<Login />}></Route>
     <Route path="/register" element={<Register />}></Route>
     <Route path='/verifyOtp' element={<VerifyOtp />}></Route>
     <Route path="/forgotPassword" element={<Forgotpassword/>} />
     <Route path='/resetPassword' element={<ResetPassword/>} />
     <Route path='/createComplaint' element={<CreateComplaint/>}/>
     <Route path='/myComplaints' element={<MyComplaints/>}/>
     <Route path='/complaint/:id' element={<ComplaintDetails/>}/>
     <Route element={<ProtectedRoute/>}> <Route path="/dashboard" element={<DashBoard />}></Route>
</Route>
    </Routes>
    </div>
    
  )
}

export default App
