import mongoose, { Document, Model, Schema } from 'mongoose';

export type VipPlan = 'free' | 'monthly' | 'yearly' | 'lifetime';

export interface IUser {
  name: string;
  username: string;
  email: string;
  passwordHash: string;
  avatar: string;
  bio: string;
  relationshipGoal: string;
  interests: string[];
  vipPlan: VipPlan;
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserDocument extends IUser, Document {}

export interface PublicUser {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  relationshipGoal: string;
  interests: string[];
  vipPlan: VipPlan;
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      minlength: 2,
      maxlength: 40,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    avatar: {
      type: String,
      default: '',
      trim: true,
    },
    bio: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    relationshipGoal: {
      type: String,
      default: 'Meaningful Connection',
      trim: true,
      maxlength: 120,
    },
    interests: {
      type: [String],
      default: [],
    },
    vipPlan: {
      type: String,
      enum: ['free', 'monthly', 'yearly', 'lifetime'],
      default: 'free',
    },
    onboardingCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        ret.id = String(ret._id);
        delete ret._id;
        delete ret.__v;
        delete ret.passwordHash;
        return ret;
      },
    },
  }
);

userSchema.index({ createdAt: -1 });

export function toPublicUser(user: UserDocument): PublicUser {
  return {
    id: user._id.toString(),
    name: user.name,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
    bio: user.bio,
    relationshipGoal: user.relationshipGoal,
    interests: user.interests,
    vipPlan: user.vipPlan,
    onboardingCompleted: user.onboardingCompleted,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export const UserModel: Model<UserDocument> =
  mongoose.models.User || mongoose.model<UserDocument>('User', userSchema);
