#!/usr/bin/env node
// Standalone zero-dependency llms.txt + robots.txt AI-crawler checker (Node 20+)
// Usage: node examples/llms-txt-audit.mjs https://docs.apify.com https://www.tivokit.com

const targets = process.argv.slice(2);
const urls = targets.length ? targets : ['https://docs.apify.com', 'https://www.tivokit.com'];

for (const raw of urls) {
  const origin = new URL(raw.startsWith('http') ? raw : `https://${raw}`).origin;
  const [robots, llms] = await Promise.all([
    fetch(`${origin}/robots.txt`).then(r => (r.ok ? r.text() : '')).catch(() => ''),
    fetch(`${origin}/llms.txt`).then(r => (r.ok ? r.text() : '')).catch(() => ''),
  ]);
  const hasLlms = llms.trim().length > 20 && !/<html/i.test(llms);
  const blocksGpt = /user-agent:\s*gptbot[\s\S]{0,80}disallow:\s*\/\s*$/im.test(robots);
  console.log({ origin, hasRobotsTxt: robots.length > 0, hasLlmsTxt: hasLlms, gptBotBlocked: blocksGpt });
}
