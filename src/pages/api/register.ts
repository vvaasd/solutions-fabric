import type { APIRoute } from 'astro';
import { GOOGLE_SHEETS_URL } from 'astro:env/server';

export const POST: APIRoute = async ({ request }) => {
  try {
    if (!GOOGLE_SHEETS_URL || GOOGLE_SHEETS_URL === 'https://example.com') {
      console.error('ОШИБКА: GOOGLE_SHEETS_URL не настроен!');
      return new Response(
        JSON.stringify({ error: 'Server configuration error' }),
        { status: 500 }
      );
    }

    const rawBody = await request.text();

    if (!rawBody) {
      return new Response(JSON.stringify({ error: 'Empty body' }), {
        status: 400,
      });
    }

    const response = await fetch(GOOGLE_SHEETS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: rawBody,
    });

    const resultText = await response.text();

    return new Response(resultText, {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        status: 'error',
        message: error || 'Internal Server Error',
      }),
      { status: 500 }
    );
  }
};
