import { request } from "./api";

export const registerUser = (body) => request("/api/auth/register", { method: "POST", body });
export const loginUser = (body) => request("/api/auth/login", { method: "POST", body });
export const getCurrentUser = () => request("/api/auth/me");