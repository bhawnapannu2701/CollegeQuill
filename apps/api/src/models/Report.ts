import mongoose, { Schema, Document } from "mongoose";

export interface IReport extends Document {
  targetType: "note" | "question" | "answer";
  targetId: string;
  reporterId: string; // Firebase UID
  reason: string;
  status: "open" | "closed";
  createdAt: Date;
}

const ReportSchema = new Schema<IReport>(
  {
    targetType: { type: String, enum: ["note", "question", "answer"], required: true },
    targetId: { type: String, required: true },
    reporterId: { type: String, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ["open", "closed"], default: "open" }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

ReportSchema.index({ targetType: 1, targetId: 1 });
ReportSchema.index({ status: 1, createdAt: -1 });

const Report = mongoose.model<IReport>("Report", ReportSchema);
export default Report;
