import mongoose, { Schema, Document } from "mongoose";

export interface IQuiz extends Document {
  title: string;
  questions: string[];
  createdBy: string;
  type?: string;
}

const quizSchema = new Schema<IQuiz>({
  title: { type: String, required: true },
  questions: { type: [String], required: true },
  createdBy: { type: String, required: true },
  type: { type: String }
});

export default mongoose.model<IQuiz>("Quiz", quizSchema);
