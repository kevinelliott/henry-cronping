import { Monitor, Ping, Alert } from './types';

const now = new Date();
const minutesAgo = (m: number) => new Date(now.getTime() - m * 60 * 1000).toISOString();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 60 * 60 * 1000).toISOString();
const daysAgo = (d: number) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000).toISOString();

export const DEMO_MONITORS: Monitor[] = [
  {
    id: 'demo-1',
    name: 'Server Backup',
    slug: 'server-backup-a1b2c3',
    schedule_type: 'interval',
    interval_seconds: 3600,
    grace_seconds: 300,
    alert_email: 'ops@example.com',
    status: 'healthy',
    last_ping_at: minutesAgo(2),
    next_expected_at: minutesAgo(-58),
    created_at: daysAgo(45),
    paused: false,
    uptime_percent: 99.8,
  },
  {
    id: 'demo-2',
    name: 'DB Cleanup',
    slug: 'db-cleanup-d4e5f6',
    schedule_type: 'interval',
    interval_seconds: 3600,
    grace_seconds: 600,
    alert_email: 'ops@example.com',
    status: 'healthy',
    last_ping_at: minutesAgo(45),
    next_expected_at: minutesAgo(-15),
    created_at: daysAgo(30),
    paused: false,
    uptime_percent: 100,
  },
  {
    id: 'demo-3',
    name: 'Email Queue',
    slug: 'email-queue-g7h8i9',
    schedule_type: 'interval',
    interval_seconds: 300,
    grace_seconds: 60,
    alert_email: 'alerts@example.com',
    status: 'late',
    last_ping_at: minutesAgo(8),
    next_expected_at: minutesAgo(3),
    created_at: daysAgo(60),
    paused: false,
    uptime_percent: 97.2,
  },
  {
    id: 'demo-4',
    name: 'Report Generator',
    slug: 'report-gen-j0k1l2',
    schedule_type: 'cron',
    cron_expression: '0 6 * * *',
    grace_seconds: 1800,
    alert_email: 'team@example.com',
    alert_webhook: 'https://hooks.slack.com/...',
    status: 'down',
    last_ping_at: hoursAgo(30),
    next_expected_at: hoursAgo(6),
    created_at: daysAgo(90),
    paused: false,
    uptime_percent: 94.5,
  },
  {
    id: 'demo-5',
    name: 'SSL Cert Check',
    slug: 'ssl-cert-m3n4o5',
    schedule_type: 'interval',
    interval_seconds: 21600,
    grace_seconds: 3600,
    alert_email: 'infra@example.com',
    status: 'healthy',
    last_ping_at: hoursAgo(6),
    next_expected_at: minutesAgo(-360),
    created_at: daysAgo(120),
    paused: false,
    uptime_percent: 100,
  },
];

function generatePings(monitorId: string, count: number, intervalMinutes: number): Ping[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `ping-${monitorId}-${i}`,
    monitor_id: monitorId,
    pinged_at: minutesAgo(i * intervalMinutes + Math.random() * 2),
    source_ip: `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    duration_ms: Math.floor(Math.random() * 50) + 5,
  }));
}

export const DEMO_PINGS: Record<string, Ping[]> = {
  'demo-1': generatePings('demo-1', 48, 60),
  'demo-2': generatePings('demo-2', 48, 60),
  'demo-3': generatePings('demo-3', 20, 5),
  'demo-4': generatePings('demo-4', 10, 1440),
  'demo-5': generatePings('demo-5', 20, 360),
};

export const DEMO_ALERTS: Alert[] = [
  {
    id: 'alert-1',
    monitor_id: 'demo-3',
    type: 'late',
    sent_at: minutesAgo(3),
    channel: 'email',
    acknowledged: false,
  },
  {
    id: 'alert-2',
    monitor_id: 'demo-4',
    type: 'down',
    sent_at: hoursAgo(6),
    channel: 'email',
    acknowledged: false,
  },
  {
    id: 'alert-3',
    monitor_id: 'demo-4',
    type: 'late',
    sent_at: hoursAgo(7),
    channel: 'webhook',
    acknowledged: true,
  },
];

export function getMonitorById(id: string): Monitor | undefined {
  return DEMO_MONITORS.find(m => m.id === id);
}

export function formatInterval(monitor: Monitor): string {
  if (monitor.schedule_type === 'cron' && monitor.cron_expression) {
    return `cron: ${monitor.cron_expression}`;
  }
  const secs = monitor.interval_seconds || 3600;
  if (secs < 60) return `every ${secs}s`;
  if (secs < 3600) return `every ${secs / 60}min`;
  if (secs < 86400) return `every ${secs / 3600}h`;
  return `every ${secs / 86400}d`;
}

export function formatTimeSince(isoStr?: string): string {
  if (!isoStr) return 'never';
  const diff = Date.now() - new Date(isoStr).getTime();
  const secs = Math.floor(diff / 1000);
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'healthy': return 'text-green-400';
    case 'late': return 'text-yellow-400';
    case 'down': return 'text-red-400';
    case 'paused': return 'text-slate-400';
    default: return 'text-slate-400';
  }
}

export function getStatusDotClass(status: string): string {
  switch (status) {
    case 'healthy': return 'bg-green-400 dot-healthy';
    case 'late': return 'bg-yellow-400 dot-late';
    case 'down': return 'bg-red-400 dot-down';
    default: return 'bg-slate-400';
  }
}
