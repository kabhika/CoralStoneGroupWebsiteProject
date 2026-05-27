# CoralStone Website - Publishing Guide

## Table of Contents
1. [Quick Info Update](#1-info-update)
2. [GitHub Setup](#2-github-setup)
3. [Calendar Integration (Microsoft 365)](#3-calendar-integration)
4. [Email Forwarding Setup](#4-email-forwarding)
5. [Deploy to Vercel](#5-deploy-to-vercel)
6. [Supabase for Video Uploads](#6-supabase-video-uploads)
7. [Future Updates Workflow](#7-future-updates)

---

## 1. Info Update

Before publishing, update your contact details in one file:

**File:** `src/config/contact.ts`

```typescript
export const CONTACT = {
  companyName: "CoralStone Services Group",
  location: "Sydney, New South Wales, Australia",
  phone: "+61 4XX XXX XXX",      // ← UPDATE THIS with your real number
  email: "hello@coralstonegroup.com.au",
  emailForward: "abhishek.sinha@coralstonegroup.com.au",
  hours: "Mon-Fri, 8am-6pm AEST",
  year: "2025",
  
  // Calendar URL - see Section 3 below
  calendarUrl: "#contact",  // ← Will be updated after setting up Microsoft Bookings
  
  supabaseUrl: "",
  supabaseAnonKey: "",
} as const;
```

After updating, commit:
```bash
git add src/config/contact.ts
git commit -m "Update contact details"
git push origin main
```

---

## 2. GitHub Setup

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `coralstone-website`
3. Set to **Private** (recommended)
4. Do NOT initialize with README (we already have one)
5. Click **Create repository**

### Step 2: Push Your Code
```bash
cd /path/to/coralstone-website

# Add your GitHub repo as remote
git remote add origin https://github.com/YOUR_USERNAME/coralstone-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Future Updates Workflow
```bash
# After making any code changes:
git add .
git commit -m "Description of changes"
git push origin main

# Vercel will auto-deploy on every push!
```

---

## 3. Calendar Integration (Microsoft 365)

### Option A: Microsoft Bookings (Recommended - Free with M365)

1. Go to https://outlook.office365.com/bookings
2. Sign in with your Microsoft 365 account
3. Click **"Create a booking page"**
4. Business name: **CoralStone Services Group**
5. Services to offer:
   - Free IT Consultation (30 min)
   - On-site Visit (60 min)
   - Remote Support (30 min)
6. Set your availability (Mon-Fri, 8am-6pm AEST)
7. Click **Save**
8. Copy the public booking URL

### Option B: Calendly (Alternative)

1. Sign up at https://calendly.com with your work email
2. Create event types for consultations
3. Copy your Calendly link

### Update the Website

Paste your booking URL into `src/config/contact.ts`:

```typescript
calendarUrl: "https://outlook.office365.com/owa/calendar/...your-bookings-url...",
```

Then push to GitHub:
```bash
git add src/config/contact.ts
git commit -m "Add calendar booking link"
git push origin main
```

Both **"Book Free Consult"** buttons (Navbar and Hero) will now link directly to your calendar.

---

## 4. Email Forwarding Setup

You want `hello@coralstonegroup.com.au` to forward to `abhishek.sinha@coralstonegroup.com.au`.

### Option A: Microsoft 365 Admin Center (Recommended if you have M365)

1. Go to https://admin.microsoft.com
2. Navigate to **Exchange** > **Mail flow** > **Rules**
3. Click **New rule** > **Create a new rule**
4. Name: "Forward hello to Abhishek"
5. Condition: **The recipient is** `hello@coralstonegroup.com.au`
6. Action: **Redirect the message to** `abhishek.sinha@coralstonegroup.com.au`
7. Save the rule

### Option B: Your Domain Registrar

If you bought `coralstonegroup.com.au` through a registrar (e.g., CrazyDomains, VentraIP, GoDaddy):

1. Log into your domain registrar's control panel
2. Find **Email Forwarding** or **DNS Management**
3. Add a forward: `hello@coralstonegroup.com.au` → `abhishek.sinha@coralstonegroup.com.au`
4. Save

### Option C: Google Workspace / Gmail

If using Google Workspace:
1. Go to https://admin.google.com
2. **Apps** > **Google Workspace** > **Gmail**
3. **Default Routing** > **Add setting**
4. Add a routing rule to forward `hello@` to `abhishek.sinha@`

---

## 5. Deploy to Vercel

### Step 1: Connect GitHub to Vercel

1. Go to https://vercel.com/signup
2. Sign up with your **GitHub account**
3. Click **"Add New Project"**
4. Select your `coralstone-website` repo
5. Framework preset: **Vite**
6. Click **Deploy**

### Step 2: Configure Environment Variables

1. In Vercel dashboard, go to **Settings** > **Environment Variables**
2. Add:
   - `VITE_SUPABASE_URL` = (from Supabase - see Section 6)
   - `VITE_SUPABASE_ANON_KEY` = (from Supabase - see Section 6)
3. Click **Save** and **Redeploy**

### Auto-Deploy

Vercel will automatically redeploy every time you push to GitHub. Zero manual work needed after setup.

### Custom Domain

1. In Vercel dashboard, go to **Domains**
2. Add: `coralstonegroup.com.au`
3. Follow Vercel's DNS instructions to point your domain
4. DNS changes take 24-48 hours to propagate

---

## 6. Supabase for Video Uploads

### Step 1: Create Supabase Project

1. Go to https://app.supabase.com and sign up
2. Click **"New Project"**
3. Name: `coralstone`
4. Region: `Sydney (ap-southeast-2)`
5. Save the database password

### Step 2: Create Storage Bucket

1. In Supabase dashboard, go to **Storage**
2. Click **"New Bucket"**
3. Name: `coralstone-videos`
4. Toggle **"Public bucket"** ON
5. Click **Create bucket**

### Step 3: Set Bucket Policies

1. Click on the `coralstone-videos` bucket
2. Go to **Policies** tab
3. Add these policies:

**SELECT (read):**
- Policy name: `Allow public read`
- Allowed operation: `SELECT`
- Target roles: `anon, authenticated`
- Using expression: `true`

**INSERT (upload):**
- Policy name: `Allow uploads`
- Allowed operation: `INSERT`
- Target roles: `anon, authenticated`
- With check: `(storage.foldername(name)) = 'uploads'`

**DELETE:**
- Policy name: `Allow deletes`
- Allowed operation: `DELETE`
- Target roles: `anon, authenticated`
- Using expression: `(storage.foldername(name)) = 'uploads'`

### Step 4: Get Credentials

1. Go to **Project Settings** > **API**
2. Copy:
   - `Project URL`
   - `anon public` key

### Step 5: Update Website Config

Update `src/config/contact.ts`:
```typescript
supabaseUrl: "https://your-project.supabase.co",
supabaseAnonKey: "your-anon-key",
```

Also update `.env`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Step 6: Push to GitHub
```bash
git add src/config/contact.ts .env
git commit -m "Add Supabase configuration"
git push origin main
```

---

## 7. Future Updates Workflow

After everything is set up, making updates is simple:

```bash
# 1. Make your code changes
# 2. Update src/config/contact.ts if needed
# 3. Build locally to test
npm run build

# 4. Commit and push
git add .
git commit -m "Description of what changed"
git push origin main

# 5. Vercel auto-deploys!
# Visit https://coralstonegroup.com.au to see changes live
```

---

## Summary Checklist

| Task | Status | Where |
|------|--------|-------|
| Update phone number | Manual | `src/config/contact.ts` |
| Set up Microsoft Bookings calendar | Manual | https://outlook.office365.com/bookings |
| Update calendarUrl in config | Manual | `src/config/contact.ts` |
| Create GitHub repo | Manual | https://github.com/new |
| Push code to GitHub | Manual | `git push origin main` |
| Deploy to Vercel | Manual | https://vercel.com |
| Set up email forwarding | Manual | Microsoft 365 Admin or Registrar |
| Set up Supabase (for videos) | Optional | https://app.supabase.com |
| Connect custom domain | Manual | Vercel dashboard |

---

## Support Contacts

| Service | URL |
|---------|-----|
| Vercel Help | https://vercel.com/help |
| Supabase Docs | https://supabase.com/docs |
| GitHub Docs | https://docs.github.com |
| Microsoft 365 Admin | https://admin.microsoft.com |
