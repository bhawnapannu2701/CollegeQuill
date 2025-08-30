import mongoose, { Schema, InferSchemaType } from "mongoose";

const AnswerSchema = new Schema(
  {
    authorName: { type: String, trim: true, maxlength: 80 },
    body: { type: String, required: true, trim: true, maxlength: 20000 },
    upvotes: { type: Number, default: 0 }
  },
  { _id: true, timestamps: { createdAt: true, updatedAt: false } }
);

const QuestionSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    body: { type: String, required: true, trim: true, maxlength: 40000 },
    subject: { type: String, required: true, trim: true, maxlength: 40 },
    semester: { type: Number, required: true, min: 1, max: 12 },
    tags: { type: [String], default: [] },
    upvotes: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    answers: { type: [AnswerSchema], default: [] }
  },
  { timestamps: true }
);

QuestionSchema.index({ title: "text", body: "text", tags: 1, subject: 1, semester: 1 });

export type Question = InferSchemaType<typeof QuestionSchema>;
export const QuestionModel =
  mongoose.models.Question || mongoose.model("Question", QuestionSchema);
