import axios from "axios";
const BASE = "taskly-2xkv-cq737iimk-bhavya-deeps-projects.vercel.app";
// Return type is Promise<Task[]> — TypeScript enforces this
export const fetchTasks = () => axios.get(BASE).then((res) => res.data);
export const createTask = (title) => axios.post(BASE, { title }).then((res) => res.data);
export const toggleTask = (id) => axios.patch(`${BASE}/${id}/toggle`).then((res) => res.data);
export const deleteTask = (id) => axios.delete(`${BASE}/${id}`).then((res) => res.data);
