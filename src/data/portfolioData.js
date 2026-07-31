export const personalInfo = {
  name: "Faizan Ahmed",
  headline: "Linux • DevOps • Cloud • Security Engineer",
  tagline: "Helping businesses deploy, secure and scale reliable cloud infrastructure with modern DevOps practices.",
  bio: "Computer Science student & Cyber Security enthusiast passionate about Linux, DevOps, and Cloud Engineering. I enjoy building secure infrastructure, deployment pipelines, and continuously learning by building real-world projects.",
  freelancePitch: "Open to working on Cloud, DevOps, Linux Administration, Deployment and Security related freelance projects.",
  location: "Remote / Available Worldwide",
  availability: "Available for Freelance & Projects",
  status: "Open for Opportunities",
  email: "faizanahmed.dev@gmail.com",
  github: "https://github.com/faizanahmed",
  linkedin: "https://linkedin.com/in/faizanahmed",
  wobbuffetImgPath: "/assets/images/wobbuffet.png"
};

export const trustCards = [
  { title: "Linux Focused", description: "Deep kernel & system administration expertise." },
  { title: "Cloud Infrastructure", description: "AWS & scalable cloud architecture design." },
  { title: "DevOps Workflows", description: "CI/CD pipelines & automated build systems." },
  { title: "Security First", description: "Server hardening & zero-trust defaults." },
  { title: "Docker & Kubernetes", description: "Containerization & microservice orchestration." },
  { title: "AWS Deployment", description: "EC2, S3, IAM, Route53, and CloudWatch setup." },
  { title: "Zero Downtime Deployments", description: "Rolling rollouts & high availability." },
  { title: "Automation Ready", description: "Python & Bash scripting for zero manual steps." }
];

export const coreExpertise = [
  {
    title: "Linux Administration",
    description: "System administration, kernel tuning, package management, and service management on Ubuntu, Debian, and CentOS."
  },
  {
    title: "Docker & Containers",
    description: "Multi-stage builds, container isolation, environment variable management, and Docker Compose orchestration."
  },
  {
    title: "Kubernetes",
    description: "Cluster configuration, deployments, ingress controllers, persistent volumes, rolling updates, and health checks."
  },
  {
    title: "AWS Cloud",
    description: "Provisioning EC2 instances, S3 storage buckets, IAM security policies, Route53 DNS, and CloudWatch monitoring."
  },
  {
    title: "Cloud Infrastructure",
    description: "Architecting scalable cloud networks, VPC subnets, security groups, and automated resource scaling."
  },
  {
    title: "CI/CD Pipelines",
    description: "Automating testing, container building, and deployment workflows using GitHub Actions and GitLab CI."
  },
  {
    title: "Infrastructure Security",
    description: "Implementing defense-in-depth, network firewalls, vulnerability assessments, and secure access controls."
  },
  {
    title: "Server Hardening",
    description: "SSH hardening, UFW firewall rules, Fail2Ban intrusion prevention, user permission audits, and system updates."
  },
  {
    title: "Reverse Proxy & Nginx",
    description: "Configuring Nginx and Apache reverse proxies, load balancing, SSL/TLS certificate installation, and HTTP/HTTPS routing."
  },
  {
    title: "Networking",
    description: "Configuring TCP/IP networks, DNS records, SSH tunnels, SSL/TLS encryption, and troubleshooting packet routes."
  },
  {
    title: "Python Automation",
    description: "Writing custom Python scripts for server management, log parsing, system backups, and automated health checks."
  },
  {
    title: "Deployment Automation",
    description: "Zero-downtime application deployments, environment configuration, rolling rollouts, and disaster recovery."
  },
  {
    title: "API Security",
    description: "Securing REST API endpoints, enforcing authentication tokens, rate limiting, and checking OWASP Top 10 risks."
  },
  {
    title: "Monitoring & Logging",
    description: "Setting up automated health metrics, system log cleanup, uptime monitoring, and instant alert notifications."
  }
];

export const skillsData = [
  {
    category: "Operating Systems",
    items: ["Linux", "Ubuntu", "Debian", "CentOS"]
  },
  {
    category: "Cloud",
    items: ["AWS", "EC2", "IAM", "S3", "Route53", "CloudWatch", "Docker", "Docker Compose", "Kubernetes"]
  },
  {
    category: "DevOps",
    items: ["Docker", "Kubernetes", "CI/CD", "Git", "GitHub", "GitLab", "Nginx", "Apache"]
  },
  {
    category: "Development",
    items: ["Python", "HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS", "Node.js", "MongoDB", "C", "C++", "Bash"]
  },
  {
    category: "Networking",
    items: ["TCP/IP", "DNS", "HTTP", "HTTPS", "SSH", "SSL", "TLS", "Firewall", "Reverse Proxy", "Troubleshooting"]
  },
  {
    category: "Security",
    items: ["Linux", "Burp Suite", "Wireshark", "Nmap", "Nikto", "Metasploit", "OSINT", "OWASP Top 10", "API Security", "Postman", "Server Hardening"]
  },
  {
    category: "Tools",
    items: ["VS Code", "Neovim", "Git", "GitHub", "GitLab", "Docker Desktop", "Postman"]
  }
];

export const showcaseProjects = [
  {
    id: "proj-1",
    title: "Production Ready 3-Tier Application Deployment on Kubernetes",
    overview: "A highly resilient 3-tier microservice architecture deployed on a Kubernetes cluster with automated zero-downtime rolling updates.",
    problem: "Applications required high availability, load balancing, persistent data storage, and zero-downtime deployments during updates.",
    solution: "Designed a production-ready Kubernetes setup utilizing Ingress Nginx for routing, PVCs for data persistence, readiness/liveness probes for health checks, and automated rolling rollouts.",
    techStack: ["Docker", "Kubernetes", "Ingress", "Nginx", "Persistent Volumes", "Load Balancer", "Rolling Updates", "Zero Downtime Deployment", "Health Checks", "Monitoring"],
    keyFeatures: [
      "Zero-downtime rolling updates & automated rollbacks",
      "Nginx Ingress controller with Load Balancer integration",
      "Persistent Volume Claims (PVC) for database storage",
      "Configured Liveness & Readiness health probes",
      "Integrated metrics monitoring and logging"
    ]
  },
  {
    id: "proj-2",
    title: "Secure AWS Infrastructure Setup",
    overview: "Production cloud environment built on Amazon Web Services adhering to AWS Well-Architected security standards.",
    problem: "Cloud resources were vulnerable to open port scans, lacked centralized IAM policy controls, and missed automated cloud backups.",
    solution: "Provisioned an isolated VPC with private/public subnets, strict Security Groups, IAM least-privilege policies, Route53 DNS management, SSH hardening, and CloudWatch automated alerts.",
    techStack: ["EC2", "IAM", "S3", "VPC", "Security Groups", "Route53", "CloudWatch", "SSH Hardening", "Automatic Backup"],
    keyFeatures: [
      "VPC network isolation with custom Security Group rules",
      "IAM Role-based access control (RBAC)",
      "Automated S3 bucket backups & lifecycle policies",
      "CloudWatch alarm metrics & resource monitoring",
      "SSH key authentication & port 22 security hardening"
    ]
  },
  {
    id: "proj-3",
    title: "Dockerized Application Deployment Platform",
    overview: "Containerized application runtime stack managed via Docker Compose with automated SSL termination and reverse proxy routing.",
    problem: "Inconsistent developer environments, complex manual dependency setups, and unencrypted HTTP production web traffic.",
    solution: "Architected multi-stage Docker builds, orchestrating multi-container web & database services behind an Nginx reverse proxy with automated Let's Encrypt SSL/HTTPS certificates.",
    techStack: ["Docker", "Docker Compose", "Reverse Proxy", "SSL", "HTTPS", "Automatic Deployment", "Environment Variables"],
    keyFeatures: [
      "Lightweight multi-stage Docker builds",
      "Docker Compose environment variable isolation",
      "Nginx Reverse Proxy with automatic HTTPS redirect",
      "Automated SSL/TLS certificate provisioning",
      "One-command deployment and service restart policies"
    ]
  },
  {
    id: "proj-4",
    title: "Linux Server Hardening & Defense Baseline",
    overview: "Comprehensive security baseline implementation for Ubuntu & Debian Linux server environments.",
    problem: "Exposed Linux servers vulnerable to brute-force SSH attacks, unpatched kernel packages, and open unmonitored ports.",
    solution: "Hardened Linux OS by configuring SSH key-only access, UFW firewall filters, Fail2Ban brute-force intrusion prevention, strict user sudo privileges, and automated security patch cron tasks.",
    techStack: ["Linux", "SSH Security", "Firewall", "UFW", "User Management", "Monitoring", "Fail2Ban", "System Updates"],
    keyFeatures: [
      "SSH password authentication disabled & key enforcement",
      "UFW restrictive firewall rules (ports 80, 443, custom SSH)",
      "Fail2Ban automated IP banning for failed auth attempts",
      "Privilege escalation control & sudoer access audit",
      "Automated security updates & system log monitoring"
    ]
  },
  {
    id: "proj-5",
    title: "Python Infrastructure Automation Toolkit",
    overview: "Suite of custom Python & Bash scripts for automated server maintenance, log rotation, and real-time health checks.",
    problem: "Manual repetitive sysadmin tasks consumed valuable developer time and led to disk space exhaustion from uncleaned logs.",
    solution: "Built a Python automation suite that executes scheduled database backups, rotates/cleans application logs, monitors CPU/RAM thresholds, and alerts administrators instantly.",
    techStack: ["Python", "Bash", "Server Automation", "Backup Automation", "Deployment Scripts", "Monitoring Scripts", "Log Cleanup", "Health Checks"],
    keyFeatures: [
      "Automated scheduled server & database backup scripts",
      "System resource threshold alerts (CPU, Memory, Disk)",
      "Log cleanup & rotation to prevent disk space exhaustion",
      "One-click zero-downtime deployment execution scripts",
      "HTTP/HTTPS uptime checking and status notifications"
    ]
  }
];

export const servicesOffered = [
  "Linux Server Setup",
  "Cloud Infrastructure Setup",
  "AWS Deployment",
  "Docker Containerization",
  "Kubernetes Deployment",
  "CI/CD Pipeline Setup",
  "Nginx Configuration",
  "Apache Configuration",
  "Reverse Proxy",
  "SSL Installation",
  "Domain Configuration",
  "DNS Management",
  "Python Automation",
  "Deployment Automation",
  "Server Hardening",
  "API Security Assessment",
  "Infrastructure Security",
  "3-Tier Application Deployment",
  "Zero Downtime Deployment",
  "Performance Optimization",
  "Monitoring & Logging",
  "Server Migration"
];

export const achievementsTrajectory = [
  {
    title: "Active Technical Event Participant",
    description: "Engaging in tech workshops, hackathons, and Linux user group community meetups."
  },
  {
    title: "Continuous DevOps & Cloud Learning",
    description: "Deep-diving daily into cloud-native architectures, container networking, and IaC tools."
  },
  {
    title: "Real-World Hands-On Projects",
    description: "Architecting and deploying production-style Kubernetes, AWS, and Docker showcases."
  },
  {
    title: "Maintaining Open Source GitHub Repositories",
    description: "Publishing clean automation scripts, infrastructure configs, and detailed technical guides."
  },
  {
    title: "Sharing Detailed Learning Notes",
    description: "Documenting troubleshooting procedures, Linux admin tips, and cloud security cheat sheets."
  },
  {
    title: "Daily Linux System Practice",
    description: "Managing custom Linux environments, kernel tweaks, shell scripting, and service tuning."
  },
  {
    title: "Kubernetes & Orchestration Exploration",
    description: "Mastering cluster management, ingress routing, persistent storage, and helm charts."
  },
  {
    title: "Infrastructure Automation Mastery",
    description: "Automating cloud deployments, server provisioning, and security hardening pipelines."
  }
];

export const hobbiesList = [
  "Linux",
  "Self Hosting",
  "Cyber Security",
  "Open Source",
  "Automation",
  "Hardware Troubleshooting",
  "Android Modding",
  "Cooking",
  "Gaming",
  "Pokémon",
  "Learning New Technologies"
];

export const techStackIcons = [
  "Linux",
  "Docker",
  "Kubernetes",
  "AWS",
  "Python",
  "Git",
  "GitHub",
  "GitLab",
  "Nginx",
  "Apache",
  "HTML",
  "CSS",
  "JavaScript",
  "Tailwind CSS",
  "Bootstrap",
  "Node.js",
  "MongoDB",
  "Bash",
  "Postman",
  "Burp Suite",
  "Wireshark",
  "Nmap"
];

export const whyWorkWithMe = [
  {
    title: "Security-First Mindset",
    description: "Every server, cloud resource, and API endpoint is built with defense-in-depth, encrypted traffic, and strict firewall rules from Day 1."
  },
  {
    title: "Reliable & Transparent Communication",
    description: "Clear milestone check-ins, zero technical jargon ambiguity, and prompt responses so you always know project status."
  },
  {
    title: "Modern DevOps Practices",
    description: "Leveraging containerization, automated CI/CD pipelines, and zero-downtime rollouts for high release confidence."
  },
  {
    title: "Automation Focused",
    description: "Eliminating manual, error-prone sysadmin steps through robust Python and Bash automation scripts."
  },
  {
    title: "Scalable Infrastructure",
    description: "Designing AWS and Kubernetes environments built to handle traffic spikes smoothly without performance bottlenecks."
  },
  {
    title: "Clean Documentation",
    description: "Exhaustive setup guides, architecture diagrams, and clear handoffs so your team is never left guessing."
  },
  {
    title: "Production-Ready Deployments",
    description: "Thorough testing, health check probes, monitoring alarms, and backup strategies before any code goes live."
  }
];
