import { NextRequest } from 'next/server';

export const runtime = 'nodejs';

type WebhookResponse = {
  output?: string;
  message?: string;
};

export async function POST(req: NextRequest) {
  try {
    const { message } = (await req.json()) as { message?: string };
    if (!message || typeof message !== 'string') {
      return new Response(JSON.stringify({ error: 'Invalid message' }), { status: 400 });
    }

    const webhookUrl = process.env.WEBHOOK_URL;
    if (!webhookUrl) {
      return new Response(JSON.stringify({ error: 'Missing WEBHOOK_URL in env' }), { status: 500 });
    }

    const webhookRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });

    if (!webhookRes.ok) {
      const text = await webhookRes.text().catch(() => '');
      return new Response(JSON.stringify({ error: `Webhook error: ${webhookRes.status} ${text}` }), { status: 502 });
    }

    const data = (await webhookRes.json().catch(() => ({}))) as WebhookResponse;
    const reply = data.output ?? data.message ?? '';

    return Response.json({ reply });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Unknown error';
    return new Response(JSON.stringify({ error: msg }), { status: 500 });
  }
}


