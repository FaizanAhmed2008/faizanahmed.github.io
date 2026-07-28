/** Portfolio content sourced from Faizan Ahmed's resume */

export const profile = {
  name: 'Faizan Ahmed',
  tagline: 'Securing systems. Building infrastructure. Hunting bugs.',
  roles: [
    'Linux System Administrator',
    'DevOps Engineer',
    'Cloud Engineer',
    'Security Specialist',
    'Bug Hunter',
  ],
  email: 'forfaizanahmed@gmail.com',
  phone: '+91 8605923791',
  location: 'India',
  github: 'https://github.com/faizanahmed',
  linkedin: 'https://linkedin.com/in/faizanahmed',
  resumePath: '/resume.pdf',
}

export const about = {
  summary: `I'm Faizan Ahmed — a B.Tech Computer Science Engineering student specializing in IoT, Cyber Security & Blockchain Technology, with a deep passion for Linux systems, cloud infrastructure, and offensive security.`,
  paragraphs: [
    `Currently in my second year with a CGPA of 7.2, I combine academic foundations in C, C++, Python, and Bash with hands-on experience across backend development, web application security, and networking. I architect reliable systems from the ground up — from Linux server administration and Docker deployments to AWS infrastructure and hardened cloud environments.`,
    `My security work spans bug hunting, penetration testing, and API security assessments aligned with OWASP Top 10 methodologies. I use Burp Suite, Wireshark, Nmap, and Metasploit in controlled lab environments to understand attack surfaces and build stronger defenses.`,
    `Beyond the terminal, I've built production backends for AI-driven career guidance and blockchain-based certificate systems. I'm equally comfortable troubleshooting hardware, modding Android devices, and automating workflows with Git, Bash, and modern DevOps tooling.`,
  ],
  highlights: [
    { label: 'Linux & Systems', value: 'Installation to administration' },
    { label: 'Security Focus', value: 'Bug hunting & pentesting' },
    { label: 'Cloud & DevOps', value: 'AWS, Docker, automation' },
    { label: 'Networking', value: 'TCP/IP, DNS, troubleshooting' },
  ],
}

export const education = {
  degree: 'Bachelor of Technology (Integrated)',
  field: 'Computer Science Engineering — IoT, Cyber Security & Blockchain Technology',
  year: 'Second Year (SE)',
  cgpa: '7.2',
}

export type SkillItem = { name: string; level: number }

export const skillCategories: Record<string, SkillItem[]> = {
  Security: [
    { name: 'Linux', level: 88 },
    { name: 'Burp Suite', level: 82 },
    { name: 'Wireshark', level: 78 },
    { name: 'Nmap', level: 85 },
    { name: 'Metasploit', level: 72 },
    { name: 'Nikto', level: 70 },
    { name: 'John The Ripper', level: 68 },
    { name: 'OSINT', level: 75 },
  ],
  Cloud: [
    { name: 'Docker', level: 84 },
    { name: 'AWS', level: 80 },
    { name: 'Linux Server', level: 90 },
    { name: 'SSH', level: 92 },
  ],
  Development: [
    { name: 'Python', level: 86 },
    { name: 'C', level: 80 },
    { name: 'C++', level: 78 },
    { name: 'Bash', level: 88 },
    { name: 'JavaScript', level: 82 },
    { name: 'TypeScript', level: 80 },
    { name: 'Node.js', level: 78 },
  ],
  Networking: [
    { name: 'TCP/IP', level: 85 },
    { name: 'DNS', level: 82 },
    { name: 'HTTP/HTTPS', level: 88 },
    { name: 'SSH', level: 90 },
    { name: 'Troubleshooting', level: 86 },
  ],
  Tools: [
    { name: 'Git', level: 90 },
    { name: 'GitHub', level: 92 },
    { name: 'GitLab', level: 75 },
    { name: 'Postman', level: 84 },
    { name: 'VS Code', level: 92 },
    { name: 'Neovim', level: 70 },
    { name: 'Firebase Console', level: 72 },
  ],
  Systems: [
    { name: 'Server Setup', level: 88 },
    { name: 'Hardware Troubleshooting', level: 82 },
    { name: 'Android Modding', level: 76 },
    { name: 'Bootloader Unlocking', level: 74 },
    { name: 'Custom ROMs', level: 72 },
    { name: 'Recovery', level: 78 },
  ],
}

export type Project = {
  id: string
  title: string
  description: string
  longDescription: string
  tech: string[]
  github?: string
  demo?: string
  image: string
  category: string
}

export const projects: Project[] = [
  {
    id: 'degree2destiny',
    title: 'Degree2Destiny',
    description: 'AI-based career guidance platform — backend & database architecture.',
    longDescription:
      'Developed the backend and database layer for Degree2Destiny, an AI-powered career guidance platform. Designed RESTful APIs, data models, and persistence layers to match students with career paths based on skills, interests, and market trends.',
    tech: ['Node.js', 'Express.js', 'Python', 'MongoDB', 'REST API'],
    github: 'https://github.com/faizanahmed',
    category: 'Backend',
    image: 'project-degree',
  },
  {
    id: 'jeevanchain',
    title: 'JeevanChain',
    description: 'Blockchain-based secure certificate registration system.',
    longDescription:
      'Built the backend for JeevanChain — a blockchain-powered certificate registration platform ensuring tamper-proof credential verification. Implemented smart contract integration patterns, secure API endpoints, and audit-ready logging.',
    tech: ['Blockchain', 'Node.js', 'Express.js', 'Solidity', 'Web3'],
    github: 'https://github.com/faizanahmed',
    category: 'Blockchain',
    image: 'project-chain',
  },
  {
    id: 'home-server',
    title: 'Self-Hosting Home Server',
    description: 'Personal homelab running containerized services on hardened Linux.',
    longDescription:
      'Architected and deployed a self-hosted home server on Linux with reverse proxy, SSL termination, automated backups, and monitoring. Runs media, development, and security lab services in isolated Docker networks.',
    tech: ['Linux', 'Docker', 'Nginx', 'SSH', 'Bash'],
    category: 'Infrastructure',
    image: 'project-server',
  },
  {
    id: 'docker-deploy',
    title: 'Docker Deployment Pipeline',
    description: 'Multi-container deployment with compose orchestration.',
    longDescription:
      'Designed Docker-based deployment workflows with multi-stage builds, health checks, and environment-specific compose files. Reduced deployment friction and standardized development-to-production parity.',
    tech: ['Docker', 'Docker Compose', 'Git', 'Bash', 'Linux'],
    category: 'DevOps',
    image: 'project-docker',
  },
  {
    id: 'aws-infra',
    title: 'AWS Infrastructure',
    description: 'Cloud infrastructure provisioning and management on AWS.',
    longDescription:
      'Provisioned and managed AWS infrastructure including EC2 instances, security groups, IAM policies, and S3 storage. Focused on cost-aware architecture and secure default configurations.',
    tech: ['AWS', 'EC2', 'IAM', 'S3', 'Linux'],
    category: 'Cloud',
    image: 'project-aws',
  },
  {
    id: 'cloud-hardening',
    title: 'Cloud Server Hardening',
    description: 'Security hardening for cloud-hosted Linux servers.',
    longDescription:
      'Applied defense-in-depth hardening to cloud servers: firewall rules, fail2ban, SSH key-only auth, automatic security updates, minimal attack surface, and audit logging for compliance readiness.',
    tech: ['Linux', 'UFW', 'Fail2ban', 'SSH', 'AWS'],
    category: 'Security',
    image: 'project-hardening',
  },
  {
    id: 'api-security',
    title: 'API Security Assessment',
    description: 'Systematic API vulnerability testing and remediation.',
    longDescription:
      'Conducted API security assessments covering authentication bypass, broken object level authorization, mass assignment, and rate limiting gaps. Documented findings with OWASP-aligned remediation guidance.',
    tech: ['Burp Suite', 'Postman', 'OWASP', 'Python', 'REST'],
    category: 'Security',
    image: 'project-api',
  },
  {
    id: 'owasp-lab',
    title: 'OWASP Top 10 Lab',
    description: 'Hands-on web application security lab exercises.',
    longDescription:
      'Built and tested against OWASP Top 10 vulnerability categories in controlled lab environments — SQL injection, XSS, CSRF, insecure deserialization, and security misconfiguration — with secure coding fixes.',
    tech: ['Burp Suite', 'OWASP', 'Python', 'PHP', 'MySQL'],
    category: 'Security',
    image: 'project-owasp',
  },
  {
    id: 'zero-downtime',
    title: 'Zero Downtime Migration',
    description: 'Live service migration with no user-facing interruption.',
    longDescription:
      'Planned and executed zero-downtime migrations using blue-green deployment strategies, database replication sync, DNS TTL management, and rollback procedures for production-critical services.',
    tech: ['Docker', 'Nginx', 'Linux', 'Bash', 'Git'],
    category: 'DevOps',
    image: 'project-migration',
  },
]

export type TimelineItem = {
  year: string
  title: string
  org: string
  description: string
  type: 'education' | 'experience' | 'achievement' | 'journey'
}

export const timeline: TimelineItem[] = [
  {
    year: '2024 — Present',
    title: 'B.Tech CSE (Integrated)',
    org: 'IoT, Cyber Security & Blockchain Technology',
    description:
      'Second year student with CGPA 7.2. Focused coursework and projects in cybersecurity, backend development, and blockchain systems.',
    type: 'education',
  },
  {
    year: '2025',
    title: '5-Day CyberSecurity Workshop',
    org: 'SoET',
    description:
      'Intensive hands-on workshop covering network security fundamentals, vulnerability assessment, and defensive security practices.',
    type: 'achievement',
  },
  {
    year: '2025',
    title: '1st Prize — Innovista',
    org: 'IICT IEEE UI/UX Competition',
    description:
      'Won first place in the Innovista IEEE UI/UX competition, demonstrating design thinking and technical execution.',
    type: 'achievement',
  },
  {
    year: '2024 — Present',
    title: 'Hackathon Participant',
    org: '2+ Events',
    description:
      'Competed in multiple hackathons building full-stack solutions under time constraints with emphasis on security and scalability.',
    type: 'achievement',
  },
  {
    year: 'Journey',
    title: 'Linux & Systems Administration',
    org: 'Self-Directed',
    description:
      'From installation to production administration — server setup, shell scripting, hardware troubleshooting, and Android modding.',
    type: 'journey',
  },
  {
    year: 'Journey',
    title: 'Cloud & DevOps',
    org: 'AWS · Docker · Automation',
    description:
      'Building cloud infrastructure, containerized deployments, and automated pipelines for reliable, repeatable operations.',
    type: 'journey',
  },
  {
    year: 'Journey',
    title: 'Security & Bug Hunting',
    org: 'Offensive Security Labs',
    description:
      'Web application security testing, API assessments, OWASP methodology, and continuous learning through PortSwigger and lab environments.',
    type: 'journey',
  },
]

export type Certification = {
  title: string
  issuer: string
  year: string
  description: string
  badge: string
}

/** Achievements & workshops from resume — no fabricated credentials */
export const certifications: Certification[] = [
  {
    title: 'CyberSecurity Workshop',
    issuer: 'SoET — 5-Day Intensive',
    year: '2025',
    description: 'Hands-on cybersecurity fundamentals, network defense, and vulnerability analysis.',
    badge: '🛡️',
  },
  {
    title: 'Innovista — 1st Prize',
    issuer: 'IICT IEEE UI/UX Competition',
    year: '2025',
    description: 'First place award for UI/UX design and technical implementation excellence.',
    badge: '🏆',
  },
  {
    title: 'Hackathon Competitor',
    issuer: '2+ Events',
    year: '2024 — Present',
    description: 'Active participation in hackathons building secure, scalable full-stack solutions.',
    badge: '⚡',
  },
  {
    title: 'PortSwigger Web Security',
    issuer: 'Self-Paced Labs',
    year: '2025',
    description: 'API security, server-side vulnerabilities, and LLM security lab completions.',
    badge: '🔐',
  },
]

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#certifications', label: 'Certs' },
  { href: '#contact', label: 'Contact' },
]
