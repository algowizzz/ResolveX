import { app } from './app';
import { connectDatabase } from './config/database';
import { env } from './config/env';

const start = async (): Promise<void> => {
  await connectDatabase();
  app.listen(env.port, () => {
    console.log(`BugFlow backend listening on port ${env.port}`);
  });
};

start().catch((error: Error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});
