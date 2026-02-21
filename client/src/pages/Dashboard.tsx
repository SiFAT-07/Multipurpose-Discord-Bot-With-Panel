import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  fetchLogs,
  fetchServers,
  postAnnouncement,
  uploadNotice,
  uploadRoutine,
} from '../services/dashboard';

const Dashboard = () => {
  const { logout } = useAuth();
  const [logs, setLogs] = useState<Array<{ action: string; timestamp: string }>>([]);
  const [servers, setServers] = useState<Array<{ guildId: string; name: string }>>([]);
  const [announcement, setAnnouncement] = useState({
    title: '',
    content: '',
    channelId: '',
    serverId: '',
  });
  const [status, setStatus] = useState('');

  useEffect(() => {
    const load = async () => {
      const [logsResponse, serversResponse] = await Promise.all([fetchLogs(), fetchServers()]);
      setLogs(logsResponse);
      setServers(serversResponse);
    };
    load();
  }, []);

  const handleAnnouncement = async (event: React.FormEvent) => {
    event.preventDefault();
    await postAnnouncement({
      title: announcement.title || 'Announcement',
      content: announcement.content,
      channelId: announcement.channelId,
      serverId: announcement.serverId,
    });
    setStatus('Announcement sent');
  };

  const handleUpload = async (
    event: React.FormEvent<HTMLFormElement>,
    type: 'routine' | 'notice',
  ) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (type === 'routine') {
      await uploadRoutine(form);
      setStatus('Routine uploaded');
    } else {
      await uploadNotice(form);
      setStatus('Notice uploaded');
    }
    event.currentTarget.reset();
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Command Center</h1>
          <p className="muted">Manage routines, notices, and announcements.</p>
        </div>
        <button className="ghost" onClick={logout}>
          Logout
        </button>
      </header>

      {status && <div className="status">{status}</div>}

      <section className="panel">
        <h2>Post Announcement</h2>
        <form className="form grid" onSubmit={handleAnnouncement}>
          <label>
            Server ID
            <input
              value={announcement.serverId}
              onChange={(event) =>
                setAnnouncement({ ...announcement, serverId: event.target.value })
              }
              required
            />
          </label>
          <label>
            Channel ID
            <input
              value={announcement.channelId}
              onChange={(event) =>
                setAnnouncement({ ...announcement, channelId: event.target.value })
              }
              required
            />
          </label>
          <label className="span-2">
            Title
            <input
              value={announcement.title}
              onChange={(event) => setAnnouncement({ ...announcement, title: event.target.value })}
            />
          </label>
          <label className="span-2">
            Message
            <div
              className="rich-editor"
              contentEditable
              suppressContentEditableWarning
              onInput={(event) =>
                setAnnouncement({
                  ...announcement,
                  content: (event.currentTarget as HTMLDivElement).innerHTML,
                })
              }
            />
          </label>
          <button className="primary span-2" type="submit">
            Send Announcement
          </button>
        </form>
      </section>

      <section className="panel grid-2">
        <div>
          <h2>Upload Routine PDF</h2>
          <form className="form" onSubmit={(event) => handleUpload(event, 'routine')}>
            <label>
              Routine Type
              <select name="type" required>
                <option value="mid">Mid</option>
                <option value="final">Final</option>
              </select>
            </label>
            <label>
              Server ID
              <input name="serverId" required />
            </label>
            <label>
              Optional Content
              <textarea name="content" />
            </label>
            <label>
              PDF File
              <input name="file" type="file" accept="application/pdf" required />
            </label>
            <button className="primary" type="submit">
              Upload Routine
            </button>
          </form>
        </div>
        <div>
          <h2>Upload Notice PDF</h2>
          <form className="form" onSubmit={(event) => handleUpload(event, 'notice')}>
            <label>
              Title
              <input name="title" required />
            </label>
            <label>
              Server ID
              <input name="serverId" required />
            </label>
            <label>
              Optional Content
              <textarea name="content" />
            </label>
            <label>
              PDF File
              <input name="file" type="file" accept="application/pdf" required />
            </label>
            <button className="primary" type="submit">
              Upload Notice
            </button>
          </form>
        </div>
      </section>

      <section className="panel">
        <h2>Servers</h2>
        <div className="list">
          {servers.map((server) => (
            <div key={server.guildId} className="list-item">
              <span>{server.name}</span>
              <span className="muted">{server.guildId}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Recent Logs</h2>
        <div className="list">
          {logs.map((log, index) => (
            <div key={`${log.action}-${index}`} className="list-item">
              <span>{log.action}</span>
              <span className="muted">{new Date(log.timestamp).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
