import mongoose, { Schema, Document } from "mongoose";

export interface IBookmark extends Document {
  userId: string; // Firebase UID
  targetType: "note" | "question";
  targetId: string;
  createdAt: Date;
}

const BookmarkSchema = new Schema<IBookmark>(
  {
    userId: { type: String, required: true, index: true },
    targetType: { type: String, enum: ["note", "question"], required: true },
    targetId: { type: String, required: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

BookmarkSchema.index({ userId: 1, targetType: 1, targetId: 1 }, { unique: true });

const Bookmark = mongoose.model<IBookmark>("Bookmark", BookmarkSchema);
export default Bookmark;
