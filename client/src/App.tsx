import { useState, useEffect } from "react";
import { Task } from "./types/task";
import * as api from "./api/taskApi";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    api.fetchTasks().then((data) => {
      setTasks(data);
      setLoading(false);
    });
  }, []);

  const handleAdd = async (title: string) => {
    const newTask = await api.createTask(title);
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggle = async (id: string) => {
    const updated = await api.toggleTask(id);
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
  };

  const handleDelete = async (id: string) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-md">
        <h1 className="text-5xl text-center font-semibold text-gray-900 mb-2">Tasks</h1>
        <p className="text-sm text-center text-gray-500 mb-6">Built with TypeScript + MERN</p>

        <TaskForm onAdd={handleAdd} />

        <TaskList
          tasks={tasks}
          loading={loading}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
