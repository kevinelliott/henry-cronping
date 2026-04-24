'use client';

import Link from 'next/link';
import { Monitor } from '@/lib/types';
import { formatInterval, formatTimeSince, getStatusColor } from '@/lib/demo-data';
import StatusDot from './StatusDot';

interface MonitorRowProps {
  monitor: Monitor;
  basePath?: string;
  onPause?: (id: string) => void;
  onDelete?: (id: string) => void;
  onCopy?: (slug: string) => void;
}

export default function MonitorRow({ monitor, basePath = '/dashboard', onPause, onDelete, onCopy }: MonitorRowProps) {
  const pingUrl = `https://cronping.dev/ping/${monitor.slug}`;

  return (
    <div className="group flex items-center gap-4 px-4 py-3.5 border border-slate-700/50 rounded-lg bg-slate-800/50 hover:bg-slate-800 hover:border-slate-600 transition-all cursor-default">
      {/* Status dot */}
      <StatusDot status={monitor.status} size="md" />

      {/* Name + status */}
      <div className="flex-1 min-w-0">
        <Link
          href={`${basePath}/${monitor.id}`}
          className="text-slate-200 font-medium hover:text-green-400 transition-colors block truncate"
        >
          {monitor.name}
        </Link>
        <div className="text-xs text-slate-500 mt-0.5">
          <span className={getStatusColor(monitor.status)}>
            {monitor.status === 'healthy' && '✓ healthy'}
            {monitor.status === 'late' && `⚠ late by ${formatTimeSince(monitor.next_expected_at)}`}
            {monitor.status === 'down' && `✗ missed ${Math.floor((Date.now() - new Date(monitor.next_expected_at || '').getTime()) / (monitor.interval_seconds || 3600) / 1000)} pings`}
            {monitor.status === 'new' && '• new'}
            {monitor.status === 'paused' && '⏸ paused'}
          </span>
        </div>
      </div>

      {/* Interval */}
      <div className="hidden sm:block text-xs text-slate-400 w-28 shrink-0">
        {formatInterval(monitor)}
      </div>

      {/* Last ping */}
      <div className="hidden md:block text-xs text-slate-400 w-28 shrink-0">
        {monitor.last_ping_at ? formatTimeSince(monitor.last_ping_at) : 'never'}
      </div>

      {/* Uptime */}
      <div className="hidden lg:block text-xs font-medium w-16 shrink-0 text-right">
        <span className={monitor.uptime_percent && monitor.uptime_percent >= 99 ? 'text-green-400' : monitor.uptime_percent && monitor.uptime_percent >= 95 ? 'text-yellow-400' : 'text-red-400'}>
          {monitor.uptime_percent?.toFixed(1)}%
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onCopy?.(pingUrl)}
          title="Copy ping URL"
          className="p-1.5 text-slate-500 hover:text-green-400 hover:bg-slate-700 rounded transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </button>
        <button
          onClick={() => onPause?.(monitor.id)}
          title={monitor.paused ? 'Resume' : 'Pause'}
          className="p-1.5 text-slate-500 hover:text-yellow-400 hover:bg-slate-700 rounded transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {monitor.paused ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6" />
            )}
          </svg>
        </button>
        <button
          onClick={() => onDelete?.(monitor.id)}
          title="Delete"
          className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-700 rounded transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
