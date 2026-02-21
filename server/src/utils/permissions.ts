import type { GuildMember } from 'discord.js';
import { env } from '../config/env.js';

export const isAdminMember = (member: GuildMember): boolean => {
  return member.roles.cache.some((role) => role.name === env.ADMIN_ROLE_NAME);
};
