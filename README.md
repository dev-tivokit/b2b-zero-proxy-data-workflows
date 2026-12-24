# Zero-Proxy B2B Data Workflows (n8n, Apify, MCP & Node.js)

Ready-to-run **zero-proxy** B2B data pipelines, standalone Node.js 20 examples, and **importable n8n workflow JSONs** using official public JSON endpoints — no residential proxies, no headless browsers, no flaky HTML scraping.

Maintained by [TivoKit](https://www.tivokit.com/market).

---

## Included Pipelines & Hosted Apify Actors

| Use Case | Official Public Endpoints | Hosted Apify Actor (256MB, Zero Proxy) | Local Example / n8n |
| :--- | :--- | :--- | :--- |
| **ATS Hiring-Intent Signals** | Greenhouse, Lever & Ashby Public JSON APIs | [tivokit/ats-jobs-scraper](https://apify.com/tivokit/ats-jobs-scraper) | `examples/ats-jobs-feed.mjs` & `n8n/ats-hiring-intent.json` |
| **Sitemap, `llms.txt` & AI-Readiness (GEO)** | `robots.txt` AI bots, `.xml.gz` sitemaps, `/llms.txt` | [tivokit/sitemap-llms-txt-extractor](https://apify.com/tivokit/sitemap-llms-txt-extractor) | `examples/llms-txt-audit.mjs` & `n8n/geo-ai-audit.json` |
| **SaaS Vendor Security Posture** | HSTS/CSP headers, `security.txt`, `/security`, `trust.*` | [tivokit/security-questionnaire-prep](https://apify.com/tivokit/security-questionnaire-prep) | Pairs with [Vendor Security Answer Library](https://www.tivokit.com/packs/vendor-security-answer-library) |
| **Hacker News Buying-Intent Leads** | Official Algolia HN Search API | [tivokit/hackernews-buying-intent-scraper](https://apify.com/tivokit/hackernews-buying-intent-scraper) | Ideal for `"alternative to"` & `Ask HN` tracking |
| **NIST NVD CVE Security Feed** | Official NIST NVD v2 REST API | [tivokit/nvd-cve-feed-extractor](https://apify.com/tivokit/nvd-cve-feed-extractor) | Scheduled CVSS vulnerability monitoring |

---

## Quick Start (Standalone Node.js 20 — Zero Dependencies)

### 1. Fetch Live Greenhouse / Lever / Ashby Jobs
```bash
node examples/ats-jobs-feed.mjs stripe linear
```

### 2. Audit Any Site's `llms.txt` & AI Crawler Permissions (`GPTBot`, `ClaudeBot`, `PerplexityBot`)
```bash
node examples/llms-txt-audit.mjs https://docs.apify.com https://www.tivokit.com
```

### 3. Import into n8n
Download any JSON file in `n8n/`, click **Workflows → Import from File** in n8n, add your Apify API token, and schedule daily runs straight into Slack, HubSpot, or Clay.

---

## License
MIT — free for personal and commercial automation workflows.
