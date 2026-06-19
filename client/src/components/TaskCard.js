import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function TaskCard({ task, onToggle, onDelete }) {
    return (_jsxs("div", { className: "flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 shadow-sm", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("input", { type: "checkbox", checked: task.completed, onChange: () => onToggle(task._id), className: "w-4 h-4 accent-indigo-600 cursor-pointer" }), _jsx("span", { className: `text-sm font-medium ${task.completed ? "line-through text-gray-400" : "text-gray-800"}`, children: task.title })] }), _jsx("button", { onClick: () => onDelete(task._id), className: "text-xs text-red-400 hover:text-red-600 transition-colors", children: "Delete" })] }));
}
