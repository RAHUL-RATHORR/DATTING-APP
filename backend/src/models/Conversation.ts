import mongoose, { Document, Model, Schema, Types } from 'mongoose';

export interface IConversation {
  userId: Types.ObjectId;
  companionId: Types.ObjectId;
  lastMessage: string;
  lastMessageAt: Date;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ConversationDocument extends IConversation, Document {}

const conversationSchema = new Schema<ConversationDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    companionId: {
      type: Schema.Types.ObjectId,
      ref: 'Companion',
      required: true,
    },
    lastMessage: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    lastMessageAt: {
      type: Date,
      default: Date.now,
    },
    unreadCount: {
      type: Number,
      default: 0,
      min: 0,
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

conversationSchema.index({ userId: 1, companionId: 1 }, { unique: true });
conversationSchema.index({ userId: 1, lastMessageAt: -1 });

export const ConversationModel: Model<ConversationDocument> =
  mongoose.models.Conversation ||
  mongoose.model<ConversationDocument>('Conversation', conversationSchema);
