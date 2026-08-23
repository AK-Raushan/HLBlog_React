
import { api, apiOne } from "../../api/axios";
import type { LoginRequest, TURNRequest } from "./types";


export const login = async (data: LoginRequest) => {
  const payload ={
    email: data.email,
    password: data.password
  }
  const response = await api.post("/auth/login", payload);
  return response.data;
};
export const createTURN = async (data: TURNRequest) => {
  const response = await apiOne.post("/turn/credential", data);
  return response.data;
};

export const getCurrentUser = async () => {
  const res = await api.get("/auth/me");
  return res.data;
// const data = {
//   "id": 1,
//   "username": "admin",
//   "email": ""
// }
//   return data;
};

export const register = (data: any) => api.post("/auth/register", data);

// <icon name="" >
