'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';

const TERMINAL_LINES = [
  { delay: 0, text: '$ crontab -e', type: 'cmd' },
  { delay: 600, text: '# Every hour, backup the database', type: 'comment' },
  { delay: 900, text: '0 * * * * /usr/bin/backup.sh && \\', type: 'code' },
  { delay: 1200, text: '  curl -s https://cronping.dev/ping/server-backup-a1b2c3', type: 'code' },
  { delay: 2000, text: '', type: 'spacer' },
  { delay: 2100, text: '# That\'s it. CronPing does the rest.', type: 'comment' },
  { delay: 2600, text: '$ _', type: 'cursor' },
];

function TerminalAnimation() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);

  useEffect(() => {
    TERMINAL_LINES.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, i]);
      }, line.delay);
    });
  }, []);

  return (
    <div className="bg-slate-950 border border-slate-700 rounded-xl overflow-hidden shadow-2xl">
      <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-2 text-slate-400 text-xs">bash — 80×24</span>
      </div>
      <div className="p-6 font-mono text-sm min-h-[200px]">
        {TERMINAL_LINES.map((line, i) => (
          <div
            key={i}
            className={`transition-all duration-300 ${visibleLines.includes(i) ? 'opacity-100' : 'opacity-0'}`}
          >
            {line.type === 'cmd' && (
              <div className="text-green-400">{line.text}</div>
            )}
            {line.type === 'comment' && (
              <div className="text-slate-500 italic">{line.text}</div>
            )}
            {line.type === 'code' && (
              <div className="text-slate-300 ml-4">{line.text}</div>
            )}
            {line.type === 'spacer' && <div className="h-2" />}
            {line.type === 'cursor' && (
              <div className="text-green-400 cursor-blink">{line.text.slice(0, -2)}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function PingMiniDashboard() {
  const monitors = [
    { name: 'server-backup', status: 'healthy', last: '2min ago', uptime: '99.8%' },
    { name: 'db-cleanup', status: 'healthy', last: '45min ago', uptime: '100%' },
    { name: 'email-queue', status: 'late', last: '8min ago', uptime: '97.2%' },
    { name: 'report-generator', status: 'down', last: '30h ago', uptime: '94.5%' },
  ];

  const dotClass = (s: string) =>
    s === 'healthy' ? 'bg-green-400 dot-healthy' :
    s === 'late' ? 'bg-yellow-400 dot-late' :
    'bg-red-400 dot-down';

  return (
    <div className="bg-slate-950 border border-slate-700 rounded-xl overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-800 border-b border-slate-700">
        <span className="text-slate-300 text-sm font-medium">Dashboard — 4 monitors</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">2 alerts</span>
          <div className="w-2 h-2 rounded-full bg-red-400 dot-down" />
        </div>
      </div>
      <div className="divide-y divide-slate-800">
        {monitors.map((m, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-3">
            <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${dotClass(m.status)}`} />
            <span className="text-slate-300 text-sm flex-1 font-mono">{m.name}</span>
            <span className="text-slate-500 text-xs">{m.last}</span>
            <span className={`text-xs font-medium ${m.status === 'healthy' ? 'text-green-400' : m.status === 'late' ? 'text-yellow-400' : 'text-red-400'}`}>
              {m.uptime}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,197,94,0.08)_0%,_transparent_60%)]" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs text-slate-400 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 dot-healthy" />
              Now monitoring 24,891 cron jobs
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-slate-100">Your cron jobs</span>
              <br />
              <span className="text-slate-100">are running.</span>
              <br />
              <span className="text-green-400">Right?</span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Add one line to your cron job. Know instantly when it stops.
              Dead-simple monitoring for developers who have better things to worry about.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link
                href="/dashboard"
                className="px-8 py-3.5 bg-green-500 hover:bg-green-400 text-slate-900 font-bold rounded-lg transition-colors text-center"
              >
                Start monitoring free →
              </Link>
              <Link
                href="/demo"
                className="px-8 py-3.5 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-slate-100 rounded-lg transition-colors text-center"
              >
                See live demo
              </Link>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <span>✓ Free tier, no CC required</span>
              <span>✓ Setup in 60 seconds</span>
              <span>✓ $5/mo Pro plan</span>
            </div>
          </div>
          <div className="fade-in-up" style={{ animationDelay: '0.2s' }}>
            <TerminalAnimation />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-slate-800 bg-slate-800/30 py-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Monitors active', value: '24,891' },
            { label: 'Pings today', value: '1.2M+' },
            { label: 'Alerts sent (30d)', value: '8,432' },
            { label: 'Avg response time', value: '11ms' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-green-400">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">Setup in 60 seconds</h2>
            <p className="text-slate-400">No SDK. No agent. Just curl.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Create a monitor',
                desc: 'Name it, set the expected interval. CronPing generates a unique ping URL.',
                code: 'https://cronping.dev/ping/your-slug',
              },
              {
                step: '02',
                title: 'Add one line to your cron',
                desc: 'Append a curl call to your existing cron job. That\'s the entire integration.',
                code: '&& curl -s https://cronping.dev/ping/your-slug',
              },
              {
                step: '03',
                title: 'Get alerted if it stops',
                desc: 'Miss a ping? We email you in minutes. Add webhooks, Slack, or Discord for Pro.',
                code: 'GET https://cronping.dev/ping/your-slug\n→ 200 OK {"status":"ok","monitor":"db-cleanup"}',
              },
            ].map((item) => (
              <div key={item.step} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <div className="text-green-400 font-bold text-4xl font-mono mb-4 opacity-50">{item.step}</div>
                <h3 className="text-lg font-semibold text-slate-200 mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">{item.desc}</p>
                <div className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2">
                  <code className="text-xs text-green-400 break-all whitespace-pre-wrap">{item.code}</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard preview */}
      <section className="py-12 px-4 bg-slate-800/20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">Your command center</h2>
            <p className="text-slate-400">See all your cron jobs at a glance. Know what&apos;s broken before your users do.</p>
          </div>
          <PingMiniDashboard />
          <div className="text-center mt-8">
            <Link href="/demo" className="text-green-400 hover:text-green-300 text-sm transition-colors">
              See the full interactive demo →
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">Everything you need, nothing you don&apos;t</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '⚡',
                title: 'Instant alerts',
                desc: 'Email within 60 seconds of a missed ping. Webhooks, Slack, and Discord on Pro.',
              },
              {
                icon: '📊',
                title: 'Uptime history',
                desc: 'Full ping history with timestamps and response times. 90-day retention on free, unlimited on paid.',
              },
              {
                icon: '🔔',
                title: 'Smart grace periods',
                desc: 'Set how long to wait before alerting. No false alarms from 10-second late pings.',
              },
              {
                icon: '🔑',
                title: 'Zero-auth pings',
                desc: 'No headers, no tokens, no body. Just curl the URL. Works with any shell, language, or CI.',
              },
              {
                icon: '📅',
                title: 'Cron expressions',
                desc: 'Standard cron syntax supported. Set "expected at 6am" and we\'ll alert if 6:30am passes silently.',
              },
              {
                icon: '🌍',
                title: 'Public status page',
                desc: 'Share a public status page with your team. No more "is the backup running?" Slack messages.',
              },
            ].map((f) => (
              <div key={f.title} className="bg-slate-800/40 border border-slate-700 rounded-xl p-6 hover:border-slate-500 transition-colors">
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-slate-200 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curl examples */}
      <section className="py-16 px-4 bg-slate-950/50 border-y border-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-100 mb-2 text-center">Works with everything</h2>
          <p className="text-slate-400 text-center mb-10">If it can run curl, it can ping CronPing.</p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                label: 'crontab',
                code: `0 * * * * /usr/bin/backup.sh && \\
  curl -s https://cronping.dev/ping/your-slug`,
              },
              {
                label: 'GitHub Actions',
                code: `- name: Notify CronPing
  run: curl -s https://cronping.dev/ping/your-slug`,
              },
              {
                label: 'Node.js',
                code: `await fetch('https://cronping.dev/ping/your-slug')
  .then(() => console.log('pinged'))`,
              },
              {
                label: 'Python',
                code: `import requests
requests.get('https://cronping.dev/ping/your-slug')`,
              },
            ].map((ex) => (
              <div key={ex.label} className="bg-slate-950 border border-slate-700 rounded-lg overflow-hidden">
                <div className="px-3 py-1.5 bg-slate-800 border-b border-slate-700 text-xs text-slate-400">{ex.label}</div>
                <pre className="px-4 py-3 text-xs text-green-400 overflow-x-auto"><code>{ex.code}</code></pre>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">Simple pricing</h2>
            <p className="text-slate-400">Cheaper than a missed incident. More affordable than the competition.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Free',
                price: '$0',
                desc: 'For side projects and getting started',
                features: ['3 monitors', 'Email alerts', '7-day ping history', 'Community support'],
                cta: 'Start free',
                highlight: false,
              },
              {
                name: 'Pro',
                price: '$5',
                period: '/mo',
                desc: 'For professionals and small teams',
                features: ['50 monitors', 'Email + webhook alerts', 'Slack & Discord', '90-day history', 'Priority support', 'Public status page'],
                cta: 'Start Pro',
                highlight: true,
              },
              {
                name: 'Business',
                price: '$19',
                period: '/mo',
                desc: 'For teams that depend on their jobs',
                features: ['Unlimited monitors', 'All Pro features', 'API access', 'Unlimited history', 'Team members', 'Custom status page', 'SLA guarantee'],
                cta: 'Start Business',
                highlight: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-xl p-6 border ${
                  plan.highlight
                    ? 'bg-green-500/10 border-green-500/50 ring-1 ring-green-500/30'
                    : 'bg-slate-800/40 border-slate-700'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 bg-green-500 text-slate-900 text-xs font-bold rounded-full">MOST POPULAR</span>
                  </div>
                )}
                <div className="mb-4">
                  <div className="text-slate-400 text-sm mb-1">{plan.name}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-slate-100">{plan.price}</span>
                    {plan.period && <span className="text-slate-400">{plan.period}</span>}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{plan.desc}</div>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className="text-green-400 text-xs">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={`block text-center py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    plan.highlight
                      ? 'bg-green-500 hover:bg-green-400 text-slate-900'
                      : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/pricing" className="text-green-400 hover:text-green-300 text-sm transition-colors">
              Compare all features →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-100 mb-6">
            Stop finding out from your users.
          </h2>
          <p className="text-slate-400 mb-10 leading-relaxed text-lg">
            The backup that silently failed. The email queue that stopped processing.
            The report that was never generated. CronPing catches them all.
          </p>
          <Link
            href="/dashboard"
            className="inline-block px-10 py-4 bg-green-500 hover:bg-green-400 text-slate-900 font-bold text-lg rounded-lg transition-colors"
          >
            Start monitoring free →
          </Link>
          <div className="mt-4 text-sm text-slate-500">No credit card required. 3 monitors free forever.</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-green-400 font-bold">
            <span>⚡</span>
            <span>CronPing</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <Link href="/pricing" className="hover:text-slate-300 transition-colors">Pricing</Link>
            <Link href="/demo" className="hover:text-slate-300 transition-colors">Demo</Link>
            <Link href="/dashboard" className="hover:text-slate-300 transition-colors">Dashboard</Link>
            <span>Built with ⚡ for devs</span>
          </div>
          <div className="text-xs text-slate-600">© 2024 CronPing. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
