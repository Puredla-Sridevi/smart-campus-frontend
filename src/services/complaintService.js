import api from "../api/axios"
const createComplaint=(complaintData)=>{
return api.post("/complaints",complaintData);
}
const getMyComplaints=(page=0)=>{
    return api.get(`/complaints/my?pageNo=${page}&pageSize=5`);
}
const getComplaintById=(id)=>{
    return api.get(`/complaints/${id}`);
}
const getComplaintHistory=(id,page=0)=>{
return api.get(`/complaints/${id}/history?pageNo=${page}&pageSize=5`);
}
const getStudentStats=()=>{
   return api.get("/complaints/student/dashboard");
}
export {createComplaint,getMyComplaints,getComplaintById,getComplaintHistory,getStudentStats};