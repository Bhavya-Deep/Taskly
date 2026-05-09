import { useState } from "react";

interface TaskFormProps {
  onAdd: (title: string) => void; // clearly typed callback
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState<string>(""); // useState is generic

  const handleSubmit = (e: React.FormEvent) => { // typed event
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task..."
        className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <button
        type="submit"
        className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
      >
        Add
      </button>
    </form>
  );
}