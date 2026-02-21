import { SlashCommandBuilder } from 'discord.js';
import { getLatestRoutine } from '../../services/routineService.js';
import { sendRoutineEmbed } from '../../utils/discordEmbeds.js';
import type { SlashCommand } from '../slashCommands.js';

export const midSlash: SlashCommand = {
  data: new SlashCommandBuilder().setName('mid').setDescription('Fetch the mid routine'),
  execute: async (interaction) => {
    const routine = await getLatestRoutine('mid', interaction.guild?.id);
    await sendRoutineEmbed(interaction, routine, 'Mid Routine');
  }
};
