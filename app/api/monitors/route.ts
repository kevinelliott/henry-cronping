import { NextRequest, NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { DEMO_MONITORS } from '@/lib/demo-data';
import { CreateMonitorInput } from '@/lib/types';

function randomSlug(name: string): string {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);
  const suffix = Math.random().toString(36).slice(2, 8);
  return `${base}-${suffix}`;
}

// GET /api/monitors
export async function GET() {
  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from('monitors')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ monitors: data });
  }

  // Demo mode
  return NextResponse.json({ monitors: DEMO_MONITORS, demo: true });
}

// POST /api/monitors
export async function POST(request: NextRequest) {
  let body: CreateMonitorInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  if (!body.name) {
    return NextResponse.json({ error: 'name is required' }, { status: 400 });
  }

  const slug = randomSlug(body.name);

  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from('monitors')
      .insert({
        name: body.name,
        slug,
        schedule_type: body.schedule_type || 'interval',
        interval_seconds: body.interval_seconds,
        cron_expression: body.cron_expression,
        grace_seconds: body.grace_seconds || 300,
        alert_email: body.alert_email,
        alert_webhook: body.alert_webhook,
        status: 'new',
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ monitor: data }, { status: 201 });
  }

  // Demo mode
  const demo = {
    id: `demo-${Date.now()}`,
    ...body,
    slug,
    grace_seconds: body.grace_seconds || 300,
    status: 'new' as const,
    created_at: new Date().toISOString(),
    paused: false,
  };
  return NextResponse.json({ monitor: demo, demo: true }, { status: 201 });
}
