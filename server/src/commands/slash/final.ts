import { SlashCommandBuilder } from 'discord.js';
import { getLatestRoutine } from '../../services/routineService.js';
import { sendRoutineEmbed } from '../../utils/discordEmbeds.js';
import type { SlashCommand } from '../slashCommands.js';

export const finalSlash: SlashCommand = {
  data: new SlashCommandBuilder().setName('final').setDescription('Fetch the final routine'),
  execute: async (interaction) => {
    const routine = await getLatestRoutine('final', interaction.guild?.id);
    await sendRoutineEmbed(interaction, routine, 'Final Routine');
  }
};
