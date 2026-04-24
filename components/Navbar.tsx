'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/');

  return (
    <nav className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 text-green-400 font-bold text-lg hover:text-green-300 transition-colors">
              <span className="text-xl">⚡</span>
              <span>CronPing</span>
            </Link>
            <div className="hidden md:flex items-center gap-1">
              <Link
                href="/dashboard"
                className={`px-3 py-1.5 rounded text-sm transition-colors ${
                  isActive('/dashboard') ? 'text-green-400 bg-slate-800' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/demo"
                className={`px-3 py-1.5 rounded text-sm transition-colors ${
                  isActive('/demo') ? 'text-green-400 bg-slate-800' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                Demo
              </Link>
              <Link
                href="/pricing"
                className={`px-3 py-1.5 rounded text-sm transition-colors ${
                  isActive('/pricing') ? 'text-green-400 bg-slate-800' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                Pricing
              </Link>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-sm text-slate-400 hover:text-slate-200 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-1.5 bg-green-500 hover:bg-green-400 text-slate-900 text-sm font-semibold rounded transition-colors"
            >
              Start free →
            </Link>
          </div>
          <button
            className="md:hidden text-slate-400 hover:text-slate-200"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-slate-800 flex flex-col gap-1">
            <Link href="/dashboard" className="px-3 py-2 text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded">Dashboard</Link>
            <Link href="/demo" className="px-3 py-2 text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded">Demo</Link>
            <Link href="/pricing" className="px-3 py-2 text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded">Pricing</Link>
            <Link href="/dashboard" className="mt-2 px-3 py-2 bg-green-500 text-slate-900 text-sm font-semibold rounded text-center">Start free →</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
