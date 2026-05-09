import { Task } from "../types/task";

// TypeScript enforces what props this component needs
interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task._id)}
          className="w-4 h-4 accent-indigo-600 cursor-pointer"
        />
        <span
          className={`text-sm font-medium ${
            task.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {task.title}
        </span>
      </div>
      <button
        onClick={() => onDelete(task._id)}
        className="text-xs text-red-400 hover:text-red-600 transition-colors"
      >
        Delete
      </button>
    </div>
  );
}