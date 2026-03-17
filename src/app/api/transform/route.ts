import { NextRequest } from 'next/server';
import { runPipeline } from '@/lib/pipeline';
import type { SSEEvent } from '@/lib/types';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  let body: { flaw?: unknown };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400 });
  }

  const flaw = body.flaw;
  if (typeof flaw !== 'string' || flaw.trim().length === 0) {
    return new Response(JSON.stringify({ error: 'flaw must be a non-empty string' }), { status: 400 });
  }
  if (flaw.length > 500) {
    return new Response(JSON.stringify({ error: 'flaw must be 500 characters or fewer' }), { status: 400 });
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      function sendEvent(event: SSEEvent) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
      }

      try {
        for await (const event of runPipeline(flaw.trim())) {
          sendEvent(event);
          if (event.type === 'error' || event.type === 'final') break;
        }
      } catch (err) {
        sendEvent({ type: 'error', message: err instanceof Error ? err.message : 'Unexpected error' });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
