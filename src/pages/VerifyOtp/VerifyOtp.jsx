import { useState } from "react";
import { verifyOtp } from "../../services/authService";
import { useNavigate } from "react-router-dom";
export const VerifyOtp=()=>{
    const [email,setEmail]=useState("");
    const [otpCode,setOtpCode]=useState("");
    const navigate=useNavigate();
    const handleVerifyOtp=async(e)=>{
        e.preventDefault();
        const data={email,otpCode};
  try{
const response= await verifyOtp(data);
alert(response.data);
navigate("/login");
  }catch(error){
   alert(error.response.data.message);
   navigate("/login");
  }    
    }
return(
    <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card border-0 shadow p-4">
            <div className="card-body">
                <h1 className="text-primary text-center mb-2">Smart Campus</h1>
                <p className="text-success text-center mb-3">Verify Your Account</p>
                <form onSubmit={(e)=>handleVerifyOtp(e)}>
                    <input type="email" className="form-control mb-3" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                    <input type="text" className="form-control mb-3" placeholder="Enter Otp" value={otpCode} onChange={(e)=>setOtpCode(e.target.value)}/>
                    <input type="submit" value="Verify Otp" className="btn btn-warning mt-3 w-100" ></input>
                </form>
            </div>
        </div>
    </div>
)
}