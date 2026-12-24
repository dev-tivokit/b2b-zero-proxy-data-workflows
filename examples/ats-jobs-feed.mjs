#!/usr/bin/env node
// Standalone zero-dependency Greenhouse / Ashby / Lever ATS job fetcher (Node 20+)
// Usage: node examples/ats-jobs-feed.mjs stripe linear

const slugs = process.argv.slice(2);
if (slugs.length === 0) {
  console.log('Usage: node examples/ats-jobs-feed.mjs <companySlug> [...]');
  process.exit(0);
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'TivoKit-OSS/1.0' } });
  return res.ok ? res.json() : null;
}

for (const slug of slugs) {
  const gh = await fetchJson(`https://boards-api.greenhouse.io/v1/boards/${slug}/jobs`);
  if (gh?.jobs?.length) {
    console.log(`[greenhouse:${slug}] ${gh.jobs.length} open roles (sample: ${gh.jobs[0].title})`);
    continue;
  }
  const ashby = await fetchJson(`https://api.ashbyhq.com/posting-api/job-board/${slug}`);
  if (ashby?.jobs?.length) {
    console.log(`[ashby:${slug}] ${ashby.jobs.length} open roles (sample: ${ashby.jobs[0].title})`);
    continue;
  }
  const lever = await fetchJson(`https://api.lever.co/v0/postings/${slug}?mode=json`);
  if (Array.isArray(lever) && lever.length) {
    console.log(`[lever:${slug}] ${lever.length} open roles (sample: ${lever[0].text})`);
    continue;
  }
  console.log(`[${slug}] No public Greenhouse/Ashby/Lever board detected.`);
}
