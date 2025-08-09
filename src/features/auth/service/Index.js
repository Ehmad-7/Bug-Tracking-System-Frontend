import axiosInstance from "@/api/axiosInstance";

// USERS
export const getUsers =  () => {
  return axiosInstance.get("/users");
 
};

export const deleteUser =  (id) => {
  return axiosInstance.delete(`/users/${id}`);
};

export const updateUser =  (id, payload) => {
  return axiosInstance.put(`/users/${id}`, payload);
 
};

export const newUser=(formData)=>{
  return axiosInstance.post("/auth/register", formData)
}

export const loginUser=(formData)=>{
  return axiosInstance.post("/auth/login", formData);
}