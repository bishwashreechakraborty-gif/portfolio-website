import test from 'node:test';
import assert from 'node:assert/strict';
import {
  categorizeAndSortProjects,
  fetchGitHubProjects,
  formatRepoTitle,
  normalizeHttpUrl,
} from '../src/services/githubProjects.js';

test('auto-discovers new public repo, formats title, and sorts newest first in Other Projects', () => {
  const repos = [
    {
      name: 'older-tool',
      description: 'An older utility',
      html_url: 'https://github.com/bishwashreechakraborty-gif/older-tool',
      homepage: '',
      language: 'Python',
      topics: ['cli'],
      pushed_at: '2026-06-01T10:00:00Z',
      fork: false,
    },
    {
      name: 'brand-new-ai-agent',
      description: 'Newly pushed repo',
      html_url: 'https://github.com/bishwashreechakraborty-gif/brand-new-ai-agent',
      homepage: 'https://brand-new-ai-agent.vercel.app',
      language: 'TypeScript',
      topics: ['rag', 'fastapi'],
      pushed_at: '2026-12-19T12:00:00Z',
      fork: false,
    },
  ];

  const result = categorizeAndSortProjects(repos);
  assert.equal(result.other.length, 2);
  assert.equal(result.other[0].repoName, 'brand-new-ai-agent');
  assert.equal(result.other[0].title, 'Brand New AI Agent');
  assert.equal(result.other[0].demoUrl, 'https://brand-new-ai-agent.vercel.app/');
  assert.deepEqual(result.other[0].tags, ['TypeScript', 'RAG', 'FastAPI']);
});

test('routes GitHub topic `featured` and `in-progress` dynamically while stripping control topics', () => {
  const repos = [
    {
      name: 'auto-featured-vision',
      description: 'Vision pipeline',
      html_url: 'https://github.com/bishwashreechakraborty-gif/auto-featured-vision',
      homepage: '',
      language: 'Python',
      topics: ['featured', 'opencv', 'computer-vision'],
      pushed_at: '2026-12-18T10:00:00Z',
      fork: false,
    },
    {
      name: 'auto-wip-compiler',
      description: 'Toy compiler build',
      html_url: 'https://github.com/bishwashreechakraborty-gif/auto-wip-compiler',
      homepage: '',
      language: 'C++',
      topics: ['in-progress', 'cpp'],
      pushed_at: '2026-12-19T09:00:00Z',
      fork: false,
    },
  ];

  const result = categorizeAndSortProjects(repos);
  assert.equal(result.featured.length, 1);
  assert.equal(result.featured[0].repoName, 'auto-featured-vision');
  assert.equal(result.featured[0].status, 'Completed');
  assert.ok(!result.featured[0].tags.includes('Featured'));

  assert.equal(result.currentlyBuilding.length, 1);
  assert.equal(result.currentlyBuilding[0].repoName, 'auto-wip-compiler');
  assert.equal(result.currentlyBuilding[0].status, 'In Progress');
});

test('excludes profile repo, forks, and portfolio-hidden repositories', () => {
  const repos = [
    { name: 'bishwashreechakraborty-gif', fork: false, topics: [] },
    { name: 'github-readme-stats', fork: true, topics: [] },
    { name: 'secret-draft', fork: false, topics: ['portfolio-hidden'] },
    {
      name: 'visible-repo',
      fork: false,
      topics: [],
      pushed_at: '2026-12-18T00:00:00Z',
    },
  ];

  const result = categorizeAndSortProjects(repos);
  assert.equal(result.totalCount, 1);
  assert.equal(result.other[0].repoName, 'visible-repo');
});

test('handles missing description, unsafe/empty demo URLs, and missing tech metadata gracefully', () => {
  assert.equal(normalizeHttpUrl('javascript:alert(1)'), null);
  assert.equal(normalizeHttpUrl('   '), null);
  assert.equal(formatRepoTitle('my_ml-app'), 'My ML App');

  const result = categorizeAndSortProjects([
    {
      name: 'minimal-repo',
      description: null,
      html_url: 'https://github.com/bishwashreechakraborty-gif/minimal-repo',
      homepage: 'not-a-valid-url',
      language: null,
      topics: [],
      pushed_at: '2026-12-18T00:00:00Z',
      fork: false,
    },
  ]);

  const item = result.other[0];
  assert.equal(item.description, 'Public software repository maintained on GitHub.');
  assert.equal(item.demoUrl, null);
  assert.deepEqual(item.tags, ['Open Source']);
});

test('fetchGitHubProjects uses unauthenticated public API, caches results, and falls back on error', async () => {
  const memoryStore = new Map();
  const mockStorage = {
    getItem: (k) => memoryStore.get(k) ?? null,
    setItem: (k, v) => memoryStore.set(k, v),
  };

  let calledWith = null;
  const liveResult = await fetchGitHubProjects({
    storage: mockStorage,
    fetchImpl: async (url, init) => {
      calledWith = { url, init };
      return {
        ok: true,
        json: async () => [
          {
            name: 'live-sync-test',
            description: 'Fetched from API',
            html_url: 'https://github.com/bishwashreechakraborty-gif/live-sync-test',
            language: 'Python',
            topics: ['featured'],
            pushed_at: '2026-12-18T12:00:00Z',
            fork: false,
          },
        ],
      };
    },
  });

  assert.equal(liveResult.syncStatus, 'live');
  assert.equal(liveResult.featured[0].repoName, 'live-sync-test');
  assert.equal(calledWith.init.headers.Authorization, undefined);

  const cachedResult = await fetchGitHubProjects({
    storage: mockStorage,
    fetchImpl: async () => {
      throw new Error('Should not hit network when cached');
    },
  });
  assert.equal(cachedResult.syncStatus, 'cached');

  const fallbackResult = await fetchGitHubProjects({
    forceRefresh: true,
    storage: mockStorage,
    fetchImpl: async () => ({ ok: false, status: 403 }),
  });
  assert.equal(fallbackResult.syncStatus, 'fallback');
  assert.ok(fallbackResult.totalCount > 0);
});
