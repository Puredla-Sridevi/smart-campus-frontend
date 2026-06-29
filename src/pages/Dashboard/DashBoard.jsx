import { useNavigate } from "react-router-dom";

const DashBoard=()=>{
    const email=localStorage.getItem("email");
    const role=localStorage.getItem("role");
const navigate=useNavigate();
const handleLogOut=()=>{
    localStorage.removeItem("email");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
 console.log(localStorage.getItem("token"));
console.log(localStorage.getItem("email"));
console.log(localStorage.getItem("role"));
}
    return(
        <div className="container d-flex justify-content-center">
            <div className="card border-0 shadow p-2 " style={{width:"800px"}}>
                <div className="card-body">
        <h1 className="text-primary text-center">Smart Campus DashBoard</h1>
        <p className="text-warning">Welcome : {email}</p>
        <p className="text-danger">Role : {role}</p>
        <hr/>
        <div className="d-flex justify-content-between mt-3">
            <button className="btn btn-warning text-light ">Raise Complaint</button>
            <button className="btn btn-primary text-light ">My Complaints</button>
            <button className="btn btn-danger text-light " onClick={handleLogOut}>logout</button>
        </div>
           
                </div>
            </div>
        </div>
    )
}
export  {DashBoard};