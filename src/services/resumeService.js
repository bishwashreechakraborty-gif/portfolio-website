import { GITHUB_CONFIG } from '../data/projects.js';
import {
  certificationItems,
  educationItems,
  experienceItems,
  resumeProfile,
  resumeSkillGroups,
  techStackItems,
} from '../data/resumeData.js';
import { fetchGitHubProjects, normalizeHttpUrl } from './githubProjects.js';

const HIGH_VALUE_TECH = new Set([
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
  'docker',
  'postgresql',
  'mysql',
  'java',
  'scikit-learn',
]);

const README_CACHE_PREFIX = 'portfolio_readme_cache_v1_';

/**
 * Evaluates whether a repository is complete, relevant, and well-documented enough
 * for a software/AI-ML internship resume, returning -1 if excluded.
 */
export function scoreProjectForResume(project) {
  if (!project) return -1;
  if (project.excludeFromResume) return -1;
  if (project.status === 'In Progress' || project.status === 'Experimental') return -1;
  if (project.repoSize === 0) return -1;

  const hasInfo =
    project.hasRealDescription ||
    (Array.isArray(project.resumeBullets) && project.resumeBullets.length > 0) ||
    Boolean(project.highlight);
  if (!hasInfo) return -1;

  let score = 0;

  if (typeof project.resumeRank === 'number' && project.resumeRank < Number.MAX_SAFE_INTEGER) {
    score += Math.max(0, 300 - project.resumeRank * 50);
  }
  if (project.section === 'featured') score += 45;
  if (project.demoUrl) score += 20;
  if (Array.isArray(project.resumeBullets) && project.resumeBullets.length > 0) score += 15;
  if (project.highlight) score += 8;
  if (project.repoSize > 20) score += 5;

  const techList = Array.isArray(project.resumeTech) ? project.resumeTech : project.tags || [];
  let techBonus = 0;
  for (const tech of techList) {
    if (HIGH_VALUE_TECH.has(String(tech).toLowerCase())) {
      techBonus += 3;
    }
  }
  score += Math.min(techBonus, 18);

  return score;
}

/**
 * Selects the strongest 3-5 completed projects from synced GitHub + portfolio data.
 */
export function selectProjectsForResume(projectData, maxProjects = 4) {
  const candidates = [
    ...(Array.isArray(projectData?.featured) ? projectData.featured : []),
    ...(Array.isArray(projectData?.other) ? projectData.other : []),
  ];

  const scored = [];
  const seen = new Set();

  for (const project of candidates) {
    const key = String(project.repoName || project.title || '').toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);

    const score = scoreProjectForResume(project);
    if (score < 0) continue;

    scored.push({
      project,
      score,
      pushedTs: Date.parse(project.pushedAt || '') || 0,
    });
  }

  scored.sort((a, b) => b.score - a.score || b.pushedTs - a.pushedTs);

  return scored.slice(0, maxProjects).map(({ project }) => project);
}

/**
 * Extracts up to 2 concise plain-text feature bullets from a repository README.
 * Avoids badges, markdown links/images, and code blocks; never invents content.
 */
export function extractReadmeBullets(markdown) {
  if (!markdown || typeof markdown !== 'string') return [];

  const lines = markdown.split(/\r?\n/);
  const featureBullets = [];
  const fallbackBullets = [];
  let inCodeBlock = false;
  let inFeaturesSection = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    if (/^#{1,4}\s+/.test(line)) {
      const heading = line.replace(/^#{1,4}\s+/, '').toLowerCase();
      inFeaturesSection =
        heading.includes('feature') ||
        heading.includes('highlight') ||
        heading.includes('capability') ||
        heading.includes('architecture');
      continue;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    if (!bulletMatch) continue;

    const cleaned = bulletMatch[1]
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[*_`~]/g, '')
      .replace(/^[^\w(]+/, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (cleaned.length < 24 || cleaned.length > 180) continue;
    if (/^(git clone|pip install|npm install|cd )/i.test(cleaned)) continue;

    if (inFeaturesSection && featureBullets.length < 2) {
      featureBullets.push(cleaned);
    } else if (fallbackBullets.length < 2) {
      fallbackBullets.push(cleaned);
    }
  }

  return featureBullets.length > 0 ? featureBullets : fallbackBullets;
}

async function fetchReadmeSafe(repoName, { fetchImpl, storage }) {
  const cacheKey = `${README_CACHE_PREFIX}${repoName}`;
  if (storage) {
    try {
      const cached = storage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && Date.now() - parsed.cachedAt <= GITHUB_CONFIG.cacheTtlMs) {
          return parsed.bullets || [];
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  if (typeof fetchImpl !== 'function') return [];

  const url = `https://raw.githubusercontent.com/${encodeURIComponent(
    GITHUB_CONFIG.username
  )}/${encodeURIComponent(repoName)}/HEAD/README.md`;

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeout = controller ? setTimeout(() => controller.abort(), 2500) : null;

  try {
    const response = await fetchImpl(url, controller ? { signal: controller.signal } : undefined);
    if (!response.ok) return [];
    const text = await response.text();
    const bullets = extractReadmeBullets(text);
    if (storage) {
      try {
        storage.setItem(cacheKey, JSON.stringify({ cachedAt: Date.now(), bullets }));
      } catch {
        // Ignore storage quota errors
      }
    }
    return bullets;
  } catch {
    return [];
  } finally {
    if (timeout) clearTimeout(timeout);
  }
}

/**
 * Enriches newly discovered GitHub repositories that do not have curated `resumeBullets`
 * using verified bullet points from their repository README.md.
 */
async function enrichProjectsForResume(projects, { fetchImpl, storage }) {
  return Promise.all(
    projects.map(async (project) => {
      if (Array.isArray(project.resumeBullets) && project.resumeBullets.length > 0) {
        return project;
      }

      const readmeBullets = await fetchReadmeSafe(project.repoName, { fetchImpl, storage });
      const bullets =
        readmeBullets.length > 0
          ? readmeBullets
          : project.description
            ? [project.description]
            : [];

      return {
        ...project,
        resumeBullets: bullets,
      };
    })
  );
}

/**
 * Merges configured resume skill groups with portfolio `techStackItems` and
 * technologies discovered in selected GitHub projects.
 */
export function mergeResumeSkills(skillGroups, techStack, selectedProjects) {
  const groups = skillGroups.map((group) => ({
    label: group.label,
    items: [...group.items],
  }));

  const seen = new Set(groups.flatMap((g) => g.items.map((item) => item.toLowerCase())));

  // Only auto-append general languages/frameworks from techStack or newly discovered
  // uncurated GitHub repositories, keeping curated project tags concise.
  const candidateTerms = [
    ...(Array.isArray(techStack) ? techStack : []),
    ...(Array.isArray(selectedProjects)
      ? selectedProjects
          .filter((p) => !p.isCurated)
          .flatMap((p) => p.resumeTech || p.tags || [])
      : []),
  ];

  const extras = [];
  for (const term of candidateTerms) {
    const clean = String(term || '').trim();
    if (!clean) continue;
    const lower = clean.toLowerCase();
    // Skip broad category labels already represented by specific frameworks
    if (['ai', 'machine learning', 'html', 'css', 'open source'].includes(lower)) continue;
    if (!seen.has(lower)) {
      seen.add(lower);
      extras.push(clean);
    }
  }

  if (extras.length > 0) {
    const targetGroup = groups.find((g) => g.label.includes('Developer')) || groups[groups.length - 1];
    targetGroup.items.push(...extras);
  }

  return groups;
}

/**
 * Assembles the complete, up-to-date resume payload from portfolio source data
 * and live public GitHub repositories (with caching and offline fallback).
 */
export async function buildDynamicResumeData({
  forceRefresh = false,
  fetchImpl = globalThis.fetch,
  storage = typeof window !== 'undefined' ? window.sessionStorage : null,
} = {}) {
  const projectData = await fetchGitHubProjects({ forceRefresh, fetchImpl, storage });
  const topProjects = selectProjectsForResume(projectData, 4);
  const enrichedProjects = await enrichProjectsForResume(topProjects, { fetchImpl, storage });

  const normalizedProjects = enrichedProjects.map((project) => ({
    title: project.resumeTitle || project.title,
    tech: (project.resumeTech || project.tags || []).join(', '),
    githubUrl: normalizeHttpUrl(project.githubUrl),
    demoUrl: normalizeHttpUrl(project.demoUrl),
    bullets:
      Array.isArray(project.resumeBullets) && project.resumeBullets.length > 0
        ? project.resumeBullets
        : project.description
          ? [project.description]
          : [],
  }));

  return {
    profile: resumeProfile,
    education: educationItems,
    experience: experienceItems,
    skills: mergeResumeSkills(resumeSkillGroups, techStackItems, enrichedProjects),
    projects: normalizedProjects,
    certifications: certificationItems,
    syncStatus: projectData.syncStatus,
    generatedAt: new Date().toISOString(),
  };
}
