import { EmbedBuilder, TextBasedChannel, ChatInputCommandInteraction, ChannelType } from 'discord.js';
import type { RoutineDocument } from '../models/Routine.js';
import type { NoticeDocument } from '../models/Notice.js';

const buildRoutineEmbed = (routine: RoutineDocument | null, title: string) => {
  if (!routine) {
    return new EmbedBuilder().setTitle(title).setDescription('No routine found.');
  }

  return new EmbedBuilder()
    .setTitle(title)
    .setDescription(routine.content || routine.extractedText || 'No content available')
    .setFooter({ text: routine.pdfUrl ? `PDF: ${routine.pdfUrl}` : 'No PDF' })
    .setTimestamp(routine.updatedAt);
};

const buildNoticeEmbed = (notice: NoticeDocument | null) => {
  if (!notice) {
    return new EmbedBuilder().setTitle('Notice').setDescription('No notice found.');
  }

  return new EmbedBuilder()
    .setTitle(notice.title)
    .setDescription(notice.content || notice.extractedText || 'No content available')
    .setFooter({ text: notice.pdfUrl ? `PDF: ${notice.pdfUrl}` : 'No PDF' })
    .setTimestamp(notice.updatedAt);
};

export const sendRoutineEmbed = async (
  target: TextBasedChannel | ChatInputCommandInteraction,
  routine: RoutineDocument | null,
  title: string,
) => {
  const embed = buildRoutineEmbed(routine, title);
  if ('replied' in target) {
    if (target.replied || target.deferred) {
      await target.followUp({ embeds: [embed] });
    } else {
      await target.reply({ embeds: [embed] });
    }
  } else if ('send' in target) {
    await target.send({ embeds: [embed] });
  }
};

export const sendNoticeEmbed = async (
  target: TextBasedChannel | ChatInputCommandInteraction,
  notice: NoticeDocument | null,
) => {
  const embed = buildNoticeEmbed(notice);
  if ('replied' in target) {
    if (target.replied || target.deferred) {
      await target.followUp({ embeds: [embed] });
    } else {
      await target.reply({ embeds: [embed] });
    }
  } else if ('send' in target) {
    await target.send({ embeds: [embed] });
  }
};
