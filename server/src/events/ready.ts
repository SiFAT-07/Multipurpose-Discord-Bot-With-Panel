import { Client, REST, Routes } from 'discord.js';
import { env } from '../config/env.js';
import { slashCommands } from '../commands/slashCommands.js';

export const onReady = async (client: Client) => {
  console.log(`Logged in as ${client.user?.tag}`);

  const rest = new REST({ version: '10' }).setToken(env.DISCORD_TOKEN);
  const commandData = slashCommands.map((command) => command.data.toJSON());

  if (env.DISCORD_GUILD_ID) {
    await rest.put(Routes.applicationGuildCommands(env.DISCORD_CLIENT_ID, env.DISCORD_GUILD_ID), {
      body: commandData
    });
  } else {
    await rest.put(Routes.applicationCommands(env.DISCORD_CLIENT_ID), { body: commandData });
  }
};
