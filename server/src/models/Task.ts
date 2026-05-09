import mongoose, { Document, Schema } from "mongoose";

// ITask extends Document so mongoose methods are available
export interface ITask extends Document {
  title: string;
  completed: boolean;
  createdAt: Date;
}

const TaskSchema = new Schema<ITask>({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export const TaskModel = mongoose.model<ITask>("Task", TaskSchema);