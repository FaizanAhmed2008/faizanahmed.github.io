export const personalInfo = {
  name: "Faizan Ahmed",
  title: "Senior Full-Stack & Cloud Systems Consultant",
  subtitle: "Architecting High-Availability Infrastructure & Premium Digital Products",
  bio: "I partner with high-growth startups and established enterprise teams to build resilient cloud architecture, automate deployment pipelines, and engineer scalable web applications with zero compromise on security or performance.",
  location: "Remote / Available Worldwide",
  availability: "Available for Q3/Q4 Projects",
  status: "Accepting Select Clients",
  email: "faizanahmed.dev@gmail.com",
  github: "https://github.com/faizanahmed",
  linkedin: "https://linkedin.com/in/faizanahmed",
  experienceYears: "5+",
  deploymentsCompleted: "60+",
  uptimeGuarantee: "99.99%",
  clientSatisfaction: "100%",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" // High quality professional headshot styling fallback
};

export const metricsData = [
  { label: "Production Deployments", value: "60+", description: "Zero-downtime releases" },
  { label: "Infrastructure Uptime SLA", value: "99.99%", description: "High availability design" },
  { label: "Cost Reduction Average", value: "35%", description: "Cloud optimization" },
  { label: "Client Satisfaction", value: "100%", description: "On-time & on-budget" },
];

export const skillCategories = [
  {
    id: "security",
    name: "Security",
    icon: "ShieldCheck",
    skills: [
      { name: "API & Web Security", level: 95, detail: "OAuth2, JWT, Rate Limiting, OWASP Top 10 Hardening" },
      { name: "Network Hardening", level: 92, detail: "Firewall rules, UFW, IPsec/WireGuard VPNs, DDoS mitigation" },
      { name: "Identity & IAM", level: 90, detail: "Role-Based Access Control, Zero Trust Architecture" },
      { name: "Vulnerability Auditing", level: 88, detail: "Automated penetration checks, static & dynamic analysis" },
      { name: "SSL / TLS Encryption", level: 96, detail: "Automated ACME Let's Encrypt, mTLS, Cert-Manager" }
    ]
  },
  {
    id: "cloud",
    name: "Cloud",
    icon: "Cloud",
    skills: [
      { name: "Amazon Web Services (AWS)", level: 94, detail: "EC2, ECS, S3, RDS, Lambda, CloudFront, VPC" },
      { name: "Infrastructure as Code (Terraform)", level: 92, detail: "Modular infrastructure state management & CI plan check" },
      { name: "Google Cloud Platform (GCP)", level: 88, detail: "GKE, Cloud Run, Cloud SQL, BigQuery" },
      { name: "Cloudflare & Edge Systems", level: 95, detail: "Cloudflare Workers, DNSSEC, WAF Rules, Tunnels" },
      { name: "Cost & Resource Optimization", level: 90, detail: "Spot instances, auto-scaling policy design, resource sizing" }
    ]
  },
  {
    id: "development",
    name: "Development",
    icon: "Code2",
    skills: [
      { name: "React & Modern JS", level: 95, detail: "Vite, Next.js, Redux Toolkit, React Query, TailwindCSS" },
      { name: "Node.js & Express", level: 92, detail: "High-throughput microservices, REST APIs, WebSockets" },
      { name: "Python & Scripting", level: 90, detail: "Automation scripts, FastAPI, Data parsing, Asyncio" },
      { name: "TypeScript", level: 92, detail: "Strict type safety, shared domain models, clean contracts" },
      { name: "Go (Golang)", level: 84, detail: "High-concurrency microservices, CLI tools, lightweight APIs" }
    ]
  },
  {
    id: "networking",
    name: "Networking",
    icon: "Network",
    skills: [
      { name: "Nginx & Reverse Proxies", level: 96, detail: "Load balancing, SSL termination, caching layers, Lua scripts" },
      { name: "Caddy & Apache", level: 90, detail: "Zero-config SSL, virtual hosting, directory access control" },
      { name: "DNS Management", level: 95, detail: "Split-horizon DNS, BIND9, Cloudflare DNS, GEO routing" },
      { name: "VPNs & Mesh Networks", level: 92, detail: "WireGuard, Tailscale, OpenVPN enterprise site-to-site" },
      { name: "Load Balancing", level: 94, detail: "HAProxy, AWS ALB, Round-robin, IP-hash routing policies" }
    ]
  },
  {
    id: "systems",
    name: "Systems",
    icon: "Server",
    skills: [
      { name: "Linux Systems Administration", level: 98, detail: "Ubuntu, Debian, AlmaLinux, RHEL, kernel tuning, systemd" },
      { name: "Docker & Containerization", level: 96, detail: "Multi-stage builds, rootless containers, Docker Compose" },
      { name: "CI/CD Automation Pipelines", level: 94, detail: "GitHub Actions, GitLab CI, Automated testing & zero-downtime deployment" },
      { name: "Storage & Backups", level: 90, detail: "ZFS, Restic, Automated encrypted offsite backups, S3 sync" },
      { name: "Monitoring & Observability", level: 88, detail: "Prometheus, Grafana, Node Exporter, Uptime Kuma alerts" }
    ]
  },
  {
    id: "tools",
    name: "Tools",
    icon: "Wrench",
    skills: [
      { name: "Git & Version Control", level: 96, detail: "Gitflow, trunk-based development, automated rebase hooks" },
      { name: "Postman & API Client", level: 92, detail: "Automated test suites, OpenAPI / Swagger specs" },
      { name: "VS Code & Neovim", level: 94, detail: "Optimized developer workflow, customized productivity scripts" },
      { name: "Wireshark & Packet Capture", level: 85, detail: "Network packet inspection, TCP debugging, latency tracing" },
      { name: "Linux Bash / Shell Mastery", level: 96, detail: "Automated admin scripts, cron tasks, system health monitors" }
    ]
  }
];

export const experienceData = [
  {
    id: "exp-1",
    role: "Senior Cloud & Systems Consultant",
    company: "Independent Freelance Practice",
    period: "2023 — Present",
    type: "Client Consulting & Enterprise Contracts",
    description: "Providing high-value infrastructure design, security hardening, and full-stack web application engineering for international clients.",
    highlights: [
      "Migrated 15+ legacy dedicated servers to AWS Terraform-managed infrastructure, reducing monthly cloud spend by 38%.",
      "Architected zero-downtime CI/CD pipelines deploying containerized React + Node applications in under 90 seconds.",
      "Conducted comprehensive security audits for Fintech and SaaS clients, identifying and patching critical API vulnerabilities."
    ],
    technologies: ["AWS", "Terraform", "Docker", "Nginx", "React", "Node.js", "GitHub Actions"]
  },
  {
    id: "exp-2",
    role: "Lead DevOps & Infrastructure Engineer",
    company: "Apex Digital Solutions",
    period: "2021 — 2023",
    type: "Full-Time",
    description: "Managed core Linux server infrastructure powering high-traffic web applications with strict 99.99% SLA requirements.",
    highlights: [
      "Designed and deployed HAProxy + Nginx load-balanced cluster handling over 5,000 requests/sec during peak traffic.",
      "Implemented automated offsite encrypted backups using Restic & AWS S3, decreasing Disaster Recovery RTO to under 15 minutes.",
      "Standardized Docker Compose environments for developer onboarding, reducing setup time from 2 days to 15 minutes."
    ],
    technologies: ["Linux (Ubuntu/RHEL)", "Docker", "HAProxy", "Nginx", "Python", "Prometheus", "Grafana"]
  },
  {
    id: "exp-3",
    role: "Full-Stack Web & Systems Engineer",
    company: "NexGen Tech Systems",
    period: "2019 — 2021",
    type: "Full-Time",
    description: "Built responsive client portals and administrative dashboards while managing internal Linux build servers.",
    highlights: [
      "Engineered real-time analytics portal using React, TypeScript, and WebSocket integration.",
      "Configured automated SSL certificate renewal and security firewall rules across 40+ client web servers.",
      "Mentored junior developers in Git workflows, code reviews, and container deployment best practices."
    ],
    technologies: ["React", "TypeScript", "Node.js", "Linux", "REST APIs", "Git", "TailwindCSS"]
  }
];

export const projectsData = [
  {
    id: "proj-1",
    title: "CloudScale — Automated Multi-Region Infrastructure",
    shortDescription: "Enterprise Terraform & AWS architecture powering auto-scaling microservices with zero downtime deployments.",
    category: "Cloud & Infrastructure",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Terraform", "AWS (ECS, RDS, S3)", "Docker", "Cloudflare", "GitHub Actions"],
    problem: "Client struggled with manual server provisioning, inconsistent environments, and 4+ hours of downtime during software releases.",
    solution: "Designed a modular Terraform Infrastructure as Code (IaC) setup with AWS ECS Fargate, ALB auto-scaling, and blue-green release strategies.",
    results: [
      "38% reduction in monthly infrastructure costs",
      "Deployment time reduced from 4 hours to 90 seconds",
      "100% automated multi-region backup and recovery"
    ],
    githubUrl: "https://github.com/faizanahmed",
    liveUrl: "https://cloudscale.example.com",
    featured: true
  },
  {
    id: "proj-2",
    title: "OmniVault — Zero-Trust Network & API Security Gateway",
    shortDescription: "High-performance Nginx & WireGuard security gateway enforcing strict authentication and encrypted site-to-site communication.",
    category: "Security & Networking",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Nginx", "WireGuard", "Lua", "OAuth2", "Linux Hardening", "Fail2ban"],
    problem: "Distributed remote engineering team required secure access to internal staging environments without exposing ports to public internet.",
    solution: "Built a custom WireGuard mesh network coupled with an Nginx reverse proxy running automated JWT verification and rate limiting.",
    results: [
      "Eliminated 100% of unauthorized scan attempts on corporate endpoints",
      "Sub-20ms latency overhead for encrypted internal traffic",
      "Automated client certificate provisioning for 50+ engineers"
    ],
    githubUrl: "https://github.com/faizanahmed",
    liveUrl: "https://omnivault.example.com",
    featured: true
  },
  {
    id: "proj-3",
    title: "PulseOps — Real-Time Infrastructure Monitoring Dashboard",
    shortDescription: "Ultra-fast modern React & WebSocket dashboard visualizing server metrics, container health, and latency alerts.",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    technologies: ["React", "TypeScript", "TailwindCSS", "Framer Motion", "Prometheus API", "WebSockets"],
    problem: "Engineering directors had poor visibility into multi-node server health and received delayed notifications during traffic spikes.",
    solution: "Developed an ultra-responsive dark-mode executive dashboard rendering live Prometheus metrics with sub-second update cycles.",
    results: [
      "Real-time visual alerts enabled incident response times under 3 minutes",
      "Lightweight bundle under 150KB with zero layout cumulative shift",
      "Adopted by 3 enterprise client teams for daily operations monitoring"
    ],
    githubUrl: "https://github.com/faizanahmed",
    liveUrl: "https://pulseops.example.com",
    featured: true
  },
  {
    id: "proj-4",
    title: "SecureDeploy — One-Click Container Deployment CLI & Engine",
    shortDescription: "Automated Python & Bash engine for building, scanning, and deploying containerized applications to Linux VPS targets.",
    category: "Systems & Automation",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Python", "Docker API", "Bash", "Systemd", "SSL ACME", "Security Auditing"],
    problem: "Freelance client developers spent hours configuring Ubuntu VPS instances, SSL certs, and Docker Compose configurations manually.",
    solution: "Created an automated CLI tool that provisions Linux security baselines, issues Let's Encrypt certificates, and configures Docker containers with one command.",
    results: [
      "Server setup time slashed from 3 hours to 4 minutes",
      "Enforced OWASP security defaults automatically across all deployments",
      "Over 1,000 automated container deployments executed successfully"
    ],
    githubUrl: "https://github.com/faizanahmed",
    liveUrl: "https://securedeploy.example.com",
    featured: true
  }
];

export const servicesData = [
  {
    id: "serv-1",
    title: "Linux Administration & Hardening",
    category: "Systems & Security",
    icon: "Server",
    description: "Complete setup, security hardening, performance tuning, and 24/7 reliability audit for Ubuntu, Debian, and RHEL server environments.",
    deliverables: [
      "OS Security Hardening & SSH Key Enforcement",
      "UFW / iptables Firewall Configuration",
      "Automated Kernel Updates & Patching",
      "Fail2ban & Intrusion Detection Setup",
      "Systemd Service Optimization"
    ],
    idealFor: "Companies running self-hosted applications or VPS servers needing enterprise security."
  },
  {
    id: "serv-2",
    title: "Cloud Infrastructure (AWS / GCP)",
    category: "Cloud Architecture",
    icon: "Cloud",
    description: "Designing scalable, cost-efficient, and highly resilient cloud environments using AWS or GCP, fully codified with Terraform.",
    deliverables: [
      "Terraform Infrastructure as Code (IaC)",
      "VPC Subnet & Gateway Architecture",
      "Auto-scaling EC2 / ECS Cluster Setup",
      "Cloud Architecture Cost Audit (-30% average)",
      "Multi-region Disaster Recovery Plan"
    ],
    idealFor: "Startups scaling past single VPS setups and needing high availability."
  },
  {
    id: "serv-3",
    title: "Docker & Container Orchestration",
    category: "DevOps & Containers",
    icon: "Box",
    description: "Containerizing complex multi-tier applications with multi-stage builds, security isolation, and streamlined local/prod docker compose workflows.",
    deliverables: [
      "Optimized Dockerfile Multi-Stage Builds",
      "Production-Ready Docker Compose Configurations",
      "Rootless Container Security Configuration",
      "Container Registry & Image Scanning",
      "Resource Limit & Health Check Policy"
    ],
    idealFor: "Development teams wanting reproducible build and deployment environments."
  },
  {
    id: "serv-4",
    title: "Web Server & Proxy Configuration (Nginx / Caddy)",
    category: "Networking & Performance",
    icon: "Globe",
    description: "High-performance reverse proxy setups, load balancing, caching layers, and automated SSL cert management with zero downtime.",
    deliverables: [
      "Nginx / Caddy High-Concurrency Tuning",
      "Automated SSL / TLS Renewal (Let's Encrypt / ACME)",
      "HTTP/2 & HTTP/3 Protocol Enablement",
      "Load Balancing & Health Check Rules",
      "Static Asset Compression (Gzip / Brotli)"
    ],
    idealFor: "Websites experiencing high traffic spikes or SSL/proxy misconfigurations."
  },
  {
    id: "serv-5",
    title: "Security & API Vulnerability Assessment",
    category: "Cyber Security",
    icon: "ShieldAlert",
    description: "In-depth security analysis of web applications, REST APIs, and network endpoints to identify vulnerabilities before attackers do.",
    deliverables: [
      "OWASP Top 10 Web Security Audit",
      "API Authentication & Authorization Checks",
      "SSL / Cipher Suite Health Inspection",
      "Detailed Executive Vulnerability Report",
      "Step-by-Step Remediation Assistance"
    ],
    idealFor: "SaaS products preparing for compliance or client security vetting."
  },
  {
    id: "serv-6",
    title: "CI/CD Pipeline Automation",
    category: "Automation & Workflow",
    icon: "Zap",
    description: "Building automated GitHub Actions or GitLab CI pipelines that run automated tests, build container images, and deploy safely to production.",
    deliverables: [
      "GitHub Actions / GitLab CI Configuration",
      "Automated Lint & Test Execution Stages",
      "Zero-Downtime Deployment Automation",
      "Secret & Credential Management (Vault / Secrets)",
      "Slack / Discord Deployment Notifications"
    ],
    idealFor: "Teams wanting fast, confident releases without manual deployment steps."
  },
  {
    id: "serv-7",
    title: "Network Architecture & VPN Solutions",
    category: "Networking",
    icon: "Network",
    description: "Configuring secure encrypted mesh networks, WireGuard / Tailscale site-to-site VPNs, and split-horizon DNS for distributed teams.",
    deliverables: [
      "WireGuard / OpenVPN Server Configuration",
      "Site-to-Site Encrypted Tunnel Setup",
      "Split-DNS & Private Subnet Routing",
      "Access Control List (ACL) Rules",
      "Mobile & Desktop Client Config Generation"
    ],
    idealFor: "Companies needing secure remote team access to internal resources."
  },
  {
    id: "serv-8",
    title: "Modern React & Full-Stack Web Development",
    category: "Frontend & Full Stack",
    icon: "Code2",
    description: "Crafting modern, fast, accessible React & Node web applications with clean architecture, responsive UI, and high conversion rate design.",
    deliverables: [
      "Single Page Applications (React / Vite)",
      "Pixel-Perfect Responsive Tailwind UI",
      "RESTful API & Database Integration",
      "Lighthouse Performance 95+ Score Guarantee",
      "Clean, Documented Codebase"
    ],
    idealFor: "Businesses requiring a premium web application built to top-tier standards."
  }
];

export const achievementsData = [
  {
    year: "2024",
    title: "Enterprise AWS Solutions Architect Certification",
    issuer: "Amazon Web Services",
    description: "Validated expertise in designing multi-tier, fault-tolerant, and auto-scaling cloud architectures."
  },
  {
    year: "2023",
    title: "Red Hat Certified System Administrator (RHCSA)",
    issuer: "Red Hat",
    description: "Demonstrated advanced Linux system administration, storage management, and security controls."
  },
  {
    year: "2022",
    title: "Certified Kubernetes Administrator (CKA)",
    issuer: "Cloud Native Computing Foundation (CNCF)",
    description: "Proven skill in Kubernetes cluster installation, networking, storage, and troubleshooting."
  },
  {
    year: "2021",
    title: "Top-Rated Freelance Infrastructure Specialist",
    issuer: "Client Industry Recognition",
    description: "Maintained 100% 5-star feedback across 30+ independent enterprise consulting engagements."
  }
];

export const hobbiesData = [
  {
    title: "Linux Homelab & Self-Hosting",
    icon: "Server",
    description: "Operating a dedicated rack of low-power servers running Proxmox VE, TrueNAS, and Docker container stacks for home automation and private cloud backups."
  },
  {
    title: "Cyber Security & CTF Challenges",
    icon: "Shield",
    description: "Participating in ethical hacking CTF competitions, analyzing packet captures, and testing network defense strategies in controlled lab environments."
  },
  {
    title: "Open Source Contribution",
    icon: "GitBranch",
    description: "Contributing patch fixes, documentation improvements, and shell utilities to developer tools and Linux system maintenance projects."
  },
  {
    title: "Hardware & Single-Board Computers",
    icon: "Cpu",
    description: "Tinkering with Raspberry Pi nodes, custom router hardware running OPNsense, and single-board cluster computing."
  },
  {
    title: "Android System Modding & Kernel Analysis",
    icon: "Smartphone",
    description: "Exploring custom AOSP Android builds, custom recovery compilation, and kernel memory management optimization."
  },
  {
    title: "Infrastructure Automation Experiments",
    icon: "Terminal",
    description: "Writing custom CLI scripts in Python and Go to automate recurring system admin tasks, SSL monitoring, and uptime reporting."
  }
];

export const clientTrustGuarantees = [
  {
    title: "Direct & Clear Communication",
    description: "No technical jargon confusion. Daily status updates, structured milestone check-ins, and direct access.",
    icon: "MessageSquare"
  },
  {
    title: "100% Code & Asset Ownership",
    description: "You own all code, repositories, Terraform state files, and credentials completely upon milestone completion.",
    icon: "Key"
  },
  {
    title: "On-Time & On-Budget Delivery",
    description: "Scope agreed upon upfront with transparent timelines and zero hidden surprise costs.",
    icon: "CheckCircle2"
  },
  {
    title: "Post-Launch SLA Guarantee",
    description: "Includes 30 days of complimentary post-deployment support and monitoring to ensure smooth operation.",
    icon: "ShieldCheck"
  }
];
