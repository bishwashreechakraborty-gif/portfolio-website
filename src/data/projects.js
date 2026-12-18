import githubSnapshot from './githubSnapshot.json' with { type: 'json' };

/**
 * GitHub Synchronization Configuration & Curated Project Metadata
 *
 * HOW AUTOMATIC SYNC WORKS:
 * 1. Public repositories and README metadata are synced from GitHub for `GITHUB_CONFIG.username`.
 * 2. Newly created or updated public repositories with real implementations and documentation
 *    appear automatically under Currently Building, Featured Projects, or More Projects.
 * 3. Classification topics on GitHub:
 *    - `currently-building` / `in-progress` / `wip` -> Currently Building
 *    - `featured` / `portfolio-featured` / `showcase` -> Featured Projects
 *    - `portfolio-hidden` / `hidden` / `archive` -> Hidden from portfolio
 * 4. Automated fallback snapshot in `githubSnapshot.json` is kept fresh via GitHub Actions
 *    (`scripts/sync-github.mjs`) for offline or rate-limited visitors.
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
  excludedRepos: ['bishwashreechakraborty-gif', 'portfolio-website', 'devops-lab'],
  minRepoSizeKb: 5,
  cacheKey: 'portfolio_github_repos_v2',
  cacheTtlMs: 15 * 60 * 1000,
};

/**
 * Optional metadata enhancements and section overrides keyed by exact GitHub repo name.
 * Any repo NOT listed here is still synced automatically from GitHub metadata + README.md.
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
      'Flask + SQLAlchemy scan history backend with Pytest suite (ML model training upcoming)',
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
    title: 'MRI Brain Tumor Detection & Explainable AI',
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
  'AI-Invisible-Cloak': {
    section: 'featured',
    status: 'Completed',
    title: 'AI Invisible Cloak',
    resumeTitle: 'AI Invisible Cloak — Real-Time Computer Vision Application',
    category: 'Real-Time Computer Vision',
    description:
      'Real-time webcam invisibility pipeline combining HSV color calibration, MediaPipe AI person segmentation, edge feathering, and anti-flicker smoothing in a CustomTkinter desktop app with 7-stage tests.',
    highlight: '7-stage OpenCV + MediaPipe hybrid segmentation with CustomTkinter GUI',
    resumeBullets: [
      'Built a real-time webcam masking system combining HSV color calibration, MediaPipe person segmentation, edge feathering, and anti-flicker smoothing.',
      'Packaged with a CustomTkinter GUI supporting video/screenshot capture, AI debug view, and a 7-stage automated test suite.',
    ],
    tags: ['Python', 'OpenCV', 'MediaPipe', 'CustomTkinter', 'NumPy'],
    resumeTech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'CustomTkinter'],
    order: 3,
    resumeRank: 4,
  },
  'Food-Detection': {
    section: 'featured',
    status: 'Completed',
    title: 'FoodScan — AI Food & Nutrition Analyzer',
    resumeTitle: 'FoodScan — AI Food & Nutrition Analyzer',
    category: 'Applied AI · FastAPI',
    description:
      'Containerized FastAPI web application that analyzes uploaded food photos or text queries to classify items, inspect macronutrients and ingredients, flag common allergens, and provide dietary guidance.',
    highlight: 'Pre-trained image recognition + RapidFuzz matching & Dockerized FastAPI',
    resumeBullets: [
      'Developed a containerized FastAPI web app that analyzes food photos or text queries using pre-trained image recognition and RapidFuzz fuzzy text matching.',
      'Implemented structured nutritional lookup, macronutrient reporting, common allergen detection, and rule-based dietary recommendations.',
    ],
    tags: ['Python', 'FastAPI', 'RapidFuzz', 'Docker', 'HTML5'],
    resumeTech: ['Python', 'FastAPI', 'RapidFuzz', 'Docker', 'HTML5'],
    order: 4,
    resumeRank: 3,
  },
  Digit_recognition_from_scratch: {
    section: 'other',
    status: 'Completed',
    title: 'Digit Recognition (PyTorch MLP)',
    resumeTitle: 'Digit Recognition (PyTorch MLP)',
    category: 'Deep Learning · Neural Networks',
    description:
      'End-to-end 4-layer Multi-Layer Perceptron implemented in PyTorch on the MNIST dataset with He initialization, Dropout, StepLR scheduling, saved checkpoints, and confusion matrix error analysis.',
    highlight: '~98.5% MNIST test accuracy (~98.8% best) across 13 documented steps',
    resumeBullets: [
      'Trained a 4-layer PyTorch MLP on 60,000 MNIST images with He initialization, Dropout (0.2), gradient clipping, and StepLR scheduling (~98.5% test accuracy).',
      'Built reproducible evaluation notebooks generating training curves, confusion matrix diagnostics, and saved model checkpoints.',
    ],
    tags: ['Python', 'PyTorch', 'MNIST', 'Scikit-Learn', 'Jupyter'],
    resumeTech: ['Python', 'PyTorch', 'MNIST', 'Scikit-Learn', 'Jupyter'],
    resumeRank: 5,
  },
  'StudentAdmissionPortal-JAVA': {
    section: 'other',
    title: 'Student Admission Portal',
    category: 'Desktop Application · Java',
    status: 'Completed',
    tags: ['Java', 'Java Swing', 'MVC', 'CRUD'],
  },
  'python-learning-journey': {
    section: 'other',
    title: 'Python Engineering Collection',
    category: 'Python · Algorithms & Web',
    status: 'Completed',
  },
  'bank-management-application': {
    section: 'other',
    title: 'Bank Management System',
    category: 'C++ · File Persistence',
    status: 'Completed',
  },
  'library-management-system-CPP': {
    section: 'other',
    title: 'Library Management System',
    category: 'C++ · OOP & STL',
    status: 'Completed',
  },
  'Student-Management-System-CPP': {
    section: 'other',
    title: 'Student Management System',
    category: 'C++ · CRUD Records',
    status: 'Completed',
  },
  'tic-tac-toe-CPP': {
    section: 'other',
    title: 'Tic-Tac-Toe Engine',
    category: 'C++ · Terminal Game',
    status: 'Completed',
  },
  'snake_game-CPP': {
    section: 'other',
    title: 'Snake Game',
    category: 'C++ · Real-Time Loop',
    status: 'Completed',
  },
};

export const snapshotSyncedAt = githubSnapshot?.syncedAt || null;
export const fallbackRepositories = Array.isArray(githubSnapshot?.repositories)
  ? githubSnapshot.repositories
  : [];
