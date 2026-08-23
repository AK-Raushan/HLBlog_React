import axios from "axios";

export const api = axios.create({
  baseURL: "https://localhost:7098/api/",
  withCredentials: true,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  headers: {
    origin: "http://localhost:5173",
  },
});

export const apiOne = axios.create({
  baseURL: "https://demovchatanjan.metered.live/api/v1",
  withCredentials: true,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
});