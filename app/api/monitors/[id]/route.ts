import { NextRequest, NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { DEMO_MONITORS, DEMO_PINGS, DEMO_ALERTS } from '@/lib/demo-data';

// GET /api/monitors/[id]
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (isSupabaseConfigured() && supabase) {
    const { data: monitor, error } = await supabase
      .from('monitors')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !monitor) {
      return NextResponse.json({ error: 'Monitor not found' }, { status: 404 });
    }

    const { data: pings } = await supabase
      .from('pings')
      .select('*')
      .eq('monitor_id', id)
      .order('pinged_at', { ascending: false })
      .limit(50);

    return NextResponse.json({ monitor, pings: pings || [] });
  }

  // Demo mode
  const monitor = DEMO_MONITORS.find(m => m.id === id);
  if (!monitor) {
    return NextResponse.json({ error: 'Monitor not found' }, { status: 404 });
  }

  return NextResponse.json({
    monitor,
    pings: DEMO_PINGS[id] || [],
    alerts: DEMO_ALERTS.filter(a => a.monitor_id === id),
    demo: true,
  });
}

// DELETE /api/monitors/[id]
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (isSupabaseConfigured() && supabase) {
    const { error } = await supabase
      .from('monitors')
      .delete()
      .eq('id', id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ deleted: true });
  }

  return NextResponse.json({ deleted: true, demo: true });
}

// PATCH /api/monitors/[id]
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from('monitors')
      .update(body)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ monitor: data });
  }

  const monitor = DEMO_MONITORS.find(m => m.id === id);
  return NextResponse.json({ monitor: { ...monitor, ...body }, demo: true });
}
