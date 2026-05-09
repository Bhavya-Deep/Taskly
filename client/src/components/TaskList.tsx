import { Task } from "../types/task";
import TaskCard from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({ tasks, loading, onToggle, onDelete }: TaskListProps) {
  if (loading) {
    return (
      <p className="text-sm text-gray-400 text-center py-8">
        Loading tasks...
      </p>
    );
  }

  if (tasks.length === 0) {
    return (
      <p className="text-sm text-gray-400 text-center py-8">
        No tasks yet. Add one above.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}