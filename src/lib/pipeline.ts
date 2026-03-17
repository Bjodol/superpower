import Anthropic from '@anthropic-ai/sdk';
import type { AnalysisOutput, ReframeOutput, SSEEvent } from './types';
import { buildAnalysisPrompt, buildReframePrompt, buildPostPrompt } from './prompts';

const client = new Anthropic();

function stripCodeFences(text: string): string {
  return text.replace(/^```(?:json)?\n?/m, '').replace(/\n?```$/m, '').trim();
}

async function callClaude(prompt: string, temperature: number, maxTokens: number): Promise<string> {
  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: maxTokens,
    temperature,
    messages: [{ role: 'user', content: prompt }],
  });

  const content = message.content[0];
  if (content.type !== 'text') throw new Error('Unexpected response type from Claude');
  return content.text;
}

export async function* runPipeline(flaw: string): AsyncGenerator<SSEEvent> {
  // Step 1: Analyze
  yield { type: 'step_start', step: 1, label: 'Analyzing your flaw...' };

  let analysisRaw: string;
  try {
    analysisRaw = await callClaude(buildAnalysisPrompt(flaw), 0.3, 600);
  } catch (err) {
    yield { type: 'error', message: `Analysis failed: ${err instanceof Error ? err.message : String(err)}` };
    return;
  }

  let analysis: AnalysisOutput;
  try {
    analysis = JSON.parse(stripCodeFences(analysisRaw)) as AnalysisOutput;
  } catch {
    yield { type: 'error', message: 'Failed to parse analysis response. Please try again.' };
    return;
  }

  yield { type: 'step_done', step: 1, output: JSON.stringify(analysis) };

  // Step 2: Reframe
  yield { type: 'step_start', step: 2, label: 'Forging your superpower...' };

  let reframeRaw: string;
  try {
    reframeRaw = await callClaude(buildReframePrompt(flaw, analysis), 0.8, 800);
  } catch (err) {
    yield { type: 'error', message: `Reframe failed: ${err instanceof Error ? err.message : String(err)}` };
    return;
  }

  let reframe: ReframeOutput;
  try {
    reframe = JSON.parse(stripCodeFences(reframeRaw)) as ReframeOutput;
  } catch {
    yield { type: 'error', message: 'Failed to parse reframe response. Please try again.' };
    return;
  }

  yield { type: 'step_done', step: 2, output: JSON.stringify(reframe) };

  // Step 3: Generate post
  yield { type: 'step_start', step: 3, label: 'Writing your LinkedIn post...' };

  let post: string;
  try {
    post = await callClaude(buildPostPrompt(flaw, analysis, reframe), 0.9, 1000);
  } catch (err) {
    yield { type: 'error', message: `Post generation failed: ${err instanceof Error ? err.message : String(err)}` };
    return;
  }

  yield { type: 'step_done', step: 3, output: '' };
  yield { type: 'final', post };
}
