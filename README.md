# Discord Bot + Admin Panel

Production-ready multipurpose Discord bot with a web admin panel.

## Tech Stack
- Node.js + TypeScript
- Discord.js v14
- Express API + MongoDB (Mongoose)
- React (Vite) admin panel
- JWT auth, Multer uploads, pdf-parse

## Setup
1) Copy environment file and update values:
   - Create `.env` in `/server` using `.env.example` as a template.
2) Install dependencies:
   - `/server`: `npm install`
   - `/client`: `npm install`
3) Run development servers:
   - `/server`: `npm run dev`
   - `/server` bot: `npm run dev:bot`
   - `/client`: `npm run dev`

## Build
- Server: `npm run build` then `npm start`
- Bot: `npm run build` then `npm run start:bot`
- Client: `npm run build` then `npm run preview`

## Docker
- `docker-compose up --build`

## Features
- Slash and prefix commands: mid, final, notice, announce
- PDF upload and parsing for routines and notices
- JWT-protected admin panel with role-based access
- Logs and multi-server support

## Admin Users
Create a user record in MongoDB with a bcrypt-hashed password and role `admin` or `super_admin`.

