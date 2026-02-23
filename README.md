<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/3aa918bf-7b1d-4cc6-bbe3-7abce82bddbe

## Setup & Running

**Prerequisites:** Node.js, Supabase Account

### 1. Supabase Initialization
1. Create a new project in [Supabase](https://supabase.com/).
2. Go to the **SQL Editor** and run the contents of [`supabase_setup.sql`](./supabase_setup.sql).
3. Go to **Project Settings > API** and copy your `Project URL`, `anon public key`, and `service_role key`.
4. Create a `.env` file (copied from `.env.example` or use the one generated) and paste your keys.

### 2. Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the backend server (connects to Supabase):
   ```bash
   npm run server
   ```
3. In a separate terminal, start the frontend:
   ```bash
   npm run dev
   ```

### 3. Integrated App
- **Frontend**: React + Vite (Port 3000)
- **Backend**: Express + Supabase (Port 5000)
- **Database**: Supabase (PostgreSQL)

The frontend is configured to proxy `/api` requests to the backend server.

