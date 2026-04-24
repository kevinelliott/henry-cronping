# CronPing — Build Specification

## What It Is
Dead-simple cron job monitoring for developers. Your scheduled tasks ping a unique URL when they run. If a ping is missed within the expected window, you get alerted via email/webhook.

## Target Audience
Developers, DevOps engineers, sysadmins — anyone running cron jobs, scheduled tasks, or background workers.

## Value Prop
"Know when your cron jobs stop running. $5/mo."

## Competitors
- Cronitor: $20/mo starter
- Dead Man's Snitch: $25/mo  
- Healthchecks.io: Free tier (20 checks), paid $20/mo
- BetterUptime: $29/mo

## Price
- Free: 3 monitors, email alerts only
- Pro: $5/mo — 50 monitors, webhook alerts, Slack/Discord integration, team members
- Business: $19/mo — unlimited monitors, API access, custom status page

## Core Mechanics
1. User creates a "monitor" with name + expected interval (every 5min, hourly, daily, weekly, custom cron expression)
2. System generates a unique ping URL: `https://cronping.dev/ping/{monitor_id}`
3. User adds `curl -s https://cronping.dev/ping/{monitor_id}` to their cron job
4. Dashboard shows all monitors with status: ✅ Healthy / ⚠️ Late / ❌ Down
5. If a ping is missed beyond the grace period → alert fires

## Tech Stack
- Next.js 16 + TypeScript + Tailwind CSS
- Supabase for backend (monitors table, pings table, users table)
- API routes for ping endpoint + dashboard data

## Pages to Build

### 1. Landing Page (/)
- Hero: "Your cron jobs are running. Right?" with terminal-style animation
- Color scheme: Dark theme (slate-900 bg) with green (#22c55e) accents — terminal aesthetic
- Features: Monitor anything, instant alerts, simple setup (show curl example)
- Pricing section inline
- Social proof / stats bar
- CTA: "Start monitoring free"

### 2. Dashboard (/dashboard)
- List of monitors with status indicators (green dot = healthy, yellow = late, red = down)
- Each row: name, status, last ping time, expected interval, uptime %
- Quick actions: pause, delete, copy ping URL
- "Add Monitor" button

### 3. Add Monitor (/dashboard/new)
- Form: name, expected schedule (dropdown: every 1min, 5min, 15min, hourly, daily, weekly, custom)
- Grace period setting (how long after expected before alert)
- Alert channels (email, webhook URL)
- Preview of the ping URL + curl command to copy

### 4. Monitor Detail (/dashboard/[id])
- Status header with uptime percentage
- Ping history timeline (last 50 pings with timestamps)
- Response time graph
- Alert history
- Settings panel

### 5. Demo Page (/demo)
- Pre-populated dashboard with 5 sample monitors in various states
- "Server Backup" ✅ last ping 2min ago
- "DB Cleanup" ✅ last ping 45min ago  
- "Email Queue" ⚠️ late by 3min
- "Report Generator" ❌ missed 2 pings
- "SSL Cert Check" ✅ last ping 6h ago
- Interactive: click monitors to see detail, simulate a ping

### 6. Pricing (/pricing)
- 3 tiers with feature comparison
- Competitor comparison table
- FAQ

## Database Schema (Supabase)

```sql
-- Monitors
CREATE TABLE monitors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  schedule_type TEXT NOT NULL, -- 'interval' or 'cron'
  interval_seconds INTEGER, -- for interval type
  cron_expression TEXT, -- for cron type
  grace_seconds INTEGER DEFAULT 300,
  alert_email TEXT,
  alert_webhook TEXT,
  status TEXT DEFAULT 'new', -- new, healthy, late, down
  last_ping_at TIMESTAMPTZ,
  next_expected_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  paused BOOLEAN DEFAULT false
);

-- Pings
CREATE TABLE pings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  monitor_id UUID REFERENCES monitors(id) ON DELETE CASCADE,
  pinged_at TIMESTAMPTZ DEFAULT now(),
  source_ip TEXT,
  duration_ms INTEGER
);

-- Alerts  
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  monitor_id UUID REFERENCES monitors(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- 'late', 'down', 'recovered'
  sent_at TIMESTAMPTZ DEFAULT now(),
  channel TEXT, -- 'email', 'webhook'
  acknowledged BOOLEAN DEFAULT false
);
```

## API Routes

```
POST /api/ping/[slug] — Record a ping (public, no auth)
GET  /api/monitors — List user's monitors (auth required)
POST /api/monitors — Create monitor (auth required)
GET  /api/monitors/[id] — Monitor detail + recent pings (auth required)
DELETE /api/monitors/[id] — Delete monitor (auth required)
GET  /api/monitors/[id]/pings — Ping history (auth required)
```

## Key Design Decisions
- Dark terminal theme — developers love dark mode, this signals "built for devs"
- Green = healthy, yellow = warning, red = down (universal monitoring colors)
- The ping URL should be dead simple — just curl it, no auth, no headers, no body
- Landing page should show actual curl commands — devs respect tools that show the code
- Status indicators should feel alive (subtle pulse on green dots)

## Build Order
1. Landing page (with demo section showing terminal-style setup)
2. Dashboard + demo data
3. Monitor detail page
4. Add monitor form
5. API routes (ping endpoint is the core)
6. Demo page with interactive monitors

Port: 3119
