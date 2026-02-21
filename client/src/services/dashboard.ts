import { api } from './api';

export const fetchLogs = async () => {
  const response = await api.get('/logs');
  return response.data as Array<{ action: string; timestamp: string }>;
};

export const fetchServers = async () => {
  const response = await api.get('/servers');
  return response.data as Array<{ guildId: string; name: string }>;
};

export const postAnnouncement = async (payload: {
  channelId: string;
  content: string;
  title: string;
  serverId: string;
}) => {
  const response = await api.post('/announcements', payload);
  return response.data;
};

export const uploadRoutine = async (data: FormData) => {
  const response = await api.post('/uploads/routines', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const uploadNotice = async (data: FormData) => {
  const response = await api.post('/uploads/notices', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};
