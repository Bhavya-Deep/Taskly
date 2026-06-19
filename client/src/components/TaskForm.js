import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
export default function TaskForm({ onAdd }) {
    const [title, setTitle] = useState(""); // useState is generic
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim())
            return;
        onAdd(title.trim());
        setTitle("");
    };
    return (_jsxs("form", { onSubmit: handleSubmit, className: "flex gap-2 mb-6", children: [_jsx("input", { type: "text", value: title, onChange: (e) => setTitle(e.target.value), placeholder: "Add a task...", className: "flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400" }), _jsx("button", { type: "submit", className: "px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors", children: "Add" })] }));
}
