import mongoose, { Schema, InferSchemaType } from "mongoose";

const NoteSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    body: { type: String, required: true, trim: true, maxlength: 20000 },
    subject: { type: String, required: true, trim: true, maxlength: 40 },
    semester: { type: Number, required: true, min: 1, max: 12 },
    tags: { type: [String], default: [] },
    upvotes: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Optional: basic indexes to speed up search
NoteSchema.index({ title: "text", body: "text", tags: 1, subject: 1, semester: 1 });

export type Note = InferSchemaType<typeof NoteSchema>;
export const NoteModel = mongoose.models.Note || mongoose.model("Note", NoteSchema);
