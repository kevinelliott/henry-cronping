import { NextRequest, NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { DEMO_PINGS } from '@/lib/demo-data';

// GET /api/monitors/[id]/pings
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const url = new URL(request.url);
  const limit = parseInt(url.searchParams.get('limit') || '50');

  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from('pings')
      .select('*')
      .eq('monitor_id', id)
      .order('pinged_at', { ascending: false })
      .limit(limit);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ pings: data });
  }

  // Demo mode
  return NextResponse.json({
    pings: (DEMO_PINGS[id] || []).slice(0, limit),
    demo: true,
  });
}
