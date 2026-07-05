import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {login} from "../../services/authService";
export const Login=()=>{
const [email,setEmail]=useState("");
const navigate=useNavigate();
const [password,setPassword]=useState("");
const handleLogin=async (e)=>{
    e.preventDefault();
    try{
const response=await login({email,password});
    const data=response.data;
    localStorage.setItem("email",data.email);
    localStorage.setItem("token",data.token);
    localStorage.setItem("role",data.role);
    // localStorage.setItem("name",response.data.FullName)
    alert(data.message);
    if(localStorage.getItem("role")==="ROLE_STAFF"){
        navigate("/staff/dashboard");
        return;
    }
    if(localStorage.getItem("role")==="ROLE_STUDENT"){
  navigate("/dashboard");
  return;
    }
    if(localStorage.getItem("role")==="ROLE_ADMIN"){
        navigate("/admin/dashboard");
        return;
    }
  
    }catch(error){
        const errors=error.response.data;
        const firstError=Object.values(errors)[0];
       
        alert(firstError);
    }
    
}

return(
    <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card  border-0 shadow p-4" style={{width:'420px'}}>
            <div className="card-body">
<h1 className="text-primary text-center">SmartCampus</h1>
<p className="text-success text-center">Login to continue</p>
<form onSubmit={(e)=>handleLogin(e)}>
<input type="email" placeholder="Enter Email" className="form-control mb-3" value={email} onChange={(e)=>setEmail(e.target.value)}></input>
<input type="password" placeholder="Enter Password" className="form-control mb-3" value={password} onChange={(e)=>setPassword(e.target.value)}/>
<input type="submit" className="btn btn-primary w-100" value='Login'/>
</form>
<Link className="text-left mt-3" to='/forgotPassword'>forgotPassword</Link>
<p className="text-center mt-3">Don't have an account ? {' '}
<Link to='/register'>Register</Link></p>
            </div>
        </div>
    </div>

)}