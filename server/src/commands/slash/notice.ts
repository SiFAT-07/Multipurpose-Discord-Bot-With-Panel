import { SlashCommandBuilder } from 'discord.js';
import { getLatestNotice } from '../../services/noticeService.js';
import { sendNoticeEmbed } from '../../utils/discordEmbeds.js';
import type { SlashCommand } from '../slashCommands.js';

export const noticeSlash: SlashCommand = {
  data: new SlashCommandBuilder().setName('notice').setDescription('Fetch the latest notice'),
  execute: async (interaction) => {
    const notice = await getLatestNotice(interaction.guild?.id);
    await sendNoticeEmbed(interaction, notice);
  }
};
