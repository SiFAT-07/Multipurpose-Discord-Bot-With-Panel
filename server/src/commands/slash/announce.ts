import { SlashCommandBuilder } from 'discord.js';
import type { SlashCommand } from '../slashCommands.js';
import { announceToChannel } from '../../services/announcementService.js';
import { isAdminMember } from '../../utils/permissions.js';

export const announceSlash: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('announce')
    .setDescription('Post an announcement')
    .addChannelOption((option) => option.setName('channel').setDescription('Target channel').setRequired(true))
    .addStringOption((option) => option.setName('message').setDescription('Announcement content').setRequired(true)),
  execute: async (interaction) => {
    if (!interaction.member || !isAdminMember(interaction.member)) {
      await interaction.reply({ content: 'You do not have permission to announce.', ephemeral: true });
      return;
    }
    const channel = interaction.options.getChannel('channel', true);
    const message = interaction.options.getString('message', true);
    await announceToChannel(interaction.guild, channel.id, message, interaction.user.id);
    await interaction.reply({ content: 'Announcement sent.', ephemeral: true });
  }
};
