/**
 * Build-time / scheduled GitHub snapshot synchronizer.
 * Fetches public repositories for `bishwashreechakraborty-gif` (plus README summaries
 * for undocumented repos) and saves `src/data/githubSnapshot.json` as an always-fresh
 * fallback when client browsers are offline or rate-limited.
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const USERNAME = 'bishwashreechakraborty-gif';
const OUTPUT_PATH = resolve(process.cwd(), 'src/data/githubSnapshot.json');

function extractSummaryFromReadme(markdown) {
  if (!markdown) return '';
  const lines = markdown.split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (
      !line ||
      line.startsWith('#') ||
      line.startsWith('!') ||
      line.startsWith('<') ||
      line.startsWith('```') ||
      line.startsWith('---') ||
      line.startsWith('|') ||
      line.startsWith('[!')
    ) {
      continue;
    }
    const clean = line
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[*_`~]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (clean.length >= 30) {
      return clean.length > 220 ? `${clean.slice(0, 217).trim()}...` : clean;
    }
  }
  return '';
}

async function main() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-website-sync',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(
    `https://api.github.com/users/${USERNAME}/repos?sort=pushed&direction=desc&per_page=100`,
    { headers }
  );
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status}`);
  }

  const repos = await res.json();
  const normalized = [];

  for (const repo of repos) {
    if (!repo || repo.fork || repo.name === USERNAME) continue;

    let readmeSummary = '';
    let hasReadme = false;
    try {
      const branch = repo.default_branch || 'main';
      const readmeRes = await fetch(
        `https://raw.githubusercontent.com/${USERNAME}/${encodeURIComponent(repo.name)}/${encodeURIComponent(branch)}/README.md`
      );
      if (readmeRes.ok) {
        const text = await readmeRes.text();
        hasReadme = text.trim().length > 40;
        readmeSummary = extractSummaryFromReadme(text);
      }
    } catch {
      // Ignore transient README fetch failures
    }

    normalized.push({
      name: repo.name,
      description: repo.description || '',
      readmeSummary,
      hasReadme,
      html_url: repo.html_url,
      homepage: repo.homepage || '',
      language: repo.language || '',
      topics: Array.isArray(repo.topics) ? repo.topics : [],
      pushed_at: repo.pushed_at || repo.updated_at || '',
      default_branch: repo.default_branch || 'main',
      size: typeof repo.size === 'number' ? repo.size : 0,
      fork: Boolean(repo.fork),
      stargazers_count: Number(repo.stargazers_count || 0),
    });
  }

  const payload = {
    syncedAt: new Date().toISOString(),
    repositories: normalized,
  };

  writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf-8');
  console.log(`Synced ${normalized.length} repositories to ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
