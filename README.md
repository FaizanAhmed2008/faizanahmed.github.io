# 🚀 Faizan Ahmed — Linux, DevOps & Cloud Security Portfolio

[![Live Portfolio Website](https://img.shields.io/badge/Live_Site-faizanahmed2008.github.io%2FTech--Portfolio-blue?style=for-the-badge&logo=googlechrome)](https://faizanahmed2008.github.io/Tech-Portfolio/)
[![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Vite%20%7C%20Tailwind%20CSS-00D8FF?style=for-the-badge&logo=react)](https://faizanahmed2008.github.io/Tech-Portfolio/)
[![Deployment](https://img.shields.io/badge/Deploy-GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions)](https://github.com/FaizanAhmed2008/Tech-Portfolio/actions)

A client-focused personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Designed with dark mode aesthetics (`#09090B` obsidian theme), smooth scroll interactions, and clear technical showcases for Linux Administration, DevOps, Cloud Engineering, and Application Security.

🌐 **Live Demo:** [faizanahmed2008.github.io/Tech-Portfolio/](https://faizanahmed2008.github.io/Tech-Portfolio/)

---

## ✨ Key Features

- **⚡ High Performance:** Instant page loads powered by Vite 5 and React 18.
- **🎨 Dark Mode UI:** Dark-mode aesthetic inspired by Linear, Apple, and Framer design standards.
- **📂 Real Hands-On Showcase:** Highlights real-world projects (*Linux Home Server*, *Docker Multi-Stack*, *AWS Cloud Setup*, *Kubernetes 3-Tier App*, *Python & Bash Automation*, *API Security Labs*).
- **📄 Executive Resume Downloader:** Direct download link for `Faizan_Ahmed_Resume.pdf`.
- **📜 Integrated Certificates:** PDF certificate viewer for API Security certifications.
- **📱 100% Mobile Responsive:** Fluid scaling across all mobile, tablet, and desktop viewports.
- **🚀 Automated Deployment:** GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and publishes automatically on every `git push`.

---

## 🛠️ Tech Stack

- **Frontend Core:** React 18, JavaScript (ES6+)
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS, Vanilla CSS Design Tokens
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Hosting & CI/CD:** GitHub Pages + GitHub Actions

---

## 📁 Project Structure

```text
faizanahmed.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions auto-deploy pipeline
├── public/
│   └── assets/
│       ├── certificates/       # PDF certificates (API Security, etc.)
│       ├── images/             # Image assets (Wobbuffet, badges)
│       └── resume/             # Executive Resume PDF (Faizan_Ahmed_Resume.pdf)
├── src/
│   ├── assets/                 # Shared images and local graphics
│   ├── components/             # React section & modal components
│   │   ├── Navbar.jsx          # Header navigation
│   │   ├── Hero.jsx            # Hero banner & download actions
│   │   ├── About.jsx           # Bio & core background
│   │   ├── Experience.jsx      # Core expertise specialization
│   │   ├── Skills.jsx          # Interactive skill matrix & tech stack
│   │   ├── Projects.jsx        # Project cards & GitHub repository links
│   │   ├── ProjectModal.jsx    # Project deep-dive details modal
│   │   ├── Services.jsx        # Freelance services offered
│   │   ├── Achievements.jsx    # Technical growth milestones
│   │   ├── WhyWorkWithMe.jsx   # Value proposition pillars
│   │   ├── Hobbies.jsx         # Technical interests & hobbies
│   │   ├── Contact.jsx         # Contact links & copy email action
│   │   ├── Footer.jsx          # Bottom bar
│   │   ├── HireModal.jsx       # Scope builder & inquiry modal
│   │   └── ResumeModal.jsx     # Executive resume print modal
│   ├── data/
│   │   └── portfolioData.js    # Single source of truth for portfolio data
│   ├── App.jsx                 # Root application component
│   ├── index.css               # Global Tailwind CSS directives & tokens
│   └── main.jsx                # React DOM entry point
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🚀 Quick Start (Local Development)

To run this website locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/FaizanAhmed2008/Tech-Portfolio.git
   cd Tech-Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start local dev server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📬 Contact & Links

- **Email:** [forfaizanahmed@gmail.com](mailto:forfaizanahmed@gmail.com)
- **GitHub:** [github.com/FaizanAhmed2008](https://github.com/FaizanAhmed2008)
- **LinkedIn:** [linkedin.com/in/faizan-ahmed-1b588331b/](https://www.linkedin.com/in/faizan-ahmed-1b588331b/)
