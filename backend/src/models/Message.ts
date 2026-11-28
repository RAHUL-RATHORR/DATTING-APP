import mongoose, { Document, Model, Schema, Types } from 'mongoose';

export type MessageSenderType = 'user' | 'companion' | 'system';
export type MessageContentType = 'text' | 'image' | 'voice' | 'system';

export interface IMessage {
  conversationId: Types.ObjectId;
  senderType: MessageSenderType;
  content: string;
  messageType: MessageContentType;
  isRead: boolean;
  createdAt: Date;
}

export interface MessageDocument extends IMessage, Document {}

const messageSchema = new Schema<MessageDocument>(
  {
    conversationId: {
      type: Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
    },
    senderType: {
      type: String,
      enum: ['user', 'companion', 'system'],
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    messageType: {
      type: String,
      enum: ['text', 'image', 'voice', 'system'],
      default: 'text',
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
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

messageSchema.index({ conversationId: 1, createdAt: 1 });
messageSchema.index({ conversationId: 1, isRead: 1 });

export const MessageModel: Model<MessageDocument> =
  mongoose.models.Message ||
  mongoose.model<MessageDocument>('Message', messageSchema);
