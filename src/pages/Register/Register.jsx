import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {register} from "../../services/authService"
export const Register=()=>{
    const navigate=useNavigate();
    const [fullName,setFullName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [phoneNumber,setPhoneNumber]=useState("");
    const [confirmPassword,setConfirmPassword]=useState("");
    const handleRegister=async(e)=>{
        e.preventDefault();
        if(password!==confirmPassword){
            alert("Password MisMatch Registration Failed");
            return;
        }
const data={fullName,email,password,phoneNumber};
try{
const response=await register(data);
alert(response.data);
navigate("/verifyOtp");
}catch(error){
    console.log(error);
}

    }
    return(
        <div className="container d-flex justify-content-center align-items-center vh-100">
          <div className="card border-0 shadow p-4" style={{width:"420px"}}>
            <div className="card-body">
                <h1 className="text-center text-primary">Smart Campus</h1>
                <p className="text-center text-success">Create your Account</p>
                <form onSubmit={(e)=>handleRegister(e)}>
                    <input type="text"  placeholder="Enter Name.." className="form-control mb-3" value={fullName} onChange={(e)=>setFullName(e.target.value)}></input>
                    <input type="email"  placeholder="Enter Email.." className="form-control mb-3" value={email} onChange={(e)=>setEmail(e.target.value)}></input>
                    <input type="password"  placeholder="Enter Password.." className="form-control mb-3" value={password} onChange={(e)=>setPassword(e.target.value)}></input>
                    <input type="password" placeholder="Enter Confirm Password" className="form-control mb-3" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}></input>
                    <input type="tel"  placeholder="Enter Phone Number.." className="form-control mb-3" value={phoneNumber} onChange={(e)=>setPhoneNumber(e.target.value)}></input>    
                    <input type="submit" value="register" className="btn btn-primary w-100"/>                      
                </form>
                <p className="text-center text-success mt-3">Already have an Account ? {" "}
                    <Link to='/login'>Login</Link>
                </p>
            </div>
          </div>
        </div>
    )
}