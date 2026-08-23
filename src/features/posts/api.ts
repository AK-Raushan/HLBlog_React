import { api } from "../../api/axios";

export const getPosts = async (page = 1, pageSize = 20) => {
  const res = await api.get(`/Posts?page=${page}&pageSize=${pageSize}`);
  return res.data;
};