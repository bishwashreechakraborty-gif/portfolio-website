import {
  GITHUB_CONFIG,
  fallbackRepositories,
  projectOverrides,
  snapshotSyncedAt,
} from '../data/projects.js';

const ACRONYM_MAP = {
  ai: 'AI',
  ml: 'ML',
  dl: 'DL',
  nlp: 'NLP',
  rag: 'RAG',
  llm: 'LLM',
  ui: 'UI',
  ux: 'UX',
  api: 'API',
  sql: 'SQL',
  mri: 'MRI',
  xai: 'XAI',
  js: 'JS',
  ts: 'TS',
  html: 'HTML',
  html5: 'HTML5',
  css: 'CSS',
  css3: 'CSS3',
  cpp: 'C++',
  oop: 'OOP',
  crud: 'CRUD',
  mvc: 'MVC',
  stl: 'STL',
  cicd: 'CI/CD',
  java: 'Java',
  opencv: 'OpenCV',
  pytorch: 'PyTorch',
  tensorflow: 'TensorFlow',
  fastapi: 'FastAPI',
  nextjs: 'Next.js',
  nodejs: 'Node.js',
  tailwindcss: 'Tailwind CSS',
  langgraph: 'LangGraph',
  chromadb: 'ChromaDB',
  postgresql: 'PostgreSQL',
  mysql: 'MySQL',
  sqlite: 'SQLite',
  mediapipe: 'MediaPipe',
  mnist: 'MNIST',
  'mnist-dataset': 'MNIST',
  'scikit-learn': 'Scikit-Learn',
};

const RELEVANT_TECH_HINTS = new Set([
  'python',
  'pytorch',
  'tensorflow',
  'fastapi',
  'flask',
  'react',
  'typescript',
  'javascript',
  'opencv',
  'mediapipe',
  'langgraph',
  'chromadb',
  'postgresql',
  'mysql',
  'sqlite',
  'docker',
  'java',
  'c++',
  'scikit-learn',
  'jupyter notebook',
  'jupyter',
  'machine learning',
  'deep learning',
  'computer vision',
]);

/**
 * Safely validates external HTTP(S) URLs so missing or unsafe links are omitted.
 */
export function normalizeHttpUrl(value) {
  if (!value || typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Converts a GitHub repository slug into a clean, readable title.
 */
export function formatRepoTitle(repoName) {
  if (!repoName || typeof repoName !== 'string') return 'Untitled Project';
  return repoName
    .replace(/[-_]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((word) => {
      const lower = word.toLowerCase();
      if (ACRONYM_MAP[lower]) return ACRONYM_MAP[lower];
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

/**
 * Formats a GitHub topic slug into a readable technology badge label.
 */
export function formatTopicLabel(topic) {
  if (!topic || typeof topic !== 'string') return '';
  const lower = topic.trim().toLowerCase();
  if (ACRONYM_MAP[lower]) return ACRONYM_MAP[lower];
  return lower
    .split('-')
    .map((part) => ACRONYM_MAP[part] || part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

/**
 * Extracts a concise plain-text overview sentence from repository README markdown.
 */
export function extractSummaryFromReadme(markdown) {
  if (!markdown || typeof markdown !== 'string') return '';
  const lines = markdown.split(/\r?\n/);
  let inCode = false;

  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('```')) {
      inCode = !inCode;
      continue;
    }
    if (
      inCode ||
      !line ||
      line.startsWith('#') ||
      line.startsWith('!') ||
      line.startsWith('<') ||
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
    if (clean.length >= 28) {
      return clean.length > 220 ? `${clean.slice(0, 217).trim()}...` : clean;
    }
  }
  return '';
}

/**
 * Builds deduplicated tech tags while stripping internal classification topics.
 */
export function buildProjectTags(repo, override, controlTopicsSet) {
  if (Array.isArray(override?.tags) && override.tags.length > 0) {
    return override.tags.slice(0, 6);
  }

  const candidates = [];
  if (repo.language) {
    candidates.push(repo.language === 'Jupyter Notebook' ? 'Jupyter' : repo.language);
  }

  if (Array.isArray(repo.topics)) {
    for (const topic of repo.topics) {
      const normalizedTopic = String(topic).trim().toLowerCase();
      if (!normalizedTopic || controlTopicsSet.has(normalizedTopic)) continue;
      const formatted = formatTopicLabel(normalizedTopic);
      if (formatted) candidates.push(formatted);
    }
  }

  const seen = new Set();
  const uniqueTags = [];
  for (const tag of candidates) {
    const key = tag.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      uniqueTags.push(tag);
    }
    if (uniqueTags.length >= 6) break;
  }

  return uniqueTags.length > 0 ? uniqueTags : ['Software'];
}

/**
 * Selects the best verified description: curated override -> GitHub description -> README summary -> honest fallback.
 */
export function buildProjectDescription(repo, override) {
  if (override?.description) return override.description;
  if (repo.description && repo.description.trim()) return repo.description.trim();
  if (repo.readmeSummary && repo.readmeSummary.trim()) return repo.readmeSummary.trim();
  if (repo.language) {
    return `Public ${repo.language} project maintained on GitHub.`;
  }
  return 'Public software repository maintained on GitHub.';
}

function getOverrideForRepo(repoName, overrides) {
  if (!overrides || !repoName) return null;
  if (overrides[repoName]) return overrides[repoName];
  const lowerTarget = repoName.toLowerCase();
  const matchingKey = Object.keys(overrides).find((k) => k.toLowerCase() === lowerTarget);
  return matchingKey ? overrides[matchingKey] : null;
}

function hasAnyTopic(repoTopics, topicList) {
  if (!Array.isArray(repoTopics) || !Array.isArray(topicList)) return false;
  const set = new Set(topicList.map((t) => t.toLowerCase()));
  return repoTopics.some((t) => set.has(String(t).toLowerCase()));
}

function toTimestamp(isoDate) {
  const parsed = Date.parse(isoDate || '');
  return Number.isNaN(parsed) ? 0 : parsed;
}

/**
 * Formats an ISO timestamp into a concise month/year label (e.g. "Dec 2026").
 */
export function formatUpdatedDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

/**
 * Scores relevance, documentation quality, completeness, and tech diversity.
 * Returns -1 when a repository is empty, experimental without substance, or undocumented.
 */
export function evaluateProjectQuality(repo, override, config, tags) {
  const repoSize = typeof repo.size === 'number' ? repo.size : 10;
  const hasRealDescription = Boolean(
    override?.description ||
      (repo.description && repo.description.trim().length > 0) ||
      (repo.readmeSummary && repo.readmeSummary.trim().length > 0)
  );
  const hasReadme = Boolean(repo.hasReadme || override);
  const minSize = typeof config?.minRepoSizeKb === 'number' ? config.minRepoSizeKb : 5;

  // Gate out empty, trivial, or completely undocumented repositories unless explicitly curated
  if (!override) {
    if (repoSize === 0 || repoSize < minSize) return -1;
    if (!hasRealDescription && !hasReadme) return -1;
  }

  let score = 0;
  if (hasRealDescription) score += 25;
  if (hasReadme) score += 20;
  if (repoSize >= 50) score += 15;
  else if (repoSize >= 10) score += 8;

  if (normalizeHttpUrl(override?.demoUrl || repo.homepage)) score += 15;

  const techHits = (tags || []).filter((t) => RELEVANT_TECH_HINTS.has(t.toLowerCase())).length;
  score += Math.min(techHits * 5, 25);

  if (typeof override?.order === 'number') {
    score += Math.max(0, 80 - override.order * 10);
  }

  return score;
}

/**
 * Normalizes, filters, scores, categorizes, and sorts public GitHub repositories into:
 * `featured`, `currentlyBuilding`, and `other`.
 */
export function categorizeAndSortProjects(
  rawRepos,
  config = GITHUB_CONFIG,
  overrides = projectOverrides
) {
  const safeRepos = Array.isArray(rawRepos) ? rawRepos : [];
  const excludedSet = new Set((config.excludedRepos || []).map((n) => n.toLowerCase()));
  const controlTopicsSet = new Set(
    [
      ...(config.topics?.currentlyBuilding || []),
      ...(config.topics?.featured || []),
      ...(config.topics?.experimental || []),
      ...(config.topics?.hidden || []),
    ].map((t) => t.toLowerCase())
  );

  const currentlyBuilding = [];
  const featured = [];
  const other = [];
  const seenNames = new Set();

  for (const repo of safeRepos) {
    if (!repo || !repo.name) continue;
    const dedupeKey = repo.name.toLowerCase();
    if (seenNames.has(dedupeKey)) continue;
    seenNames.add(dedupeKey);

    const override = getOverrideForRepo(repo.name, overrides);
    const repoTopics = Array.isArray(repo.topics) ? repo.topics : [];

    // Exclude profile repo, portfolio repo, hidden repos, and forks
    if (excludedSet.has(dedupeKey)) continue;
    if (override?.hidden || hasAnyTopic(repoTopics, config.topics?.hidden)) continue;
    if (repo.fork && config.excludeForks && !override?.includeFork) continue;

    // Exclude experimental repos unless explicitly showcased
    const isExperimental =
      hasAnyTopic(repoTopics, config.topics?.experimental) || override?.status === 'Experimental';
    if (isExperimental && !override?.section && !hasAnyTopic(repoTopics, config.topics?.featured)) {
      continue;
    }

    const tags = buildProjectTags(repo, override, controlTopicsSet);
    const qualityScore = evaluateProjectQuality(repo, override, config, tags);
    if (qualityScore < 0) continue;

    // GitHub topics take precedence for seamless zero-code classification
    let section = 'other';
    if (hasAnyTopic(repoTopics, config.topics?.currentlyBuilding)) {
      section = 'currently-building';
    } else if (hasAnyTopic(repoTopics, config.topics?.featured)) {
      section = 'featured';
    } else if (override?.section) {
      section = override.section;
    }

    let status = override?.status || 'Completed';
    if (section === 'currently-building' || hasAnyTopic(repoTopics, config.topics?.currentlyBuilding)) {
      status = 'In Progress';
    } else if (isExperimental) {
      status = 'Experimental';
    }

    const demoUrl = normalizeHttpUrl(override?.demoUrl || repo.homepage);
    const githubUrl = normalizeHttpUrl(repo.html_url) || `${config.profileUrl}/${repo.name}`;

    const project = {
      id: repo.name,
      repoName: repo.name,
      section,
      title: override?.title || formatRepoTitle(repo.name),
      resumeTitle: override?.resumeTitle || override?.title || formatRepoTitle(repo.name),
      category:
        override?.category ||
        (repo.language ? `${repo.language} · GitHub Repository` : 'Software Project'),
      status,
      highlightLabel: override?.highlightLabel || 'Currently Building',
      stageNote: override?.stageNote || '',
      description: buildProjectDescription(repo, override),
      hasRealDescription: Boolean(
        override?.description ||
          (repo.description && repo.description.trim()) ||
          (repo.readmeSummary && repo.readmeSummary.trim())
      ),
      highlight: override?.highlight || '',
      highlights: Array.isArray(override?.highlights) ? override.highlights : [],
      resumeBullets: Array.isArray(override?.resumeBullets) ? override.resumeBullets : [],
      tags,
      resumeTech: Array.isArray(override?.resumeTech) ? override.resumeTech : tags,
      githubUrl,
      demoUrl,
      stars: Number(repo.stargazers_count || 0),
      repoSize: typeof repo.size === 'number' ? repo.size : 10,
      qualityScore,
      pushedAt: repo.pushed_at || repo.updated_at || '',
      updatedLabel: formatUpdatedDate(repo.pushed_at || repo.updated_at),
      order: typeof override?.order === 'number' ? override.order : Number.MAX_SAFE_INTEGER,
      resumeRank:
        typeof override?.resumeRank === 'number' ? override.resumeRank : Number.MAX_SAFE_INTEGER,
      excludeFromResume: Boolean(override?.excludeFromResume),
      isCurated: Boolean(override),
    };

    if (section === 'currently-building') {
      currentlyBuilding.push(project);
    } else if (section === 'featured') {
      featured.push(project);
    } else {
      other.push(project);
    }
  }

  currentlyBuilding.sort((a, b) => toTimestamp(b.pushedAt) - toTimestamp(a.pushedAt));
  featured.sort(
    (a, b) =>
      a.order - b.order ||
      b.qualityScore - a.qualityScore ||
      toTimestamp(b.pushedAt) - toTimestamp(a.pushedAt)
  );
  other.sort(
    (a, b) =>
      b.qualityScore - a.qualityScore || toTimestamp(b.pushedAt) - toTimestamp(a.pushedAt)
  );

  return {
    currentlyBuilding,
    featured,
    other,
    totalCount: currentlyBuilding.length + featured.length + other.length,
  };
}

/**
 * Returns immediate snapshot-backed categorized projects for instant initial render.
 */
export function getFallbackProjects() {
  return {
    ...categorizeAndSortProjects(fallbackRepositories),
    syncStatus: 'fallback',
    syncedAt: snapshotSyncedAt,
  };
}

function getDefaultStorage() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage || window.sessionStorage || null;
  } catch {
    return null;
  }
}

function readCachedRecord(storage, cacheKey) {
  if (!storage) return null;
  try {
    const raw = storage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.repos) || typeof parsed.cachedAt !== 'number') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedRecord(storage, cacheKey, repos) {
  if (!storage) return;
  try {
    storage.setItem(
      cacheKey,
      JSON.stringify({
        cachedAt: Date.now(),
        repos,
      })
    );
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

async function enrichUncuratedReposWithReadmes(repos, fetchImpl) {
  if (typeof fetchImpl !== 'function') return repos;
  const excludedSet = new Set(GITHUB_CONFIG.excludedRepos.map((n) => n.toLowerCase()));

  let fetchBudget = 6;
  return Promise.all(
    repos.map(async (repo) => {
      if (!repo || !repo.name || repo.fork || excludedSet.has(repo.name.toLowerCase())) {
        return repo;
      }
      if (repo.readmeSummary !== undefined) return repo;

      const override = getOverrideForRepo(repo.name, projectOverrides);
      if (override && repo.description) return repo;
      if (fetchBudget <= 0) return repo;
      fetchBudget -= 1;

      const branch = repo.default_branch || 'main';
      const readmeUrl = `https://raw.githubusercontent.com/${encodeURIComponent(
        GITHUB_CONFIG.username
      )}/${encodeURIComponent(repo.name)}/${encodeURIComponent(branch)}/README.md`;

      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 2500) : null;

      try {
        const res = await fetchImpl(readmeUrl, controller ? { signal: controller.signal } : undefined);
        if (!res.ok) return { ...repo, hasReadme: false };
        const text = await res.text();
        return {
          ...repo,
          hasReadme: text.trim().length > 40,
          readmeSummary: extractSummaryFromReadme(text),
        };
      } catch {
        return repo;
      } finally {
        if (timer) clearTimeout(timer);
      }
    })
  );
}

/**
 * Securely fetches public repositories from the unauthenticated GitHub REST API,
 * enriches undocumented repositories via README.md, caches results in storage,
 * and falls back gracefully on rate-limit or network errors.
 */
export async function fetchGitHubProjects({
  forceRefresh = false,
  fetchImpl = globalThis.fetch,
  storage = getDefaultStorage(),
} = {}) {
  const cached = readCachedRecord(storage, GITHUB_CONFIG.cacheKey);
  const isCacheFresh = cached && Date.now() - cached.cachedAt <= GITHUB_CONFIG.cacheTtlMs;

  if (!forceRefresh && isCacheFresh) {
    return {
      ...categorizeAndSortProjects(cached.repos),
      syncStatus: 'cached',
      syncedAt: new Date(cached.cachedAt).toISOString(),
    };
  }

  if (typeof fetchImpl !== 'function') {
    return getFallbackProjects();
  }

  const endpoint = `https://api.github.com/users/${encodeURIComponent(
    GITHUB_CONFIG.username
  )}/repos?sort=pushed&direction=desc&per_page=100`;

  try {
    const response = await fetchImpl(endpoint, {
      headers: {
        Accept: 'application/vnd.github+json',
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`);
    }

    const repos = await response.json();
    if (!Array.isArray(repos)) {
      throw new Error('Unexpected GitHub API payload');
    }

    const enrichedRepos = await enrichUncuratedReposWithReadmes(repos, fetchImpl);
    writeCachedRecord(storage, GITHUB_CONFIG.cacheKey, enrichedRepos);

    return {
      ...categorizeAndSortProjects(enrichedRepos),
      syncStatus: 'live',
      syncedAt: new Date().toISOString(),
    };
  } catch (error) {
    // Prefer latest cached live data before static fallback snapshot
    if (cached) {
      return {
        ...categorizeAndSortProjects(cached.repos),
        syncStatus: 'stale-cache',
        syncedAt: new Date(cached.cachedAt).toISOString(),
        errorMessage: error instanceof Error ? error.message : 'Unable to refresh from GitHub',
      };
    }

    return {
      ...getFallbackProjects(),
      errorMessage: error instanceof Error ? error.message : 'Unable to sync with GitHub',
    };
  }
}
