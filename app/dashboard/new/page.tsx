'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';

const INTERVALS = [
  { label: 'Every minute', value: 60 },
  { label: 'Every 5 minutes', value: 300 },
  { label: 'Every 15 minutes', value: 900 },
  { label: 'Every 30 minutes', value: 1800 },
  { label: 'Every hour', value: 3600 },
  { label: 'Every 6 hours', value: 21600 },
  { label: 'Every 12 hours', value: 43200 },
  { label: 'Daily', value: 86400 },
  { label: 'Weekly', value: 604800 },
  { label: 'Custom cron expression', value: -1 },
];

const GRACE_PERIODS = [
  { label: '1 minute', value: 60 },
  { label: '5 minutes', value: 300 },
  { label: '10 minutes', value: 600 },
  { label: '30 minutes', value: 1800 },
  { label: '1 hour', value: 3600 },
];

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
}

function randomSuffix(): string {
  return Math.random().toString(36).slice(2, 8);
}

export default function NewMonitorPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [intervalValue, setIntervalValue] = useState(3600);
  const [cronExpr, setCronExpr] = useState('0 * * * *');
  const [grace, setGrace] = useState(300);
  const [email, setEmail] = useState('');
  const [webhook, setWebhook] = useState('');
  const [saving, setSaving] = useState(false);
  const [slugSuffix] = useState(randomSuffix());
  const [copied, setCopied] = useState(false);

  const isCron = intervalValue === -1;
  const slug = name ? `${slugify(name)}-${slugSuffix}` : `my-monitor-${slugSuffix}`;
  const pingUrl = `https://cronping.dev/ping/${slug}`;
  const curlCommand = `curl -s ${pingUrl}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    // Simulate save
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    router.push('/dashboard');
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard" className="text-slate-500 hover:text-slate-300 transition-colors">
            ← Dashboard
          </Link>
          <span className="text-slate-700">/</span>
          <span className="text-slate-300">New monitor</span>
        </div>

        <h1 className="text-2xl font-bold text-slate-100 mb-2">Create a monitor</h1>
        <p className="text-slate-400 text-sm mb-8">
          Set up a new cron job monitor. You&apos;ll get a unique ping URL to call from your job.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <label className="block text-sm font-medium text-slate-300 mb-3">Monitor name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Daily Backup, Email Queue, SSL Check"
              required
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors text-sm"
            />
            <p className="text-xs text-slate-500 mt-2">
              Slug: <code className="text-green-400">{slug}</code>
            </p>
          </div>

          {/* Schedule */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <label className="block text-sm font-medium text-slate-300 mb-3">Expected schedule</label>
            <select
              value={intervalValue}
              onChange={e => setIntervalValue(Number(e.target.value))}
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors text-sm mb-3"
            >
              {INTERVALS.map(i => (
                <option key={i.value} value={i.value}>{i.label}</option>
              ))}
            </select>

            {isCron && (
              <div>
                <label className="block text-xs text-slate-400 mb-1">Cron expression</label>
                <input
                  type="text"
                  value={cronExpr}
                  onChange={e => setCronExpr(e.target.value)}
                  placeholder="0 6 * * *"
                  className="w-full px-4 py-2.5 bg-slate-900 border border-slate-600 rounded-lg text-green-400 font-mono placeholder-slate-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors text-sm"
                />
                <p className="text-xs text-slate-500 mt-1">Standard cron syntax: minute hour day month weekday</p>
              </div>
            )}
          </div>

          {/* Grace period */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <label className="block text-sm font-medium text-slate-300 mb-1">Grace period</label>
            <p className="text-xs text-slate-500 mb-3">How long after the expected time before we send an alert.</p>
            <select
              value={grace}
              onChange={e => setGrace(Number(e.target.value))}
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors text-sm"
            >
              {GRACE_PERIODS.map(g => (
                <option key={g.value} value={g.value}>{g.label}</option>
              ))}
            </select>
          </div>

          {/* Alerts */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <label className="block text-sm font-medium text-slate-300 mb-3">Alert channels</label>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Email address</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Webhook URL
                  <span className="ml-2 px-1.5 py-0.5 bg-yellow-500/20 text-yellow-400 rounded text-xs">Pro</span>
                </label>
                <input
                  type="url"
                  value={webhook}
                  onChange={e => setWebhook(e.target.value)}
                  placeholder="https://hooks.slack.com/..."
                  disabled
                  className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-lg text-slate-500 placeholder-slate-600 cursor-not-allowed text-sm"
                />
              </div>
            </div>
          </div>

          {/* Ping URL preview */}
          <div className="bg-slate-950 border border-green-500/30 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-green-400">Your ping URL</label>
              <button
                type="button"
                onClick={() => handleCopy(curlCommand)}
                className="text-xs text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 w-10">URL</span>
                <code className="text-sm text-green-400 break-all">{pingUrl}</code>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-xs text-slate-500 w-10">cron</span>
                <code className="text-sm text-slate-300 break-all">
                  {intervalValue === 3600 ? '0 * * * *' : intervalValue === 86400 ? '0 6 * * *' : '* * * * *'}{' '}
                  /path/to/job.sh &amp;&amp; \<br />
                  &nbsp;&nbsp;{curlCommand}
                </code>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving || !name}
              className="px-6 py-2.5 bg-green-500 hover:bg-green-400 disabled:bg-slate-700 disabled:text-slate-500 text-slate-900 font-semibold text-sm rounded-lg transition-colors"
            >
              {saving ? 'Creating...' : 'Create monitor'}
            </button>
            <Link
              href="/dashboard"
              className="px-6 py-2.5 border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200 text-sm rounded-lg transition-colors"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
