import mongoose, { Schema, Document } from "mongoose";

export interface ISiteSetting extends Document {
  allowSignups: boolean;
  featuredTags: string[];
  announcement?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SiteSettingSchema = new Schema<ISiteSetting>(
  {
    allowSignups: { type: Boolean, default: true },
    featuredTags: [{ type: String }],
    announcement: { type: String }
  },
  { timestamps: true }
);

const SiteSetting = mongoose.model<ISiteSetting>("SiteSetting", SiteSettingSchema);
export default SiteSetting;
