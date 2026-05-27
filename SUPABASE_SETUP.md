# CoralStone + Supabase + Vercel Deployment Guide

## Overview

This guide walks you through deploying the CoralStone website to **Vercel** with **Supabase** as the backend for video storage.

---

## Step 1: Create Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com) and sign up/login
2. Click **"New Project"**
3. Choose your organization, name it `coralstone`
4. Select a region close to your users (Sydney `ap-southeast-2` for Australia)
5. Save the database password somewhere secure
6. Wait for the project to be created

### Get Your Credentials

1. In your Supabase dashboard, go to **Project Settings → API**
2. Copy:
   - `Project URL` (e.g., `https://abcdefgh12345678.supabase.co`)
   - `anon public` API key

---

## Step 2: Create Storage Bucket for Videos

1. In Supabase dashboard, go to **Storage**
2. Click **"New Bucket"**
3. Name: `coralstone-videos`
4. Toggle **"Public bucket"** ON (needed for video URLs to work)
5. Click **"Create bucket"**

### Set Bucket Policies

1. Click on the `coralstone-videos` bucket
2. Go to **Policies** tab
3. Add these policies:

**SELECT (read) policy:**
- Policy name: `Allow public read`
- Allowed operation: `SELECT`
- Target roles: `anon, authenticated`
- Using expression: `true`

**INSERT (upload) policy:**
- Policy name: `Allow uploads to uploads folder`
- Allowed operation: `INSERT`
- Target roles: `anon, authenticated`
- With check expression: `(storage.foldername(name)) = 'uploads'`

**DELETE policy:**
- Policy name: `Allow deletes from uploads folder`
- Allowed operation: `DELETE`
- Target roles: `anon, authenticated`
- Using expression: `(storage.foldername(name)) = 'uploads'`

---

## Step 3: Configure Environment Variables

### For Local Development

1. Copy the example env file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and fill in your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-url.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

### For Vercel Deployment

1. Go to your Vercel project dashboard
2. Navigate to **Settings → Environment Variables**
3. Add:
   - `VITE_SUPABASE_URL` = your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase anon key

---

## Step 4: Deploy to Vercel

### Option A: Deploy from GitHub (Recommended)

1. Push your code to a GitHub repository
2. Go to [https://vercel.com](https://vercel.com) and sign up/login
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Framework preset: **Vite**
6. Set environment variables (from Step 3)
7. Click **"Deploy"**

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

### Important: Vercel Configuration

The project includes a `vercel.json` file that handles client-side routing:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

This ensures the `/admin/videos` route works correctly after deployment.

---

## Step 5: Access Video Manager

After deployment, navigate to:

```
https://your-vercel-domain.vercel.app/admin/videos
```

This is your internal video management page where you can:
- Upload customer testimonial videos
- Upload service demo videos
- Upload training/instructional videos
- Delete videos
- Preview videos

---

## Architecture

```
User Browser → Vercel CDN (static site)
                    ↓
              Supabase Storage (videos)
                    ↓
              Supabase CDN (video delivery)
```

- **Frontend**: Vite + React + Tailwind (hosted on Vercel)
- **Video Storage**: Supabase Storage bucket
- **Video Delivery**: Supabase CDN (cached, fast global delivery)
- **Database**: Supabase PostgreSQL (for future features like auth, customer data)

---

## Video Upload Limits

| Limit | Value |
|-------|-------|
| Max file size | 500MB (configurable in `VideoUploader.tsx`) |
| Allowed formats | MP4, MOV, AVI, WebM |
| Storage | Free tier: 1GB → Pro: 100GB |

---

## Security Notes

1. The `anon` key is safe to expose in the frontend — it's designed for public access
2. Bucket policies control what anonymous users can do
3. For production, consider adding authentication:
   - Use Supabase Auth for admin login
   - Restrict upload/delete to authenticated users only

---

## Future Enhancements

- [ ] Add Supabase Auth for admin-only video management
- [ ] Create public video gallery page (testimonials, demos)
- [ ] Add video categories/tags
- [ ] Track video analytics (views, engagement)
- [ ] Add customer logo carousel (from uploaded client logos)
