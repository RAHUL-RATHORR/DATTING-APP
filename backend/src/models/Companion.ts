import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ICompanion {
  name: string;
  slug: string;
  avatar: string;
  gallery: string[];
  bio: string;
  personality: string;
  interests: string[];
  category: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CompanionDocument extends ICompanion, Document {}

const companionSchema = new Schema<CompanionDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 100,
    },
    avatar: {
      type: String,
      required: true,
      trim: true,
    },
    gallery: {
      type: [String],
      default: [],
    },
    bio: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    personality: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    interests: {
      type: [String],
      default: [],
    },
    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        ret.id = String(ret._id);
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

companionSchema.index({ isActive: 1, category: 1 });
companionSchema.index({ isActive: 1, personality: 1 });

export const CompanionModel: Model<CompanionDocument> =
  mongoose.models.Companion ||
  mongoose.model<CompanionDocument>('Companion', companionSchema);
