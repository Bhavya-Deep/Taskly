import { jsx as _jsx } from "react/jsx-runtime";
import TaskCard from "./TaskCard";
export default function TaskList({ tasks, loading, onToggle, onDelete }) {
    if (loading) {
        return (_jsx("p", { className: "text-sm text-gray-400 text-center py-8", children: "Loading tasks..." }));
    }
    if (tasks.length === 0) {
        return (_jsx("p", { className: "text-sm text-gray-400 text-center py-8", children: "No tasks yet. Add one above." }));
    }
    return (_jsx("div", { className: "flex flex-col gap-2", children: tasks.map((task) => (_jsx(TaskCard, { task: task, onToggle: onToggle, onDelete: onDelete }, task._id))) }));
}
