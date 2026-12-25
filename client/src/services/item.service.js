import { request } from "./api";

export const getItems = () => request("/api/items");
export const createItem = (body) => request("/api/items", { method: "POST", body });
export const deleteItem = (id) => request(`/api/items/${id}`, { method: "DELETE" });