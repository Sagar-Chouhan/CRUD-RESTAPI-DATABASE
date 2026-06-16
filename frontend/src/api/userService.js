import API from "./userApi";

export const registerUser = (data) => API.post("/register", data);
export const loginUser = (data) => API.post("/login", data);
export const getAllUsers = () => API.get("/");
export const getUserById = (id) => API.get(`/${id}`);
export const updateUser = (id, data) => API.put(`/${id}`, data);
export const deleteUser = (id) => API.delete(`/${id}`);