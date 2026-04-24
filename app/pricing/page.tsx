import Link from 'next/link';
import Navbar from '@/components/Navbar';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '',
    desc: 'For side projects and getting started.',
    highlight: false,
    features: {
      'Monitors': '3',
      'Ping history': '7 days',
      'Email alerts': '✓',
      'Webhook alerts': '—',
      'Slack / Discord': '—',
      'API access': '—',
      'Team members': '—',
      'Status page': '—',
      'Support': 'Community',
    },
    cta: 'Start free',
    ctaHref: '/dashboard',
  },
  {
    name: 'Pro',
    price: '$5',
    period: '/mo',
    desc: 'For professionals who need more monitors and integrations.',
    highlight: true,
    features: {
      'Monitors': '50',
      'Ping history': '90 days',
      'Email alerts': '✓',
      'Webhook alerts': '✓',
      'Slack / Discord': '✓',
      'API access': '—',
      'Team members': '3',
      'Status page': '✓',
      'Support': 'Priority email',
    },
    cta: 'Start Pro',
    ctaHref: '/dashboard',
  },
  {
    name: 'Business',
    price: '$19',
    period: '/mo',
    desc: 'For teams and companies that depend on their scheduled jobs.',
    highlight: false,
    features: {
      'Monitors': 'Unlimited',
      'Ping history': 'Unlimited',
      'Email alerts': '✓',
      'Webhook alerts': '✓',
      'Slack / Discord': '✓',
      'API access': '✓',
      'Team members': 'Unlimited',
      'Status page': 'Custom domain',
      'Support': 'SLA + priority',
    },
    cta: 'Start Business',
    ctaHref: '/dashboard',
  },
];

const FEATURE_ROWS = [
  'Monitors',
  'Ping history',
  'Email alerts',
  'Webhook alerts',
  'Slack / Discord',
  'API access',
  'Team members',
  'Status page',
  'Support',
];

const COMPETITORS = [
  { name: 'CronPing', price: '$5/mo', monitors: '50', history: '90 days', webhook: '✓', slack: '✓', highlight: true },
  { name: 'Cronitor', price: '$20/mo', monitors: '50', history: '60 days', webhook: '✓', slack: '✓', highlight: false },
  { name: "Dead Man's Snitch", price: '$25/mo', monitors: '25', history: '30 days', webhook: '✓', slack: '✓', highlight: false },
  { name: 'Healthchecks.io', price: '$20/mo', monitors: '500', history: '365 days', webhook: '✓', slack: '✓', highlight: false },
];

const FAQ = [
  {
    q: 'What counts as a "monitor"?',
    a: 'One monitor = one unique ping URL. Each cron job you want to monitor needs its own monitor.',
  },
  {
    q: 'How do pings work exactly?',
    a: 'Your cron job calls a unique URL via curl. CronPing records the timestamp. If the next expected ping doesn\'t arrive within the grace period, an alert fires.',
  },
  {
    q: 'What happens if my job fails before the curl call?',
    a: 'That\'s the point — if your job exits before curling, the ping never arrives and we alert you. Put the curl at the end of your job to catch failures.',
  },
  {
    q: 'Can I monitor jobs that run on irregular schedules?',
    a: 'Yes. You can use cron expressions (e.g., "0 9 * * 1-5" for weekdays at 9am) or just set a max gap between pings.',
  },
  {
    q: 'Do you offer a free trial of Pro?',
    a: 'Yes — sign up with a free account and you get a 14-day Pro trial automatically. No credit card needed.',
  },
  {
    q: 'What ping infrastructure do you run on?',
    a: 'CronPing is built on edge infrastructure with 99.99% uptime SLA. Ping endpoints are globally distributed and respond in under 50ms.',
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-100 mb-4">Simple, honest pricing</h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Cheaper than one missed incident. More affordable than every competitor.
            No lock-in, no surprise bills.
          </p>
        </div>

        {/* Plan cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {PLANS.map(plan => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-7 border flex flex-col ${
                plan.highlight
                  ? 'bg-green-500/10 border-green-500/50 ring-2 ring-green-500/20'
                  : 'bg-slate-800/40 border-slate-700'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-green-500 text-slate-900 text-xs font-bold rounded-full shadow">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="mb-6">
                <div className="text-slate-400 text-sm font-medium mb-1">{plan.name}</div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold text-slate-100">{plan.price}</span>
                  {plan.period && <span className="text-slate-400">{plan.period}</span>}
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{plan.desc}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {FEATURE_ROWS.map(feat => (
                  <li key={feat} className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">{feat}</span>
                    <span className={
                      plan.features[feat as keyof typeof plan.features] === '—'
                        ? 'text-slate-600'
                        : plan.features[feat as keyof typeof plan.features] === '✓'
                        ? 'text-green-400'
                        : 'text-slate-200 font-medium'
                    }>
                      {plan.features[feat as keyof typeof plan.features]}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.ctaHref}
                className={`block text-center py-3 rounded-xl text-sm font-bold transition-colors ${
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

        {/* Feature comparison table */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-100 mb-8 text-center">Full feature comparison</h2>
          <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4 border-b border-slate-700">
              <div className="px-6 py-4 text-sm font-medium text-slate-400">Feature</div>
              {PLANS.map(p => (
                <div key={p.name} className={`px-6 py-4 text-sm font-bold text-center ${p.highlight ? 'text-green-400' : 'text-slate-300'}`}>
                  {p.name}
                </div>
              ))}
            </div>
            {FEATURE_ROWS.map((feat, i) => (
              <div key={feat} className={`grid grid-cols-4 ${i < FEATURE_ROWS.length - 1 ? 'border-b border-slate-800' : ''}`}>
                <div className="px-6 py-3.5 text-sm text-slate-400">{feat}</div>
                {PLANS.map(p => (
                  <div key={p.name} className="px-6 py-3.5 text-sm text-center">
                    <span className={
                      p.features[feat as keyof typeof p.features] === '—'
                        ? 'text-slate-600'
                        : p.features[feat as keyof typeof p.features] === '✓'
                        ? 'text-green-400 text-base'
                        : 'text-slate-200 font-medium'
                    }>
                      {p.features[feat as keyof typeof p.features]}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Competitor comparison */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-100 mb-2 text-center">vs. the competition</h2>
          <p className="text-slate-400 text-center text-sm mb-8">Why pay 4× more for the same thing?</p>
          <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-6 border-b border-slate-700 text-xs font-medium text-slate-400 uppercase tracking-wide">
              <div className="px-5 py-3 col-span-2">Service</div>
              <div className="px-5 py-3 text-center">Price</div>
              <div className="px-5 py-3 text-center">Monitors</div>
              <div className="px-5 py-3 text-center">Webhooks</div>
              <div className="px-5 py-3 text-center">Slack</div>
            </div>
            {COMPETITORS.map((c, i) => (
              <div key={c.name} className={`grid grid-cols-6 ${i < COMPETITORS.length - 1 ? 'border-b border-slate-800' : ''} ${c.highlight ? 'bg-green-500/5' : ''}`}>
                <div className="px-5 py-3.5 col-span-2 flex items-center gap-2">
                  <span className={`text-sm font-medium ${c.highlight ? 'text-green-400' : 'text-slate-300'}`}>{c.name}</span>
                  {c.highlight && <span className="text-xs px-1.5 py-0.5 bg-green-500/20 text-green-400 rounded">you are here</span>}
                </div>
                <div className={`px-5 py-3.5 text-sm text-center ${c.highlight ? 'text-green-400 font-bold' : 'text-slate-300'}`}>{c.price}</div>
                <div className="px-5 py-3.5 text-sm text-center text-slate-300">{c.monitors}</div>
                <div className="px-5 py-3.5 text-sm text-center text-green-400">{c.webhook}</div>
                <div className="px-5 py-3.5 text-sm text-center text-green-400">{c.slack}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-100 mb-8 text-center">FAQ</h2>
          <div className="space-y-4">
            {FAQ.map(item => (
              <div key={item.q} className="bg-slate-800/40 border border-slate-700 rounded-xl p-5">
                <h3 className="font-medium text-slate-200 mb-2">{item.q}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-12 border-t border-slate-800">
          <h2 className="text-3xl font-bold text-slate-100 mb-4">Start monitoring for free</h2>
          <p className="text-slate-400 mb-8">3 monitors, no credit card. Upgrade when you need more.</p>
          <Link
            href="/dashboard"
            className="inline-block px-10 py-4 bg-green-500 hover:bg-green-400 text-slate-900 font-bold text-lg rounded-xl transition-colors"
          >
            Get started →
          </Link>
          <div className="mt-4 text-xs text-slate-500">14-day Pro trial included. No surprises.</div>
        </div>
      </div>
    </div>
  );
}
