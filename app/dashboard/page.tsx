'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import MonitorRow from '@/components/MonitorRow';
import { DEMO_MONITORS } from '@/lib/demo-data';
import { Monitor } from '@/lib/types';

export default function DashboardPage() {
  const [monitors, setMonitors] = useState<Monitor[]>(DEMO_MONITORS);
  const [copied, setCopied] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'healthy' | 'late' | 'down'>('all');

  const healthyCount = monitors.filter(m => m.status === 'healthy').length;
  const lateCount = monitors.filter(m => m.status === 'late').length;
  const downCount = monitors.filter(m => m.status === 'down').length;

  const filtered = filter === 'all' ? monitors : monitors.filter(m => m.status === filter);

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url).catch(() => {});
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
  };

  const handlePause = (id: string) => {
    setMonitors(prev =>
      prev.map(m => m.id === id ? { ...m, paused: !m.paused, status: m.paused ? 'healthy' : 'paused' as const } : m)
    );
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this monitor? This cannot be undone.')) {
      setMonitors(prev => prev.filter(m => m.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Monitors</h1>
            <p className="text-sm text-slate-500 mt-1">
              {monitors.length} monitors · last updated just now
            </p>
          </div>
          <Link
            href="/dashboard/new"
            className="px-4 py-2 bg-green-500 hover:bg-green-400 text-slate-900 font-semibold text-sm rounded-lg transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add monitor
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <button
            onClick={() => setFilter(filter === 'healthy' ? 'all' : 'healthy')}
            className={`p-4 rounded-xl border transition-all text-left ${
              filter === 'healthy' ? 'bg-green-500/10 border-green-500/50' : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-green-400 dot-healthy" />
              <span className="text-xs text-slate-400">Healthy</span>
            </div>
            <div className="text-2xl font-bold text-green-400">{healthyCount}</div>
          </button>
          <button
            onClick={() => setFilter(filter === 'late' ? 'all' : 'late')}
            className={`p-4 rounded-xl border transition-all text-left ${
              filter === 'late' ? 'bg-yellow-500/10 border-yellow-500/50' : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 dot-late" />
              <span className="text-xs text-slate-400">Late</span>
            </div>
            <div className="text-2xl font-bold text-yellow-400">{lateCount}</div>
          </button>
          <button
            onClick={() => setFilter(filter === 'down' ? 'all' : 'down')}
            className={`p-4 rounded-xl border transition-all text-left ${
              filter === 'down' ? 'bg-red-500/10 border-red-500/50' : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400 dot-down" />
              <span className="text-xs text-slate-400">Down</span>
            </div>
            <div className="text-2xl font-bold text-red-400">{downCount}</div>
          </button>
        </div>

        {/* Alerts banner */}
        {(lateCount > 0 || downCount > 0) && (
          <div className="flex items-center gap-3 px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-lg mb-6">
            <div className="w-2 h-2 rounded-full bg-red-400 dot-down" />
            <span className="text-sm text-red-400">
              {downCount > 0 && `${downCount} monitor${downCount !== 1 ? 's' : ''} down`}
              {downCount > 0 && lateCount > 0 && ' · '}
              {lateCount > 0 && `${lateCount} late`}
            </span>
            <span className="text-xs text-slate-500">— alerts sent via email</span>
          </div>
        )}

        {/* Table header */}
        <div className="flex items-center gap-4 px-4 mb-2 text-xs text-slate-500 uppercase tracking-wider">
          <div className="w-2.5 h-2.5" />
          <div className="flex-1">Monitor</div>
          <div className="hidden sm:block w-28">Interval</div>
          <div className="hidden md:block w-28">Last ping</div>
          <div className="hidden lg:block w-16 text-right">Uptime</div>
          <div className="w-20" />
        </div>

        {/* Monitor list */}
        <div className="space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              <div className="text-4xl mb-4">📭</div>
              <div className="text-sm">No monitors yet.</div>
              <Link href="/dashboard/new" className="text-green-400 hover:text-green-300 text-sm mt-2 inline-block">
                Add your first monitor →
              </Link>
            </div>
          ) : (
            filtered.map(monitor => (
              <MonitorRow
                key={monitor.id}
                monitor={monitor}
                basePath="/dashboard"
                onCopy={handleCopy}
                onPause={handlePause}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

        {copied && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-green-500 text-slate-900 text-sm font-medium rounded-lg shadow-lg">
            ✓ Ping URL copied to clipboard
          </div>
        )}

        {/* Usage bar */}
        <div className="mt-8 p-4 bg-slate-800/40 border border-slate-700 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">Free plan · {monitors.length}/3 monitors</span>
            <Link href="/pricing" className="text-xs text-green-400 hover:text-green-300">Upgrade for more →</Link>
          </div>
          <div className="w-full h-1.5 bg-slate-700 rounded-full">
            <div
              className="h-full bg-green-400 rounded-full transition-all"
              style={{ width: `${Math.min(100, (monitors.length / 3) * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
