import { NextRequest, NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { DEMO_MONITORS } from '@/lib/demo-data';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const startTime = Date.now();
  const sourceIp =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  // If Supabase is configured, use real DB
  if (isSupabaseConfigured() && supabase) {
    const { data: monitor, error } = await supabase
      .from('monitors')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error || !monitor) {
      return NextResponse.json({ error: 'Monitor not found', slug }, { status: 404 });
    }

    if (monitor.paused) {
      return NextResponse.json({ status: 'paused', monitor: monitor.name }, { status: 200 });
    }

    const durationMs = Date.now() - startTime;
    const now = new Date().toISOString();

    // Record the ping
    await supabase.from('pings').insert({
      monitor_id: monitor.id,
      source_ip: sourceIp,
      duration_ms: durationMs,
    });

    // Update monitor status
    const intervalSecs = monitor.interval_seconds || 3600;
    const nextExpected = new Date(Date.now() + intervalSecs * 1000).toISOString();

    await supabase.from('monitors').update({
      status: 'healthy',
      last_ping_at: now,
      next_expected_at: nextExpected,
    }).eq('id', monitor.id);

    return NextResponse.json({
      status: 'ok',
      monitor: monitor.name,
      ts: now,
    });
  }

  // Demo mode — no Supabase
  const demoMonitor = DEMO_MONITORS.find(m => m.slug === slug);
  if (!demoMonitor) {
    return NextResponse.json({ error: 'Monitor not found', slug }, { status: 404 });
  }

  return NextResponse.json({
    status: 'ok',
    monitor: demoMonitor.name,
    ts: new Date().toISOString(),
    note: 'demo mode — no Supabase configured',
  });
}

// Also support POST (some tools use POST)
export const POST = GET;
