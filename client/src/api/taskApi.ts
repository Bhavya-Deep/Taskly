import axios from "axios";
import { Task } from "../types/task";

const BASE = "taskly-2xkv-cq737iimk-bhavya-deeps-projects.vercel.app";

// Return type is Promise<Task[]> — TypeScript enforces this
export const fetchTasks = (): Promise<Task[]> =>
  axios.get(BASE).then((res) => res.data);

export const createTask = (title: string): Promise<Task> =>
  axios.post(BASE, { title }).then((res) => res.data);

export const toggleTask = (id: string): Promise<Task> =>
  axios.patch(`${BASE}/${id}/toggle`).then((res) => res.data);

export const deleteTask = (id: string): Promise<void> =>
  axios.delete(`${BASE}/${id}`).then((res) => res.data);