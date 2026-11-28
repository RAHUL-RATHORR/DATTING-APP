import http from 'http';
import app from './app';
import { connectDatabase, disconnectDatabase } from './config/db';
import { validateEnv } from './config/env';

async function startServer(): Promise<void> {
  const env = validateEnv();
  await connectDatabase(env.MONGODB_URI);

  const server: http.Server = app.listen(env.PORT, () => {
    console.info(
      `[server] AI Companion backend listening on port ${env.PORT} (${env.NODE_ENV})`
    );
  });

  const shutdown = async (signal: string) => {
    console.info(`[server] Received ${signal}. Shutting down gracefully...`);
    server.close(async (closeError) => {
      if (closeError) {
        console.error('[server] Error while closing HTTP server:', closeError);
      }
      try {
        await disconnectDatabase();
        process.exit(closeError ? 1 : 0);
      } catch (dbError) {
        console.error('[server] Error while disconnecting database:', dbError);
        process.exit(1);
      }
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

void startServer().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[server] Failed to start server: ${message}`);
  process.exit(1);
});
