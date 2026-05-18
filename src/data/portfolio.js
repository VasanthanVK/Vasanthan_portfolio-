export const NAV_LINKS = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

export const TYPING_ROLES = [
  'MERN Stack Developer',
  'Full Stack Developer',
  'React.js Engineer',
  'Node.js Developer',
  'AI App Builder',
];

export const SKILLS = {
  Frontend: ['Next.js', 'React.js', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Redux Toolkit', 'Context API'],
  Backend: ['Node.js', 'Express.js', 'REST APIs', 'Socket.io', 'Flask', 'JWT / OAuth', 'RBAC', 'Swagger'],
  Database: ['MongoDB', 'PostgreSQL', 'Supabase', 'Neon DB'],
  Tools: ['Git', 'GitHub', 'Postman', 'VS Code', 'npm', 'Figma'],
};

export const SKILL_COLORS = {
  Frontend: '#05ffa1',
  Backend: '#00b4ff',
  Database: '#a78bfa',
  Tools: '#f59e0b',
};

export const PROJECTS = [
  {
    emoji: '🎙️',
    title: 'AI Interview Prep Platform',
    sub: 'Voice + AI Question Engine',
    desc: 'AI-powered platform to practice real-world technical & HR interview scenarios. Voice-based answering, dynamic Gemini-generated questions, real-time scoring and personalised feedback.',
    stack: ['Next.js','React.js', 'Node.js', 'Express.js', 'Gemini Flash API', 'Clerk Auth', 'Neon DB', 'Tailwind CSS'],
    github: 'https://github.com/VasanthanVK/Skills-Development-Using-AI-Drive',
    accent: '#05ffa1',
  },
  {
    emoji: '💬',
    title: 'Wink — Real-Time Chat App',
    sub: 'MERN + Socket.io + AI Chatbot',
    desc: 'Full-stack real-time messaging app with WebSocket instant messaging, email OTP auth, AI chatbot via Google Gemini, file sharing, and live location sharing.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Socket.io', 'Gemini API', 'JWT', 'Tailwind CSS'],
    github: 'https://github.com/VasanthanVK/Wink-real-chatting-Application',
    accent: '#00b4ff',
  },
  {
    emoji: '✅',
    title: ' STUDENT CAREER INTERNSHIP PORTAL MANAGEMENT SYSTEM ',
    sub: 'Full-stack Job & Internship Portal',
    desc: ' Role-Based Access Control enables customized experiences for Candidates, Recruiters, and Admins. Recruiters can post and manage jobs and internships, while candidates search, filter, save, and apply easily. The platform uses Google Gemini AI for ATS resume analysis, generating match scores, identifying skill gaps, and offering improvement feedback. It includes real-time application tracking, recruiter approval workflows, automated email notifications via Nodemailer and EmailJS, and secure authentication powered by Clerk.',
    stack: ['React.js', 'Node.js', 'Express.js', 'Gemini Flash API', 'Clerk Auth', 'Supabase', 'Tailwind CSS'],
    github: 'https://github.com/VasanthanVK/Student-Career-Internship-Portal-Management-System',
    accent: '#a78bfa',
  },
  {
    emoji: '🎧',
    title: 'Spotify-clone',
    sub: 'Spotify Clone UI',
    desc: 'Built a responsive Spotify Clone using React and Tailwind CSS, featuring a modern music streaming UI. Implemented components for sidebar navigation, playlists, album views, and music player controls such as play, pause, next, and previous. Designed reusable React components with state management for dynamic song selection and progress tracking. Tailwind CSS was used to create a clean, responsive, and mobile-friendly interface, delivering an interactive and visually appealing user experience.',
    stack: ['React.js', 'Tailwind CSS'],
    github: 'https://github.com/VasanthanVK/Spotify-clone',
    accent: '#05ffa1',
  },
];

export const TIMELINE = [
  {
    type: 'work',
    icon: '💼',
    role: 'Full Stack Developer Intern',
    org: 'DotCom Infoway',
    period: 'Jan 2026 – Present',
    points: [
      'Built full-stack modules with React.js, Node.js & Express.js using MVC architecture',
      'Developed & tested RESTful APIs with JWT auth, request validation & structured error handling',
      'Designed MongoDB & Supabase PostgreSQL schemas with indexing for optimal performance',
      'Integrated frontend/backend via Axios; collaborated via Git branching & pull requests',
    ],
  },
  {
    type: 'edu',
    icon: '🎓',
    role: 'Master of Computer Applications (MCA)',
    org: 'K.L.N. College of Engineering — Anna University',
    period: '2024 – Present',
    points: ['CGPA: 8.1 (up to 3rd Semester)', 'Specialising in full-stack web development & AI systems'],
  },
  {
    type: 'edu',
    icon: '🎓',
    role: 'Bachelor of Computer Applications (BCA)',
    org: 'The American College — Madurai Kamaraj University',
    period: '2021 – 2024',
    points: ['CGPA: 8.1', 'Foundation in programming, databases & software engineering'],
  },
  {
    type: 'cert',
    icon: '📜',
    role: 'MERN Stack Development Certification',
    org: 'Code Tantra',
    period: '2024',
    points: ['Full-stack development: MongoDB, Express.js, React.js, Node.js & REST APIs'],
  },
];

export const CONTACT_LINKS = [
  { icon: 'mail', label: 'Email', value: 'kumarvasanthan26@gmail.com', href: 'mailto:kumarvasanthan26@gmail.com' },
  { icon: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/vasanthan-p', href: 'https://linkedin.com/in/vasanthan-p' },
  { icon: 'github', label: 'GitHub', value: 'github.com/VasanthanVK', href: 'https://github.com/VasanthanVK' },
  { icon: 'location', label: 'Location', value: 'Madurai, Tamil Nadu, India' },
];
