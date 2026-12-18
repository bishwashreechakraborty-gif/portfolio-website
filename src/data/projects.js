/**
 * GitHub Synchronization Configuration & Curated Project Metadata
 *
 * HOW AUTOMATIC SYNC WORKS:
 * 1. Public repositories are fetched automatically from GitHub for `GITHUB_CONFIG.username`.
 * 2. Newly created public repositories appear automatically—no portfolio code edits required.
 * 3. Repositories are categorized into:
 *    - "Currently Building": GitHub topic in `GITHUB_CONFIG.topics.currentlyBuilding` (or override section)
 *    - "Featured Projects": GitHub topic in `GITHUB_CONFIG.topics.featured` (or override section)
 *    - "Other Projects": All other public non-fork repositories, sorted newest-first
 * 4. Add topic `portfolio-hidden` on GitHub (or `hidden: true` below) to omit a repository.
 */

export const GITHUB_CONFIG = {
  username: 'bishwashreechakraborty-gif',
  profileUrl: 'https://github.com/bishwashreechakraborty-gif',
  topics: {
    currentlyBuilding: ['currently-building', 'in-progress', 'wip', 'active-build'],
    featured: ['featured', 'portfolio-featured', 'showcase'],
    experimental: ['experimental', 'experiment', 'research-prototype'],
    hidden: ['portfolio-hidden', 'hidden', 'archive'],
  },
  excludeForks: true,
  excludedRepos: ['bishwashreechakraborty-gif'],
  cacheKey: 'portfolio_github_repos_v1',
  cacheTtlMs: 5 * 60 * 1000,
};

/**
 * Optional metadata enhancements and classification overrides keyed by exact GitHub repo name.
 * Any repo NOT listed here is still synced automatically from GitHub metadata.
 */
export const projectOverrides = {
  'PhishGuard-AI': {
    section: 'currently-building',
    status: 'In Progress',
    highlightLabel: 'Currently Building',
    stageNote: 'Day 5 Milestone · Active Development',
    title: 'PhishGuard AI',
    category: 'Cybersecurity AI · Offline ML Platform',
    description:
      'An AI-powered, explainable phishing website detection and threat intelligence platform built around independently trained local ML models—designed to analyze URLs without relying on external prediction APIs.',
    highlights: [
      'Implemented FEATURE_SCHEMA_V1 (15 deterministic offline lexical URL features)',
      'Built offline URLValidationService for IDN/Punycode, IPv4/IPv6, and structural checks',
      'Flask + SQLAlchemy scan history backend with Obsidian Gold UI and Pytest suite (ML model training upcoming)',
    ],
    tags: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Bootstrap 5', 'Pytest'],
    order: 1,
  },
  'PathPilot-AI': {
    section: 'featured',
    status: 'Completed',
    title: 'PathPilot AI',
    resumeTitle: 'PathPilot AI — Multi-Agent AI Career & Learning Platform',
    category: 'Multi-Agent AI · Full-Stack SaaS',
    description:
      'Personalized learning and career readiness platform combining grounded RAG with ChromaDB, LangGraph multi-agent orchestration, a NetworkX skill knowledge graph, and deterministic skill-gap scoring.',
    highlight: 'Deployed on Render · 23 backend Pytest & 10 Vitest checks passing',
    resumeBullets: [
      'Engineered a full-stack SaaS platform combining per-student isolated ChromaDB PDF RAG (with page citations), LangGraph orchestration, and a NetworkX skill graph.',
      'Implemented JWT auth (bcrypt + HS256), deterministic skill-gap scoring across 7 engineering roles, and verified quality with 23 Pytest and 10 Vitest checks.',
    ],
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'LangGraph', 'ChromaDB'],
    resumeTech: ['Python', 'FastAPI', 'React', 'TypeScript', 'LangGraph', 'ChromaDB', 'PostgreSQL'],
    demoUrl: 'https://pathpilot-ai-app.onrender.com/',
    order: 1,
    resumeRank: 1,
  },
  'MRI-Brain-Tumor-Detection': {
    section: 'featured',
    status: 'Completed',
    title: 'MRI Brain Tumor Detection & XAI',
    resumeTitle: 'MRI Brain Tumor Detection & Explainable AI (XAI)',
    category: 'Medical AI · Computer Vision',
    description:
      'Deep learning pipeline for Lower-Grade Glioma classification and segmentation built during the IIT Guwahati summer internship, pairing PyTorch ensembles with Grad-CAM and uncertainty maps in a Flask clinical UI.',
    highlight: '95.70% accuracy & 98.15% ROC AUC · 88.33% Dice score on unseen patients',
    resumeBullets: [
      'Built a soft-voting classification ensemble (ResNet34, EfficientNet-B0, DenseNet121) and U-Net/U-Net++ mask-averaging segmentation pipeline with mixed precision.',
      'Achieved 95.70% accuracy, 98.15% ROC AUC, and 88.33% Dice score on 349 unseen patient slices; integrated Grad-CAM and MC Dropout maps into a Flask clinical UI.',
    ],
    tags: ['Python', 'PyTorch', 'Flask', 'Albumentations', 'Grad-CAM (XAI)', 'U-Net'],
    resumeTech: ['Python', 'PyTorch', 'Flask', 'Albumentations', 'Grad-CAM (XAI)', 'U-Net / U-Net++'],
    order: 2,
    resumeRank: 2,
  },
  'Food-Detection': {
    section: 'featured',
    status: 'Completed',
    title: 'FoodScan — AI Food & Nutrition Analyzer',
    resumeTitle: 'FoodScan — AI Food & Nutrition Analyzer',
    category: 'Applied AI · FastAPI',
    description:
      'AI-powered web application that analyzes uploaded food photos or text queries to classify items, inspect macronutrients and ingredients, flag potential allergens, and provide dietary guidance.',
    highlight: 'Pre-trained image recognition + RapidFuzz matching & Dockerized FastAPI',
    resumeBullets: [
      'Developed a containerized FastAPI web app that analyzes food photos or text queries using pre-trained image recognition and RapidFuzz fuzzy text matching.',
      'Implemented structured nutritional lookup, macronutrient reporting, common allergen detection, and rule-based dietary recommendations.',
    ],
    tags: ['Python', 'FastAPI', 'RapidFuzz', 'Docker', 'HTML5'],
    resumeTech: ['Python', 'FastAPI', 'RapidFuzz', 'Docker', 'HTML5'],
    order: 3,
    resumeRank: 3,
  },
  Digit_recognition_from_scratch: {
    section: 'featured',
    status: 'Completed',
    title: 'Digit Recognition (PyTorch MLP)',
    resumeTitle: 'Digit Recognition (PyTorch MLP)',
    category: 'Deep Learning · Neural Networks',
    description:
      'End-to-end 4-layer Multi-Layer Perceptron implemented in PyTorch on the MNIST dataset with He initialization, Dropout, StepLR scheduling, saved model checkpoints, and confusion matrix error analysis.',
    highlight: '~98.5% MNIST test accuracy (~98.8% best) across 13 documented steps',
    resumeBullets: [
      'Trained a 4-layer PyTorch MLP on 60,000 MNIST images with He initialization, Dropout (0.2), gradient clipping, and StepLR scheduling (~98.5% test accuracy).',
      'Built reproducible evaluation notebooks generating training curves, confusion matrix diagnostics, and saved model checkpoints.',
    ],
    tags: ['Python', 'PyTorch', 'MNIST', 'Scikit-Learn', 'Jupyter'],
    resumeTech: ['Python', 'PyTorch', 'MNIST', 'Scikit-Learn', 'Jupyter'],
    order: 4,
    resumeRank: 5,
  },
  'AI-Invisible-Cloak': {
    title: 'AI Invisible Cloak',
    resumeTitle: 'AI Invisible Cloak — Real-Time Computer Vision Application',
    category: 'Real-Time Computer Vision',
    status: 'Completed',
    highlight: '7-stage OpenCV + MediaPipe segmentation pipeline with CustomTkinter GUI',
    resumeBullets: [
      'Built a real-time webcam masking system combining HSV color calibration, MediaPipe person segmentation, edge feathering, and anti-flicker smoothing.',
      'Packaged with a CustomTkinter GUI supporting video/screenshot capture, AI debug view, and a 7-stage automated test suite.',
    ],
    tags: ['Python', 'OpenCV', 'MediaPipe', 'CustomTkinter', 'NumPy'],
    resumeTech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'CustomTkinter'],
    resumeRank: 4,
  },
  'StudentAdmissionPortal-JAVA': {
    title: 'Student Admission Portal',
    category: 'Desktop Application · Java',
    status: 'Completed',
  },
  'flask-demo-pipeline': {
    title: 'Flask CI/CD Pipeline Demo',
    category: 'DevOps · CI/CD Automation',
    status: 'Completed',
  },
  'devops-lab': {
    title: 'DevOps Lab',
    category: 'DevOps · Automation',
    status: 'Experimental',
  },
  'portfolio-website': {
    title: 'Developer Portfolio Platform',
    category: 'Frontend · UI Engineering',
    status: 'Completed',
    excludeFromResume: true,
    description:
      'Personal developer portfolio built with React, Vite, Tailwind CSS v4, and Framer Motion with automated GitHub repository synchronization.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'JavaScript'],
  },
};

/**
 * Fallback repository snapshot used before the live GitHub API response arrives
 * or if the browser is offline / temporarily rate-limited.
 */
export const fallbackRepositories = [
  {
    name: 'PhishGuard-AI',
    description: 'AI-Powered Phishing Website Detection and Threat Intelligence System.',
    html_url: 'https://github.com/bishwashreechakraborty-gif/PhishGuard-AI',
    homepage: '',
    language: 'Python',
    topics: [],
    pushed_at: '2026-12-18T08:05:55Z',
    fork: false,
    stargazers_count: 0,
  },
  {
    name: 'PathPilot-AI',
    description:
      'AI-powered personalized career guidance and learning platform using RAG, multi-agent orchestration and machine learning.',
    html_url: 'https://github.com/bishwashreechakraborty-gif/PathPilot-AI',
    homepage: 'https://pathpilot-ai-app.onrender.com/',
    language: 'Python',
    topics: [],
    pushed_at: '2026-12-16T10:51:59Z',
    fork: false,
    stargazers_count: 0,
  },
  {
    name: 'flask-demo-pipeline',
    description:
      'A simple Python project used to demonstrate Jenkins CI/CD automation, GitHub integration, code quality checking, and automated testing using pytest.',
    html_url: 'https://github.com/bishwashreechakraborty-gif/flask-demo-pipeline',
    homepage: '',
    language: 'Python',
    topics: [],
    pushed_at: '2026-11-14T18:51:56Z',
    fork: false,
    stargazers_count: 0,
  },
  {
    name: 'portfolio-website',
    description:
      'A responsive personal portfolio website showcasing my skills, projects, and contact details.',
    html_url: 'https://github.com/bishwashreechakraborty-gif/portfolio-website',
    homepage: 'https://portfolio-website-tau-ten-95.vercel.app',
    language: 'JavaScript',
    topics: ['react', 'vite', 'tailwindcss', 'portfolio-website'],
    pushed_at: '2026-08-29T18:37:01Z',
    fork: false,
    stargazers_count: 0,
  },
  {
    name: 'AI-Invisible-Cloak',
    description:
      'Real-time invisible cloak effect using Python, OpenCV, HSV color detection, and AI-based person segmentation.',
    html_url: 'https://github.com/bishwashreechakraborty-gif/AI-Invisible-Cloak',
    homepage: '',
    language: 'Python',
    topics: ['ai', 'computer-vision', 'mediapipe', 'opencv', 'python'],
    pushed_at: '2026-08-17T14:45:02Z',
    fork: false,
    stargazers_count: 0,
  },
  {
    name: 'Food-Detection',
    description:
      'FoodScan: An AI-powered food recognition and nutrition analysis system using computer vision and deep learning.',
    html_url: 'https://github.com/bishwashreechakraborty-gif/Food-Detection',
    homepage: '',
    language: 'Python',
    topics: [],
    pushed_at: '2026-08-02T08:05:02Z',
    fork: false,
    stargazers_count: 0,
  },
  {
    name: 'MRI-Brain-Tumor-Detection',
    description: 'AI powered Brain Tumor Detection and Segmentation using Deep Learning.',
    html_url: 'https://github.com/bishwashreechakraborty-gif/MRI-Brain-Tumor-Detection',
    homepage: '',
    language: 'Jupyter Notebook',
    topics: [],
    pushed_at: '2026-08-02T07:43:55Z',
    fork: false,
    stargazers_count: 0,
  },
  {
    name: 'StudentAdmissionPortal-JAVA',
    description: 'Java Swing GUI application for student admission management',
    html_url: 'https://github.com/bishwashreechakraborty-gif/StudentAdmissionPortal-JAVA',
    homepage: '',
    language: 'Java',
    topics: ['java', 'swing', 'mvc', 'crud'],
    pushed_at: '2026-05-27T07:29:31Z',
    fork: false,
    stargazers_count: 0,
  },
  {
    name: 'Digit_recognition_from_scratch',
    description: 'Digit recognition using a neural network built with PyTorch on the MNIST dataset',
    html_url: 'https://github.com/bishwashreechakraborty-gif/Digit_recognition_from_scratch',
    homepage: '',
    language: 'Jupyter Notebook',
    topics: ['pytorch', 'mnist-dataset', 'neural-network', 'python'],
    pushed_at: '2026-05-01T10:02:20Z',
    fork: false,
    stargazers_count: 0,
  },
];
