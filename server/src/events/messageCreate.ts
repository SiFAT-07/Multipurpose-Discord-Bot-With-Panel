import { Message } from 'discord.js';
import { env } from '../config/env.js';
import { handlePrefixCommand } from '../commands/prefixCommands.js';

export const onMessageCreate = async (message: Message) => {
  if (message.author.bot || !message.content.startsWith(env.BOT_PREFIX)) {
    return;
  }

  const [commandName, ...args] = message.content.slice(env.BOT_PREFIX.length).trim().split(/\s+/);
  await handlePrefixCommand(commandName.toLowerCase(), args, message);
};
