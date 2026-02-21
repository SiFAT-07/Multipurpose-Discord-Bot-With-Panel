import { connectDb } from './config/db.js';
import { env } from './config/env.js';
import { createBotClient } from './bot/client.js';

const startBot = async () => {
  await connectDb();
  const client = createBotClient();
  await client.login(env.DISCORD_TOKEN);
};

startBot().catch((error) => {
  console.error('Failed to start bot', error);
  process.exit(1);
});
