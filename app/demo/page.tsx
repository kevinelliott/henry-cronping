'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import StatusDot from '@/components/StatusDot';
import { DEMO_MONITORS, DEMO_PINGS, DEMO_ALERTS, formatInterval, formatTimeSince, getStatusColor } from '@/lib/demo-data';
import { Monitor } from '@/lib/types';

export default function DemoPage() {
  const [monitors, setMonitors] = useState<Monitor[]>(DEMO_MONITORS);
  const [selected, setSelected] = useState<Monitor | null>(null);
  const [pinging, setPinging] = useState<string | null>(null);
  const [pingResult, setPingResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [ticker, setTicker] = useState(0);

  // Live clock ticker — makes "time ago" values update
  useEffect(() => {
    const t = setInterval(() => setTicker(x => x + 1), 10000);
    return () => clearInterval(t);
  }, []);

  const selectedPings = selected ? DEMO_PINGS[selected.id] || [] : [];
  const selectedAlerts = selected ? DEMO_ALERTS.filter(a => a.monitor_id === selected.id) : [];

  const handleSimulatePing = async (monitor: Monitor) => {
    setPinging(monitor.id);
    await new Promise(r => setTimeout(r, 600));

    const now = new Date().toISOString();
    setMonitors(prev =>
      prev.map(m =>
        m.id === monitor.id
          ? { ...m, status: 'healthy' as const, last_ping_at: now, uptime_percent: Math.min(100, (m.uptime_percent || 95) + 0.1) }
          : m
      )
    );
    if (selected?.id === monitor.id) {
      setSelected(prev => prev ? { ...prev, status: 'healthy' as const, last_ping_at: now } : prev);
    }

    setPingResult(`✓ 200 OK — {"status":"ok","monitor":"${monitor.slug}","ts":"${now}"}`);
    setPinging(null);
    setTimeout(() => setPingResult(null), 4000);
  };

  const healthyCount = monitors.filter(m => m.status === 'healthy').length;
  const lateCount = monitors.filter(m => m.status === 'late').length;
  const downCount = monitors.filter(m => m.status === 'down').length;

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded-full text-xs text-yellow-400 mb-3">
              <span>⚡</span>
              Live demo — no account required
            </div>
            <h1 className="text-2xl font-bold text-slate-100">Interactive Demo</h1>
            <p className="text-sm text-slate-400 mt-1">
              5 sample monitors in various states. Click &quot;Simulate ping&quot; to see it in action.
            </p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <div>Dashboard for:</div>
            <div className="text-slate-300 font-medium">demo@example.com</div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-left">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-green-400 dot-healthy" />
              <span className="text-xs text-slate-400">Healthy</span>
            </div>
            <div className="text-2xl font-bold text-green-400">{healthyCount}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-left">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 dot-late" />
              <span className="text-xs text-slate-400">Late</span>
            </div>
            <div className="text-2xl font-bold text-yellow-400">{lateCount}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-left">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400 dot-down" />
              <span className="text-xs text-slate-400">Down</span>
            </div>
            <div className="text-2xl font-bold text-red-400">{downCount}</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Monitor list */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-medium text-slate-400">MONITORS</h2>
              <span className="text-xs text-slate-600">click to inspect</span>
            </div>
            <div className="space-y-2">
              {monitors.map(monitor => (
                <div
                  key={monitor.id}
                  onClick={() => setSelected(selected?.id === monitor.id ? null : monitor)}
                  className={`group flex items-center gap-3 px-4 py-3.5 border rounded-xl cursor-pointer transition-all ${
                    selected?.id === monitor.id
                      ? 'bg-slate-700/60 border-green-500/40'
                      : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-slate-500'
                  }`}
                >
                  <StatusDot status={monitor.status} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="text-slate-200 text-sm font-medium">{monitor.name}</div>
                    <div className="text-xs mt-0.5">
                      <span className={getStatusColor(monitor.status)}>
                        {monitor.status === 'healthy' && `✓ last ping ${formatTimeSince(monitor.last_ping_at)}`}
                        {monitor.status === 'late' && `⚠ late — expected ${formatTimeSince(monitor.next_expected_at)}`}
                        {monitor.status === 'down' && `✗ missed — last ${formatTimeSince(monitor.last_ping_at)}`}
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xs text-slate-500">{formatInterval(monitor)}</div>
                    <div className={`text-xs font-medium mt-0.5 ${monitor.uptime_percent && monitor.uptime_percent >= 99 ? 'text-green-400' : monitor.uptime_percent && monitor.uptime_percent >= 95 ? 'text-yellow-400' : 'text-red-400'}`}>
                      {monitor.uptime_percent?.toFixed(1)}%
                    </div>
                  </div>
                  <button
                    onClick={e => { e.stopPropagation(); handleSimulatePing(monitor); }}
                    disabled={pinging === monitor.id}
                    className="ml-2 px-3 py-1 bg-slate-700 hover:bg-green-500 hover:text-slate-900 text-slate-300 text-xs rounded-lg transition-all disabled:opacity-50 disabled:cursor-wait flex-shrink-0"
                  >
                    {pinging === monitor.id ? (
                      <span className="animate-pulse">pinging...</span>
                    ) : (
                      'Ping →'
                    )}
                  </button>
                </div>
              ))}
            </div>

            {/* Ping result */}
            {pingResult && (
              <div className="mt-3 px-4 py-3 bg-slate-950 border border-green-500/30 rounded-lg">
                <code className="text-xs text-green-400">{pingResult}</code>
              </div>
            )}

            {/* Curl snippet */}
            <div className="mt-6 bg-slate-950 border border-slate-700 rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 border-b border-slate-700">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <span className="text-xs text-slate-500 ml-2">Your crontab</span>
              </div>
              <pre className="px-4 py-4 text-xs text-slate-300 overflow-x-auto"><code>{`# Every hour, run backup and ping CronPing
0 * * * * /usr/bin/backup.sh && \\
  curl -s https://cronping.dev/ping/server-backup-a1b2c3

# Every 5 minutes, process email queue
*/5 * * * * python email_worker.py && \\
  curl -s https://cronping.dev/ping/email-queue-g7h8i9

# Daily at 6am, generate reports
0 6 * * * python gen_reports.py && \\
  curl -s https://cronping.dev/ping/report-gen-j0k1l2`}</code></pre>
            </div>
          </div>

          {/* Detail panel */}
          <div>
            {selected ? (
              <div className="slide-in">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-medium text-slate-400">MONITOR DETAIL</h2>
                  <button
                    onClick={() => setSelected(null)}
                    className="text-slate-600 hover:text-slate-400 text-xs"
                  >
                    close ×
                  </button>
                </div>

                <div className={`border rounded-xl p-5 mb-4 ${
                  selected.status === 'healthy' ? 'bg-green-500/5 border-green-500/30' :
                  selected.status === 'late' ? 'bg-yellow-500/5 border-yellow-500/30' :
                  'bg-red-500/5 border-red-500/30'
                }`}>
                  <div className="flex items-center gap-3 mb-4">
                    <StatusDot status={selected.status} size="lg" />
                    <div>
                      <h3 className="text-lg font-bold text-slate-100">{selected.name}</h3>
                      <span className={`text-sm ${getStatusColor(selected.status)}`}>
                        {selected.status.charAt(0).toUpperCase() + selected.status.slice(1)}
                      </span>
                    </div>
                    <div className="ml-auto text-right">
                      <div className={`text-2xl font-bold ${selected.uptime_percent && selected.uptime_percent >= 99 ? 'text-green-400' : 'text-yellow-400'}`}>
                        {selected.uptime_percent?.toFixed(1)}%
                      </div>
                      <div className="text-xs text-slate-500">uptime</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-xs text-slate-500 mb-0.5">Last ping</div>
                      <div className="text-slate-300">{formatTimeSince(selected.last_ping_at)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 mb-0.5">Schedule</div>
                      <div className="text-slate-300">{formatInterval(selected)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 mb-0.5">Grace period</div>
                      <div className="text-slate-300">{selected.grace_seconds / 60}min</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 mb-0.5">Alert email</div>
                      <div className="text-slate-300 text-xs truncate">{selected.alert_email || '—'}</div>
                    </div>
                  </div>
                </div>

                {/* Ping URL */}
                <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400">Ping URL</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(`https://cronping.dev/ping/${selected.slug}`).catch(() => {});
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="text-xs text-slate-500 hover:text-green-400 transition-colors"
                    >
                      {copied ? '✓ copied' : 'copy'}
                    </button>
                  </div>
                  <code className="text-xs text-green-400 break-all">
                    https://cronping.dev/ping/{selected.slug}
                  </code>
                </div>

                {/* Alerts */}
                {selectedAlerts.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-xs font-medium text-slate-400 mb-2">Alerts</h4>
                    <div className="space-y-1.5">
                      {selectedAlerts.map(alert => (
                        <div
                          key={alert.id}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${
                            alert.type === 'down' ? 'bg-red-500/10 text-red-400' :
                            alert.type === 'late' ? 'bg-yellow-500/10 text-yellow-400' :
                            'bg-green-500/10 text-green-400'
                          }`}
                        >
                          <span>{alert.type === 'down' ? '✗' : alert.type === 'late' ? '⚠' : '✓'}</span>
                          <span className="capitalize">{alert.type}</span>
                          <span className="text-slate-500">via {alert.channel}</span>
                          <span className="ml-auto text-slate-500">{formatTimeSince(alert.sent_at)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ping history */}
                <div>
                  <h4 className="text-xs font-medium text-slate-400 mb-2">Recent pings</h4>
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden max-h-64 overflow-y-auto">
                    {selectedPings.slice(0, 15).map(ping => (
                      <div key={ping.id} className="flex items-center gap-3 px-3 py-2 border-b border-slate-800/50 text-xs hover:bg-slate-800/30 transition-colors">
                        <span className="text-green-400">✓</span>
                        <span className="text-slate-400 font-mono flex-1">
                          {new Date(ping.pinged_at).toLocaleString()}
                        </span>
                        <span className="text-slate-500">{ping.duration_ms}ms</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center py-20 text-center">
                <div className="text-6xl mb-4 opacity-20">📊</div>
                <p className="text-slate-500 text-sm">Click a monitor to inspect details</p>
                <p className="text-slate-600 text-xs mt-2">or hit &quot;Ping →&quot; to simulate a ping</p>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center py-10 border-t border-slate-800">
          <h2 className="text-xl font-bold text-slate-100 mb-3">Ready to monitor your real cron jobs?</h2>
          <p className="text-slate-400 text-sm mb-6">Free tier includes 3 monitors. No credit card required.</p>
          <div className="flex items-center justify-center gap-3">
            <a
              href="/dashboard/new"
              className="px-8 py-3 bg-green-500 hover:bg-green-400 text-slate-900 font-bold rounded-lg transition-colors"
            >
              Start monitoring free →
            </a>
            <a
              href="/pricing"
              className="px-8 py-3 border border-slate-700 hover:border-slate-500 text-slate-300 rounded-lg transition-colors"
            >
              See pricing
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
