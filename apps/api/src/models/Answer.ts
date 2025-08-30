import mongoose, { Schema, Document } from "mongoose";

export interface IAnswer extends Document {
  questionId: string;
  authorId: string; // Firebase UID
  body: string;
  upvotes: number;
  isHidden: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AnswerSchema = new Schema<IAnswer>(
  {
    questionId: { type: String, required: true, index: true },
    authorId: { type: String, required: true },
    body: { type: String, required: true },
    upvotes: { type: Number, default: 0 },
    isHidden: { type: Boolean, default: false }
  },
  { timestamps: true }
);

AnswerSchema.index({ questionId: 1, createdAt: -1 });

const Answer = mongoose.model<IAnswer>("Answer", AnswerSchema);
export default Answer;
