import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const getTasks = () => API.get("/tasks");
export const createTask = (taskData) => API.post("/tasks", taskData);
export const updateTask = (id, updatedData) => API.patch(`/tasks/${id}`, updatedData);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);