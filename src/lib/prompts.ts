import type { AnalysisOutput, ReframeOutput } from './types';

export function buildAnalysisPrompt(flaw: string): string {
  return `You are a cognitive behavioral analyst specializing in reframing personal narratives.

A person describes their personal flaw: "${flaw}"

Analyze this flaw and deconstruct it into its underlying components. Respond with ONLY valid JSON (no markdown, no code fences) in this exact shape:
{
  "coreTraits": ["trait1", "trait2", "trait3"],
  "underlyingStrength": "the hidden strength behind this flaw",
  "emotionalPattern": "the emotional pattern driving this behavior"
}

Rules:
- coreTraits: 3-5 specific traits that make up this flaw
- underlyingStrength: a single positive strength that is the flip side of this flaw
- emotionalPattern: a single sentence describing the emotional driver
- Be insightful and specific, not generic`;
}

export function buildReframePrompt(flaw: string, analysis: AnalysisOutput): string {
  return `You are a mythologist and superhero creator who transforms human flaws into origin stories.

Original flaw: "${flaw}"

Psychological analysis:
- Core traits: ${analysis.coreTraits.join(', ')}
- Underlying strength: ${analysis.underlyingStrength}
- Emotional pattern: ${analysis.emotionalPattern}

Create a superhero identity that channels this flaw into a power. Respond with ONLY valid JSON (no markdown, no code fences) in this exact shape:
{
  "superheroName": "The [Title] [Name]",
  "alias": "catchy one-word or short alias",
  "powers": ["power1", "power2", "power3"],
  "origin": "one-sentence cinematic origin hook"
}

Rules:
- superheroName: dramatic, specific to the flaw's strength (e.g., "The Infinite Analyst")
- alias: punchy and memorable (e.g., "Overthinkr")
- powers: 3-4 specific superpowers that directly derive from the original flaw
- origin: a single gripping sentence that frames how the flaw became a power
- Be creative, specific, and empowering`;
}

export function buildPostPrompt(flaw: string, analysis: AnalysisOutput, reframe: ReframeOutput): string {
  return `You are a LinkedIn ghostwriter who specializes in authentic, vulnerable, yet empowering posts.

Write a first-person LinkedIn post for someone whose personal flaw is: "${flaw}"

Their superhero identity:
- Name: ${reframe.superheroName} (alias: ${reframe.alias})
- Origin: ${reframe.origin}
- Powers: ${reframe.powers.join(', ')}
- Underlying strength: ${analysis.underlyingStrength}

Guidelines:
- Open with a bold, vulnerable hook that names the flaw directly (1-2 sentences)
- Pivot naturally to the reframe — how you discovered this flaw is actually a superpower
- Name the specific powers conversationally (weave them in, don't list them robotically)
- Close with an inspiring call to action inviting others to share their "flaws"
- End with 3-5 relevant hashtags on the last line
- Total length: 250-350 words
- Tone: authentic, first-person, professional but human — like a real LinkedIn post
- Do NOT use cheesy corporate speak
- Do NOT use the word "journey" more than once
- Write ONLY the post content, no preamble or explanation`;
}
