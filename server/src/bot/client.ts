import { Client, GatewayIntentBits, Partials } from 'discord.js';
import { onReady } from '../events/ready.js';
import { onInteractionCreate } from '../events/interactionCreate.js';
import { onMessageCreate } from '../events/messageCreate.js';

export const createBotClient = (): Client => {
  const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
    partials: [Partials.Channel]
  });

  client.once('ready', onReady);
  client.on('interactionCreate', onInteractionCreate);
  client.on('messageCreate', onMessageCreate);

  return client;
};
