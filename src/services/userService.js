import api from "../api/axios";
const getStaff=(page=0)=>{
    return api.get(`/users/admin/staff?pageNo=${page}&pageSize=5`);
}
const createStaff=(StaffData)=>{
    return api.post("/users/admin/staff",StaffData)
}
export {getStaff,createStaff};