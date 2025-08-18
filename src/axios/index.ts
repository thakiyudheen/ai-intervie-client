import axios from "axios";

export const api = axios.create({
  // baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api",
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "https://ai-interview-server.vercel.app/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});


