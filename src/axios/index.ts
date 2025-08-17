import axios from "axios";

export const api = axios.create({
  // baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api",
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "https://ai-interview-server.vercel.app/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});


// api.interceptors.request.use(
//   (config) => {
//     const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       console.warn("Unauthorized, redirecting to login...");
//     }

//     return Promise.reject(error);
//   }
// );

