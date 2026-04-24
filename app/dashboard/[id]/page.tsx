'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import StatusDot from '@/components/StatusDot';
import { DEMO_MONITORS, DEMO_PINGS, DEMO_ALERTS, formatInterval, formatTimeSince, getStatusColor } from '@/lib/demo-data';

export default function MonitorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const monitor = DEMO_MONITORS.find(m => m.id === id) || DEMO_MONITORS[0];
  const pings = DEMO_PINGS[monitor.id] || [];
  const alerts = DEMO_ALERTS.filter(a => a.monitor_id === monitor.id);
  const [activeTab, setActiveTab] = useState<'history' | 'settings'>('history');
  const [copied, setCopied] = useState(false);

  const pingUrl = `https://cronping.dev/ping/${monitor.slug}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate a mini uptime bar (last 30 pings)
  const uptimeSlots = Array.from({ length: 30 }, (_, i) => {
    const hasPing = pings[i] !== undefined;
    if (!hasPing) return 'missing';
    const pingTime = new Date(pings[i].pinged_at).getTime();
    const expectedGap = (monitor.interval_seconds || 3600) * 1000;
    const prevPingTime = pings[i + 1] ? new Date(pings[i + 1].pinged_at).getTime() : pingTime - expectedGap;
    const gap = pingTime - prevPingTime;
    if (gap > expectedGap * 1.5) return 'late';
    return 'ok';
  }).reverse();

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-3 mb-6 text-sm">
          <Link href="/dashboard" className="text-slate-500 hover:text-slate-300 transition-colors">
            ← Dashboard
          </Link>
          <span className="text-slate-700">/</span>
          <span className="text-slate-300">{monitor.name}</span>
        </div>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-4">
            <StatusDot status={monitor.status} size="lg" />
            <div>
              <h1 className="text-2xl font-bold text-slate-100">{monitor.name}</h1>
              <div className="flex items-center gap-3 mt-1 text-sm">
                <span className={getStatusColor(monitor.status)}>
                  {monitor.status === 'healthy' ? '✓ Healthy' :
                   monitor.status === 'late' ? '⚠ Late' :
                   monitor.status === 'down' ? '✗ Down' : monitor.status}
                </span>
                <span className="text-slate-500">·</span>
                <span className="text-slate-400">{formatInterval(monitor)}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200 text-sm rounded transition-colors">
              ⏸ Pause
            </button>
            <button className="px-3 py-1.5 border border-red-800 hover:border-red-600 text-red-500 hover:text-red-400 text-sm rounded transition-colors">
              Delete
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
            <div className="text-xs text-slate-500 mb-1">Uptime (30d)</div>
            <div className={`text-2xl font-bold ${monitor.uptime_percent && monitor.uptime_percent >= 99 ? 'text-green-400' : monitor.uptime_percent && monitor.uptime_percent >= 95 ? 'text-yellow-400' : 'text-red-400'}`}>
              {monitor.uptime_percent?.toFixed(1)}%
            </div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
            <div className="text-xs text-slate-500 mb-1">Last ping</div>
            <div className="text-lg font-semibold text-slate-200">
              {monitor.last_ping_at ? formatTimeSince(monitor.last_ping_at) : 'never'}
            </div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
            <div className="text-xs text-slate-500 mb-1">Total pings</div>
            <div className="text-2xl font-bold text-slate-200">{pings.length}</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
            <div className="text-xs text-slate-500 mb-1">Avg response</div>
            <div className="text-2xl font-bold text-slate-200">
              {pings.length > 0
                ? `${Math.round(pings.reduce((a, p) => a + (p.duration_ms || 0), 0) / pings.length)}ms`
                : '—'}
            </div>
          </div>
        </div>

        {/* Uptime timeline bar */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">Last 30 pings</span>
            <span className="text-xs text-slate-500">{pings.length > 0 ? `oldest: ${formatTimeSince(pings[pings.length - 1]?.pinged_at)}` : ''}</span>
          </div>
          <div className="flex items-end gap-0.5 h-8">
            {uptimeSlots.map((slot, i) => (
              <div
                key={i}
                title={slot === 'ok' ? 'On time' : slot === 'late' ? 'Late' : 'Missing'}
                className={`flex-1 rounded-sm transition-all hover:opacity-80 ${
                  slot === 'ok' ? 'bg-green-500 h-full' :
                  slot === 'late' ? 'bg-yellow-500 h-3/4' :
                  'bg-slate-700 h-1/2'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-slate-600">30 pings ago</span>
            <span className="text-xs text-slate-600">now</span>
          </div>
        </div>

        {/* Ping URL */}
        <div className="bg-slate-950 border border-slate-700 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-300">Ping URL</span>
            <button
              onClick={() => handleCopy(pingUrl)}
              className="text-xs text-slate-400 hover:text-green-400 transition-colors"
            >
              {copied ? '✓ Copied' : 'Copy URL'}
            </button>
          </div>
          <code className="text-sm text-green-400 break-all">{pingUrl}</code>
          <div className="mt-3 pt-3 border-t border-slate-800">
            <code className="text-xs text-slate-400">
              curl -s {pingUrl}
            </code>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-slate-800 mb-6">
          {(['history', 'settings'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm capitalize transition-colors border-b-2 -mb-px ${
                activeTab === tab
                  ? 'text-green-400 border-green-400'
                  : 'text-slate-400 border-transparent hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'history' && (
          <div className="space-y-3">
            {/* Alerts */}
            {alerts.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-slate-400 mb-3">Recent alerts</h3>
                <div className="space-y-2">
                  {alerts.map(alert => (
                    <div key={alert.id} className={`flex items-center gap-3 px-4 py-3 rounded-lg border ${
                      alert.acknowledged ? 'bg-slate-800/30 border-slate-700/50 opacity-60' : 
                      alert.type === 'down' ? 'bg-red-500/5 border-red-500/30' : 'bg-yellow-500/5 border-yellow-500/30'
                    }`}>
                      <span className={`text-lg ${alert.type === 'down' ? 'text-red-400' : alert.type === 'late' ? 'text-yellow-400' : 'text-green-400'}`}>
                        {alert.type === 'down' ? '✗' : alert.type === 'late' ? '⚠' : '✓'}
                      </span>
                      <div className="flex-1">
                        <span className="text-sm text-slate-200 capitalize">{alert.type}</span>
                        <span className="text-xs text-slate-500 ml-2">via {alert.channel}</span>
                      </div>
                      <span className="text-xs text-slate-500">{formatTimeSince(alert.sent_at)}</span>
                      {!alert.acknowledged && (
                        <span className="text-xs px-2 py-0.5 bg-red-500/20 text-red-400 rounded">new</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Ping history */}
            <h3 className="text-sm font-medium text-slate-400 mb-3">Ping history</h3>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
              <div className="grid grid-cols-4 gap-4 px-4 py-2 bg-slate-800 text-xs text-slate-500 uppercase tracking-wider border-b border-slate-700">
                <div>Time</div>
                <div>Source IP</div>
                <div>Duration</div>
                <div>Status</div>
              </div>
              <div className="divide-y divide-slate-800 max-h-96 overflow-y-auto">
                {pings.slice(0, 30).map((ping, i) => (
                  <div key={ping.id} className="grid grid-cols-4 gap-4 px-4 py-2.5 text-sm hover:bg-slate-800/50 transition-colors">
                    <div className="text-slate-300 font-mono text-xs">
                      {new Date(ping.pinged_at).toLocaleTimeString()} — {new Date(ping.pinged_at).toLocaleDateString()}
                    </div>
                    <div className="text-slate-500 font-mono text-xs">{ping.source_ip}</div>
                    <div className="text-slate-400 text-xs">{ping.duration_ms}ms</div>
                    <div>
                      <span className={`text-xs ${i === 0 && monitor.status !== 'down' ? 'text-green-400' : 'text-slate-400'}`}>
                        {i === 0 && monitor.status !== 'down' ? '✓ ok' : '✓ ok'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-4">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
              <h3 className="text-sm font-medium text-slate-300 mb-4">Monitor settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Name</label>
                  <input
                    type="text"
                    defaultValue={monitor.name}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 text-sm focus:outline-none focus:border-green-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Schedule</label>
                  <input
                    type="text"
                    defaultValue={formatInterval(monitor)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 text-sm focus:outline-none focus:border-green-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Alert email</label>
                  <input
                    type="email"
                    defaultValue={monitor.alert_email || ''}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 text-sm focus:outline-none focus:border-green-500"
                  />
                </div>
              </div>
              <button className="mt-4 px-5 py-2 bg-green-500 hover:bg-green-400 text-slate-900 font-semibold text-sm rounded-lg transition-colors">
                Save changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
