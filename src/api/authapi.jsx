import api from "./axiosinstance";

const AuthApi = {
    login : (data) => api.post("/auth/signin" , data),
    register : (user) => api.post("/auth/signup" , user)
}

export default AuthApi;