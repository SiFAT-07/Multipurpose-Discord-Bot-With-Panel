import { Message } from 'discord.js';
import { sendRoutineEmbed } from '../utils/discordEmbeds.js';
import { getLatestRoutine } from '../services/routineService.js';
import { getLatestNotice } from '../services/noticeService.js';
import { sendNoticeEmbed } from '../utils/discordEmbeds.js';
import { announceToChannel } from '../services/announcementService.js';
import { isAdminMember } from '../utils/permissions.js';

export const handlePrefixCommand = async (command: string, args: string[], message: Message) => {
  switch (command) {
    case 'mid': {
      const routine = await getLatestRoutine('mid', message.guild?.id);
      await sendRoutineEmbed(message.channel, routine, 'Mid Routine');
      break;
    }
    case 'final': {
      const routine = await getLatestRoutine('final', message.guild?.id);
      await sendRoutineEmbed(message.channel, routine, 'Final Routine');
      break;
    }
    case 'notice': {
      const notice = await getLatestNotice(message.guild?.id);
      await sendNoticeEmbed(message.channel, notice);
      break;
    }
    case 'announce': {
      if (!message.member || !isAdminMember(message.member)) {
        await message.reply('You do not have permission to announce.');
        return;
      }
      const [channelId, ...contentParts] = args;
      if (!channelId || contentParts.length === 0) {
        await message.reply('Usage: !announce <channelId> <message>');
        return;
      }
      await announceToChannel(message.guild, channelId, contentParts.join(' '), message.author.id);
      await message.reply('Announcement sent.');
      break;
    }
    default:
      await message.reply('Unknown command.');
  }
};
