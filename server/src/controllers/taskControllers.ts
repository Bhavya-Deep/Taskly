import { Request, Response } from "express"; // typed req and res
import { TaskModel } from "../models/Task";
import { CreateTaskDto } from "../types/task";

// Get all tasks
export const getTasks = async (req: Request, res: Response) => {
  try {
    const tasks = await TaskModel.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Create a task — req.body is typed as CreateTaskDto
export const createTask = async (
  req: Request<{}, {}, CreateTaskDto>,
  res: Response
) => {
  try {
    const { title } = req.body; // TypeScript knows this is a string
    const task = await TaskModel.create({ title });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Toggle completed
export const toggleTask = async (
  req: Request<{ id: string }>, // req.params.id is a string
  res: Response
) => {
  try {
    const task = await TaskModel.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Not found" });

    task.completed = !task.completed;
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete
export const deleteTask = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    await TaskModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};