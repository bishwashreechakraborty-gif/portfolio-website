import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDynamicResumeData,
  extractReadmeBullets,
  mergeResumeSkills,
  selectProjectsForResume,
} from '../src/services/resumeService.js';
import { createResumePdfDocument } from '../src/services/resumePdfGenerator.js';

test('selectProjectsForResume picks 3-5 strongest completed projects and excludes In Progress/Experimental/forks', () => {
  const projectData = {
    currentlyBuilding: [
      { repoName: 'PhishGuard-AI', status: 'In Progress', hasRealDescription: true, repoSize: 120 },
    ],
    featured: [
      {
        repoName: 'PathPilot-AI',
        title: 'PathPilot AI',
        status: 'Completed',
        section: 'featured',
        hasRealDescription: true,
        demoUrl: 'https://pathpilot-ai-app.onrender.com/',
        resumeBullets: ['Built RAG with ChromaDB.'],
        resumeTech: ['Python', 'FastAPI', 'React'],
        repoSize: 2777,
        resumeRank: 1,
        pushedAt: '2026-12-16T10:51:59Z',
      },
      {
        repoName: 'MRI-Brain-Tumor-Detection',
        title: 'MRI Brain Tumor Detection & XAI',
        status: 'Completed',
        section: 'featured',
        hasRealDescription: true,
        resumeBullets: ['Trained PyTorch ensemble.'],
        resumeTech: ['Python', 'PyTorch', 'Flask'],
        repoSize: 8528,
        resumeRank: 2,
        pushedAt: '2026-08-02T07:43:55Z',
      },
      {
        repoName: 'Food-Detection',
        title: 'FoodScan',
        status: 'Completed',
        section: 'featured',
        hasRealDescription: true,
        resumeBullets: ['Built FastAPI nutrition analyzer.'],
        resumeTech: ['Python', 'FastAPI'],
        repoSize: 35,
        resumeRank: 3,
        pushedAt: '2026-08-02T08:05:02Z',
      },
    ],
    other: [
      {
        repoName: 'AI-Invisible-Cloak',
        title: 'AI Invisible Cloak',
        status: 'Completed',
        section: 'other',
        hasRealDescription: true,
        resumeBullets: ['Built OpenCV + MediaPipe segmentation.'],
        resumeTech: ['Python', 'OpenCV', 'MediaPipe'],
        repoSize: 3536,
        resumeRank: 4,
        pushedAt: '2026-08-17T14:45:02Z',
      },
      {
        repoName: 'empty-experimental',
        title: 'Empty Experimental',
        status: 'Experimental',
        section: 'other',
        hasRealDescription: false,
        repoSize: 0,
      },
      {
        repoName: 'portfolio-website',
        title: 'Developer Portfolio Platform',
        status: 'Completed',
        section: 'other',
        excludeFromResume: true,
        hasRealDescription: true,
        repoSize: 480,
      },
    ],
  };

  const selected = selectProjectsForResume(projectData, 4);
  assert.equal(selected.length, 4);
  const names = selected.map((p) => p.repoName);
  assert.deepEqual(names, [
    'PathPilot-AI',
    'MRI-Brain-Tumor-Detection',
    'Food-Detection',
    'AI-Invisible-Cloak',
  ]);
  assert.ok(!names.includes('PhishGuard-AI'));
  assert.ok(!names.includes('empty-experimental'));
  assert.ok(!names.includes('portfolio-website'));
});

test('extractReadmeBullets extracts real feature bullets cleanly without code or badges', () => {
  const readme = `
# Awesome AI App
![badge](https://img.shields.io/badge/test-123)

## Key Features
- **Semantic Search**: Indexed 5,000 lecture PDFs using [ChromaDB](https://trychroma.com) embeddings.
- **FastAPI Backend**: Exposed async REST endpoints with JWT authentication and Pytest suite.
- git clone https://github.com/user/repo
`;
  const bullets = extractReadmeBullets(readme);
  assert.equal(bullets.length, 2);
  assert.ok(bullets[0].includes('Semantic Search: Indexed 5,000 lecture PDFs using ChromaDB embeddings.'));
  assert.ok(bullets[1].includes('FastAPI Backend: Exposed async REST endpoints'));
});

test('buildDynamicResumeData falls back cleanly on GitHub API failure and generates a valid 1-page ATS PDF with links', async () => {
  const memoryStore = new Map();
  const mockStorage = {
    getItem: (k) => memoryStore.get(k) ?? null,
    setItem: (k, v) => memoryStore.set(k, v),
  };

  const resumeData = await buildDynamicResumeData({
    forceRefresh: true,
    storage: mockStorage,
    fetchImpl: async () => ({ ok: false, status: 403 }),
  });

  assert.equal(resumeData.syncStatus, 'fallback');
  assert.equal(resumeData.projects.length, 4);
  assert.equal(resumeData.education.length, 3);
  assert.equal(resumeData.experience.length, 2);
  assert.equal(resumeData.certifications.length, 5);

  const doc = createResumePdfDocument(resumeData);
  const pageCount = doc.getNumberOfPages();
  assert.ok(pageCount >= 1 && pageCount <= 2, `Resume should fit cleanly within 1-2 pages (got ${pageCount})`);

  const allPagesStream = doc.internal.pages
    .slice(1)
    .flatMap((page) => (Array.isArray(page) ? page : []))
    .join('\n');
  assert.ok(allPagesStream.includes('BISHWASHREE CHAKRABORTY'));
  assert.ok(allPagesStream.includes('PathPilot AI'));
  assert.ok(allPagesStream.includes('MRI Brain Tumor Detection'));

  const rawPdf = doc.output('arraybuffer');
  assert.ok(rawPdf.byteLength > 2000);
  const pdfAscii = Buffer.from(rawPdf).toString('latin1');
  assert.ok(pdfAscii.includes('https://portfolio-website-tau-ten-95.vercel.app/'));
  assert.ok(pdfAscii.includes('https://github.com/bishwashreechakraborty-gif/PathPilot-AI'));
  assert.ok(pdfAscii.includes('https://pathpilot-ai-app.onrender.com/'));
});

test('mergeResumeSkills adds newly discovered GitHub technologies without duplicates', () => {
  const merged = mergeResumeSkills(
    [{ label: 'Developer & Testing Tools', items: ['Git', 'Docker'] }],
    ['Python', 'Git'],
    [{ resumeTech: ['Python', 'Rust', 'Kubernetes'] }]
  );
  const items = merged[0].items;
  assert.ok(items.includes('Rust'));
  assert.ok(items.includes('Kubernetes'));
  assert.equal(items.filter((i) => i.toLowerCase() === 'git').length, 1);
});
