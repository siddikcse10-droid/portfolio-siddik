export const PROFILE = {
  name: 'Siddik M.',
  shortName: 'Siddik',
  initials: 'SM',
  title: 'Software Developer | Full Stack Developer | Computer Science Graduate',
  shortTitle: 'Software Developer | Full Stack Developer',
  heroHeading: "Hi, I'm Siddik.",
  heroSupporting: 'Building Digital Experiences Through Code.',
  heroDescription:
    "I'm a Computer Science graduate passionate about software development, full-stack technologies, and building practical solutions to real-world problems.",
  summary:
    'A Computer Science and Engineering graduate with knowledge of Java, Python, JavaScript, React, HTML, CSS, and MySQL. Interested in building practical software applications, solving problems, and developing modern web solutions.',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  availability: 'Available for full-time opportunities',
  email: 'siddik.cse10@gmail.com',
  linkedin: 'https://linkedin.com/in/siddik-m-6142092b2/',
  github: 'https://github.com/siddikcse10-droid',
  // Replace this file in /public/profile-photo.jpg to display your real photo.
  // While absent, a refined geometric monogram frame renders gracefully.
  profilePhoto: '/profile-photo.jpg',
  // Place your real resume PDF at /public/Siddik_M_Resume.pdf.
  resumePath: '/Siddik_M_Resume.pdf',
  resumeFilename: 'Siddik_M_Resume.pdf',
  graduationYear: '2026',
  institution: 'B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai',
  degree: 'B.Tech – Computer Science and Engineering',
  academicResult: 'First Class',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS = [
  "I'm Siddik M., a Computer Science and Engineering graduate from B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai.",
  'I have a strong interest in software development and enjoy working with programming languages, web technologies, databases, and AI-based applications.',
  'My goal is to contribute to a professional development team, continuously improve my technical abilities, and build reliable, user-friendly software solutions.',
];

export const ABOUT_FOCUS_AREAS = [
  {
    icon: 'code',
    title: 'Software Engineering',
    description: 'Writing clean, maintainable code across object-oriented and scripting languages.',
  },
  {
    icon: 'layout',
    title: 'Full-Stack Web',
    description: 'Building responsive React interfaces supported by Node.js and structured data.',
  },
  {
    icon: 'database',
    title: 'Relational Databases',
    description: 'Organizing application data clearly with MySQL schemas and SQL queries.',
  },
  {
    icon: 'sparkles',
    title: 'AI-Assisted Systems',
    description: 'Exploring OCR, LLMs, and speech technologies for practical real-world tools.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages for problem-solving and application logic',
    icon: 'terminal',
    skills: [
      { name: 'Java', icon: 'coffee' },
      { name: 'Python', icon: 'file-code' },
      { name: 'JavaScript', icon: 'braces' },
      { name: 'C++', icon: 'cpu' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Modern, responsive user interface development',
    icon: 'layers',
    skills: [
      { name: 'HTML5', icon: 'code-2' },
      { name: 'CSS3', icon: 'palette' },
      { name: 'JavaScript', icon: 'braces' },
      { name: 'React', icon: 'atom' },
      { name: 'Bootstrap', icon: 'layout-grid' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side fundamentals and application structure',
    icon: 'server',
    skills: [
      { name: 'Node.js', icon: 'hexagon' },
      { name: 'Java fundamentals', icon: 'coffee' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Structured storage and query fundamentals',
    icon: 'database',
    skills: [
      { name: 'MySQL', icon: 'table-2' },
      { name: 'SQL', icon: 'search-code' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Other Skills',
    description: 'Development workflow, version control, and documentation',
    icon: 'wrench',
    wide: true,
    skills: [
      { name: 'VS Code', icon: 'laptop-minimal' },
      { name: 'Git', icon: 'git-branch' },
      { name: 'GitHub', icon: 'github' },
      { name: 'MS Word', icon: 'file-text' },
      { name: 'Basic Excel', icon: 'sheet' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'rumour-detection-ocr-llm',
    number: '01',
    title: 'Rumour Detection Using OCR & LLM',
    category: 'AI & Natural Language Processing',
    status: 'Source Available',
    statusType: 'repo',
    artwork: 'rumour',
    description:
      'An AI-based application designed to extract text from image-based content using OCR and analyze textual claims using Large Language Models to identify potentially misleading information.',
    overview:
      'Image-based posts and screenshots often spread misinformation beyond the reach of plain text filters. This application combines optical character recognition (OCR) with Large Language Model (LLM) reasoning to extract embedded text from images and evaluate the resulting claims for signs of potentially misleading information.',
    tags: ['Python', 'OCR', 'Tesseract', 'LLM', 'AI'],
    highlights: [
      'Extracts embedded text from image-based posts and screenshots via Tesseract OCR.',
      'Feeds extracted textual claims into a Large Language Model analysis stage.',
      'Flags potentially misleading statements to support human verification workflows.',
      'Built with Python as a modular pipeline separating image extraction and analysis.',
    ],
    workflow: ['Image Input', 'Tesseract OCR', 'Text Extraction', 'LLM Analysis', 'Misinformation Assessment'],
    githubUrl: 'https://github.com/siddikcse10-droid/rumour-detection-using-ocr-llm',
    note: 'Public source repository available on GitHub.',
  },
  {
    id: 'hospital-management-system',
    number: '02',
    title: 'Hospital Management System',
    category: 'Software Application Concept',
    status: 'Application Concept',
    statusType: 'concept',
    artwork: 'hospital',
    description:
      'A software application concept for organizing hospital operations, patient records, appointments, and administrative information.',
    overview:
      'A structured software application concept aimed at streamlining day-to-day hospital coordination by bringing patient records, appointment scheduling, and administrative information into a single organized interface.',
    tags: ['Software Concept', 'Patient Records', 'Appointments', 'Administration'],
    highlights: [
      'Centralized patient record structure for clearer medical and contact lookup.',
      'Appointment scheduling concept to coordinate visits across departments.',
      'Administrative overview designed to organize operational information cleanly.',
      'Focused on clarity, data consistency, and straightforward staff usability.',
    ],
    workflow: ['Patient Registration', 'Record Management', 'Appointment Scheduling', 'Administrative Overview'],
    githubUrl: null,
    note: 'Conceptual software design — no public repository linked.',
  },
  {
    id: 'elder-care-monitoring-system',
    number: '03',
    title: 'Elder Care Monitoring System',
    category: 'Smart Care Application Concept',
    status: 'Application Concept',
    statusType: 'concept',
    artwork: 'eldercare',
    description:
      'A smart elder care application concept designed to support elderly monitoring, medication reminders, and caregiver notifications.',
    overview:
      'An assistive care application concept centered on helping elderly individuals stay on track with daily medications while keeping caregivers informed through timely notifications and clear monitoring views.',
    tags: ['Application Concept', 'Elder Care', 'Medication Reminders', 'Notifications'],
    highlights: [
      'Structured medication reminder workflows tailored for senior-friendly readability.',
      'Caregiver notification flow to surface missed schedules or follow-up alerts.',
      'Simple monitoring layout reducing cognitive load during everyday check-ins.',
      'Designed around practical accessibility, reliability, and clear alert states.',
    ],
    workflow: ['Daily Schedule', 'Reminder Trigger', 'Adherence Check', 'Caregiver Notification'],
    githubUrl: null,
    note: 'Conceptual application design — no public repository linked.',
  },
  {
    id: 'enterprise-banking-management-system',
    number: '04',
    title: 'Enterprise Banking Management System',
    category: 'Banking Software Concept',
    status: 'Application Concept',
    statusType: 'concept',
    artwork: 'banking',
    description:
      'A banking software application concept designed to organize customer information, account management, and banking operations.',
    overview:
      'A software application concept structured around core banking workflows—bringing customer profiles, account lifecycle organization, and operational tracking together in an orderly, professional interface.',
    tags: ['Software Concept', 'Customer Data', 'Account Management', 'Banking Operations'],
    highlights: [
      'Organized customer profile layout separating identity and account references.',
      'Account management views designed around structured relational records.',
      'Operational tracking flow for day-to-day banking activities and lookups.',
      'Emphasis on structured hierarchy, readability, and data integrity principles.',
    ],
    workflow: ['Customer Profile', 'Account Setup', 'Operational Records', 'Management Review'],
    githubUrl: null,
    note: 'Conceptual software design — no public repository linked.',
  },
];

export const EXPERIENCE = [
  {
    id: 'eagle-tech-internship',
    role: 'AI & Machine Learning Internship',
    type: 'Internship',
    organization: 'Eagle Tech Softclu',
    duration: '07 July 2025 – 07 August 2025',
    projectTitle: 'AI Voice-Based Medication Reminder Assistant for Elderly Care',
    description:
      'Worked on an AI-based voice medication reminder application using Python and web technologies, with speech recognition, text-to-speech functionality, and email alerts.',
    tags: ['Python', 'Web Technologies', 'Speech Recognition', 'Text-to-Speech', 'Email Alerts'],
  },
];

export const EDUCATION = [
  {
    id: 'btech-cse',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai.',
    graduation: '2026',
    result: 'First Class',
    focus: 'Core computer science foundations, programming languages, web technologies, databases, and software application development.',
  },
];
