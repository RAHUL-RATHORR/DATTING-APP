import mongoose from 'mongoose';
import { AppError } from '../utils/AppError';

export type DatabaseStatus =
  | 'disconnected'
  | 'connected'
  | 'connecting'
  | 'disconnecting';

let listenersAttached = false;

function attachConnectionListeners(): void {
  if (listenersAttached) {
    return;
  }
  listenersAttached = true;

  mongoose.connection.on('error', (error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[database] MongoDB connection error: ${message}`);
  });

  mongoose.connection.on('disconnected', () => {
    if (process.env.NODE_ENV !== 'test') {
      console.warn('[database] MongoDB disconnected');
    }
  });
}

export async function connectDatabase(uri?: string): Promise<typeof mongoose> {
  const connectionUri = (uri ?? process.env.MONGODB_URI ?? '').trim();

  if (!connectionUri) {
    throw new AppError(
      'MONGODB_URI is not configured',
      500,
      'DATABASE_CONFIG_ERROR'
    );
  }

  if (
    !connectionUri.startsWith('mongodb://') &&
    !connectionUri.startsWith('mongodb+srv://')
  ) {
    throw new AppError(
      'MONGODB_URI must use the mongodb:// or mongodb+srv:// scheme',
      500,
      'DATABASE_CONFIG_ERROR'
    );
  }

  attachConnectionListeners();
  mongoose.set('strictQuery', true);

  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  await mongoose.connect(connectionUri, {
    serverSelectionTimeoutMS: 5000,
    maxPoolSize: 10,
  });

  if (process.env.NODE_ENV !== 'test') {
    console.info('[database] Connected to MongoDB');
  }

  return mongoose;
}

export async function disconnectDatabase(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

export function getDatabaseStatus(): DatabaseStatus {
  switch (mongoose.connection.readyState) {
    case 1:
      return 'connected';
    case 2:
      return 'connecting';
    case 3:
      return 'disconnecting';
    default:
      return 'disconnected';
  }
}
