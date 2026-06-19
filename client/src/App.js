import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import * as api from "./api/taskApi";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
export default function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        api.fetchTasks().then((data) => {
            setTasks(data);
            setLoading(false);
        });
    }, []);
    const handleAdd = async (title) => {
        const newTask = await api.createTask(title);
        setTasks((prev) => [newTask, ...prev]);
    };
    const handleToggle = async (id) => {
        const updated = await api.toggleTask(id);
        setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    };
    const handleDelete = async (id) => {
        await api.deleteTask(id);
        setTasks((prev) => prev.filter((t) => t._id !== id));
    };
    return (_jsx("div", { className: "min-h-screen bg-gray-50 flex items-start justify-center pt-16 px-4", children: _jsxs("div", { className: "w-full max-w-md", children: [_jsx("h1", { className: "text-5xl text-center font-semibold text-gray-900 mb-2", children: "Tasks" }), _jsx("p", { className: "text-sm text-center text-gray-500 mb-6", children: "Built with TypeScript + MERN" }), _jsx(TaskForm, { onAdd: handleAdd }), _jsx(TaskList, { tasks: tasks, loading: loading, onToggle: handleToggle, onDelete: handleDelete })] }) }));
}
