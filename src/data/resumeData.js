/**
 * Single source of truth for portfolio sections and dynamically generated resumes.
 * Updating any entry here updates both the portfolio UI and the downloaded PDF resume.
 */

export const resumeProfile = {
  name: 'Bishwashree Chakraborty',
  headline: 'B.Tech CSE Student | Software, Python, AI/ML & Full-Stack Web Developer',
  location: 'Assam, India',
  phone: '+91 60009 41579',
  email: 'bishwashreechakraborty@gmail.com',
  portfolioUrl: 'https://portfolio-website-tau-ten-95.vercel.app/',
  githubUrl: 'https://github.com/bishwashreechakraborty-gif',
  linkedinUrl: 'https://www.linkedin.com/in/bishwashree-chakraborty-205621327/',
  summary:
    'B.Tech Computer Science and Engineering student at Barak Valley Engineering College with hands-on experience building machine learning pipelines, computer vision systems, and full-stack web applications. Completed a summer internship at IIT Guwahati developing PyTorch ensembles and Explainable AI models for brain MRI analysis. Proficient in Python, FastAPI, React, PyTorch, and SQL, seeking Software Developer, Python, AI/ML, or Web Development internship opportunities.',
};

export const techStackItems = [
  'Python',
  'C',
  'C++',
  'Java',
  'JavaScript',
  'HTML',
  'CSS',
  'React',
  'OpenCV',
  'Machine Learning',
  'AI',
  'Git',
  'GitHub',
  'SQL',
];

export const resumeSkillGroups = [
  {
    label: 'Programming Languages',
    items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    label: 'AI / ML & Computer Vision',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-Learn',
      'LangChain',
      'LangGraph',
      'Hugging Face',
      'OpenCV',
      'MediaPipe',
      'Albumentations',
      'Grad-CAM (XAI)',
      'NumPy',
      'Pandas',
    ],
  },
  {
    label: 'Web, Backend & Databases',
    items: [
      'FastAPI',
      'Flask',
      'React',
      'Vite',
      'Tailwind CSS',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'ChromaDB',
    ],
  },
  {
    label: 'Developer & Testing Tools',
    items: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Pytest', 'Vitest', 'Jupyter'],
  },
];

export const educationItems = [
  {
    degree: 'Bachelor of Technology, Computer Science Engineering',
    institution: 'Barak Valley Engineering College',
    location: 'Assam, India',
    date: 'Aug 2024 - Present',
    grade: '',
    desc: 'Skills: C, CSS, React, AI/ML, and more.',
    resumeBullets: [
      'Relevant Coursework & Skills: C, CSS, React, AI/ML, Data Structures & Algorithms',
    ],
  },
  {
    degree: 'All India Senior School Certificate (AISSC), Science (PCM)',
    institution: 'Sai Vikash Vidya Niketan',
    date: 'Aug 2021 - May 2023',
    grade: 'Grade: 73%',
    desc: '',
    resumeBullets: [],
  },
  {
    degree: 'High School Leaving Certificate (HSLC), General Studies',
    institution: 'Emmanuel English Higher Secondary School',
    date: 'Feb 2019 - Jul 2021',
    grade: 'Grade: 73.33%',
    desc: 'Served as Class Captain. Actively represented the school in science competitions and a consistent podium finisher in sports.',
    resumeBullets: ['Class Captain; represented school in science competitions and sports'],
  },
];

export const experienceItems = [
  {
    role: 'Summer Intern',
    resumeRole: 'Summer Intern — Brain Tumor MRI Segmentation',
    company: 'Technology Innovation Hub (IIT Guwahati)',
    location: 'Guwahati, Assam, India · On-site',
    resumeLocation: 'Guwahati, Assam, India',
    date: 'Jul 2026 - Present',
    desc: 'Project: MRI Brain Tumor Classification & Segmentation. Academic internship project showcasing Deep Learning pipeline for Brain Tumor Classification.',
    skills: ['Python', 'Deep Learning', 'Artificial Intelligence', 'Machine Learning'],
    resumeBullets: [
      'Developed a PyTorch deep learning pipeline for MRI brain tumor classification and segmentation using ensemble architectures and Explainable AI (Grad-CAM).',
      'Performed medical image preprocessing, model training, and unseen-patient evaluation in collaboration with research mentors.',
    ],
  },
  {
    role: 'Social Work Intern',
    resumeRole: 'Social Work Intern',
    company: 'Mother Old Age Home',
    location: 'Guwahati, Assam, India · On-site',
    resumeLocation: 'Guwahati, Assam, India',
    date: 'Jul 2025 - Aug 2025',
    desc: 'Assisted in daily operations and social welfare activities, organized engagement programs, conducted field observations, and collaborated with a team.',
    skills: ['Social Work', 'Team Collaboration', 'Interpersonal Skills'],
    resumeBullets: [
      'Supported daily operations, organized resident engagement programs, conducted field observations, and collaborated across team workflows.',
    ],
  },
];

export const certificationItems = [
  {
    title: '30-Day Summer Internship Program - Brain Tumor MRI Segmentation',
    issuer: 'Technology Innovation Hub (IIT Guwahati)',
    date: 'Jul 2026',
    credentialId: 'IITG/TIDF/SI2026/081',
    skills: ['Artificial Intelligence (AI)', 'Machine Learning'],
    includeCredentialInResume: true,
  },
  {
    title: 'Data Analysis with Python',
    issuer: 'IBM',
    date: 'Apr 2026',
    credentialId: '2237ba17700944fd9b6ea026b0a0dcbb',
    skills: ['Data Analysis', 'Python'],
    includeCredentialInResume: true,
  },
  {
    title: 'Claude AI: From Basics to Build',
    issuer: 'PW (PhysicsWallah)',
    date: 'Apr 2026',
    credentialId: '81648272-e005-42e9-9eb0-1c5a68f07f29',
    skills: ['Claude AI', 'Generative AI'],
    includeCredentialInResume: false,
  },
  {
    title: 'Generative AI for All',
    issuer: 'PW (PhysicsWallah)',
    date: 'Apr 2026',
    credentialId: '67d47252-ff3f-43ac-be5c-fd7e1b58acb5',
    skills: ['Large Language Models (LLM)', 'Machine Learning'],
    includeCredentialInResume: false,
  },
  {
    title: 'Python 101 for Data Science',
    issuer: 'Cognitive Class',
    date: 'Apr 2026',
    credentialId: 'd560c57f8d074143b4318f27dc01b3ca',
    skills: ['Jupyter', 'Python'],
    includeCredentialInResume: false,
  },
];
