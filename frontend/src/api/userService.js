import API from "./userApi";



export const registerUser = (data) =>
    API.post("/register", data);

export const loginUser = (data) =>
    API.post("/login", data);






























// export const registerUser = (data) =>
//     API.post("/register", data);

// export const loginUser = (data) =>
//     API.post("/login", data);

// export const getAllUsers = () =>
//     API.get("/users");

// export const getUserById = (id) =>
//     API.get(`/users/${id}`);

// export const updateUser = (id, data) =>
//     API.put(`/users/${id}`, data);

// export const deleteUser = (id) =>
//     API.delete(`/users/${id}`);