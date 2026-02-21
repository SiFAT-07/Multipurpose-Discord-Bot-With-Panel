import { SlashCommandBuilder } from 'discord.js';
import { midSlash } from './slash/mid.js';
import { finalSlash } from './slash/final.js';
import { noticeSlash } from './slash/notice.js';
import { announceSlash } from './slash/announce.js';

export const slashCommands = [midSlash, finalSlash, noticeSlash, announceSlash];

export type SlashCommand = {
  data: SlashCommandBuilder;
  execute: (interaction: import('discord.js').ChatInputCommandInteraction) => Promise<void>;
};
