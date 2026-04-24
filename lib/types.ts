export type MonitorStatus = 'new' | 'healthy' | 'late' | 'down' | 'paused';

export interface Monitor {
  id: string;
  user_id?: string;
  name: string;
  slug: string;
  schedule_type: 'interval' | 'cron';
  interval_seconds?: number;
  cron_expression?: string;
  grace_seconds: number;
  alert_email?: string;
  alert_webhook?: string;
  status: MonitorStatus;
  last_ping_at?: string;
  next_expected_at?: string;
  created_at: string;
  paused: boolean;
  uptime_percent?: number;
}

export interface Ping {
  id: string;
  monitor_id: string;
  pinged_at: string;
  source_ip?: string;
  duration_ms?: number;
}

export interface Alert {
  id: string;
  monitor_id: string;
  type: 'late' | 'down' | 'recovered';
  sent_at: string;
  channel?: string;
  acknowledged: boolean;
}

export interface CreateMonitorInput {
  name: string;
  schedule_type: 'interval' | 'cron';
  interval_seconds?: number;
  cron_expression?: string;
  grace_seconds?: number;
  alert_email?: string;
  alert_webhook?: string;
}
