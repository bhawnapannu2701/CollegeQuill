import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  uid: string;               // Firebase UID
  email: string;
  name?: string;
  picture?: string;
  role: "student" | "mod" | "admin";
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    uid: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    name: { type: String },
    picture: { type: String },
    role: { type: String, enum: ["student", "mod", "admin"], default: "student" }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

UserSchema.index({ uid: 1 });
UserSchema.index({ email: 1 });

const User = mongoose.model<IUser>("User", UserSchema);
export default User;
