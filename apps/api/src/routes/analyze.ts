import Router from '@koa/router';
import { PassThrough } from 'stream';
import { parseInterview } from '../nodes/parser';
import type { SSEEvent } from '@repo/types';

export const analyzeRouter = new Router();

function sendEvent(stream: PassThrough, event: SSEEvent) {
  stream.write(`data: ${JSON.stringify(event)}\n\n`);
}

analyzeRouter.get('/api/analyze/stream', async (ctx) => {
  const rawText = ctx.query['text'];

  if (typeof rawText !== 'string' || rawText.trim() === '') {
    ctx.status = 400;
    ctx.body = { error: 'Query param "text" is required' };
    return;
  }

  ctx.set('Content-Type', 'text/event-stream');
  ctx.set('Cache-Control', 'no-cache');
  ctx.set('Connection', 'keep-alive');
  ctx.status = 200;

  const stream = new PassThrough();
  ctx.body = stream;

  try {
    sendEvent(stream, { node: 'parser', status: 'running' });

    const pairs = await parseInterview(rawText);

    sendEvent(stream, { node: 'parser', status: 'completed', data: { pairs } });
  } catch (err) {
    sendEvent(stream, {
      node: 'parser',
      status: 'failed',
      error: err instanceof Error ? err.message : String(err),
    });
  } finally {
    stream.end();
  }
});
