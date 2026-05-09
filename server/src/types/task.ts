// This is the "contract" — both client and server agree on this shape
export interface Task {
  _id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

// What the frontend sends when creating a task (no _id yet)
export interface CreateTaskDto {
  title: string;
}