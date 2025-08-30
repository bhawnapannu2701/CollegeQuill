import mongoose from "mongoose";

export async function connectMongo(uri: string) {
  try {
    await mongoose.connect(uri);
    console.log("✅ MongoDB connected");
  } catch (err: any) {
    console.warn("⚠️ MongoDB connection failed (continuing without DB):", err?.message || err);
  }
}
