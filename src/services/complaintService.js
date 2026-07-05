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
const getStaffStats=()=>{
    return api.get("/complaints/staff/dashboard");
}
const getComplaintAssignedToMe=(page=0)=>{
    return api.get(`/complaints/assigned-to-me?pageNo=${page}&pageSize=5`);
}
const getComplaintAssignedToMeById=(id)=>{
return api.get(`/complaints/assigned-to-me/${id}`);
}
const updateComplaintStatus=(id,statusData)=>{
    return api.put(`/complaints/${id}/status`,statusData);
}
const getAdminStats=()=>{
    return api.get("/complaints/dashboard");
}
const getAllComplaints=(page=0)=>{
    return api.get(`/complaints/all?pageNo=${page}&pageSize=5`);
}
export {createComplaint,getMyComplaints,getComplaintById,
    getComplaintHistory,getStudentStats,getStaffStats,getComplaintAssignedToMe,
    getComplaintAssignedToMeById,updateComplaintStatus,getAdminStats,getAllComplaints};