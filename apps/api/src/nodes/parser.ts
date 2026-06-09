import Anthropic from '@anthropic-ai/sdk';
import type { QAPair } from '@repo/types';

const anthropic = new Anthropic({ apiKey: process.env['ANTHROPIC_API_KEY'] });

const SYSTEM_PROMPT = `You are an expert interview analyst. Given a raw interview transcript, extract every question-answer pair.
Return ONLY a valid JSON array — no markdown, no explanation.
Each element must have exactly: { "index": number, "question": string, "answer": string }`;

export async function parseInterview(rawText: string): Promise<QAPair[]> {
  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: rawText }],
  });

  const block = message.content[0];
  if (block?.type !== 'text') throw new Error('Unexpected response type from Claude');

  return JSON.parse(block.text) as QAPair[];
}
