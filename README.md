# Towson University Cyber Clinic — Documentation Site

A comprehensive, production-ready documentation hub for the Towson University Cyber Clinic SOC. Built with Next.js 14 and IBM Carbon Design System.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![Carbon](https://img.shields.io/badge/Carbon-Design%20System-0f62fe?logo=ibm)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- 30 fully built documentation pages across 8 sections
- Incident response playbooks (IR, Malware Analysis, Phishing Response)
- Splunk detection queries, Nessus, Wireshark, and Autopsy guides
- Searchable glossary (44 terms) and collapsible FAQ (20 questions)
- Dark / light theme toggle
- Sidebar navigation, breadcrumbs, and auto-generated table of contents
- Step-by-step guides with checklists and code blocks with copy button
- Fully responsive (mobile-friendly)

## Pages

| Section | Pages |
|---------|-------|
| Getting Started | Overview, Environment Setup, First Steps |
| Clinic Operations | Overview, Daily Procedures, Weekly Tasks |
| Security Procedures | Overview, Policies, Best Practices |
| IR Playbooks | Overview, Incident Response, Malware Analysis, Phishing Response |
| Tools & Resources | Overview, Wireshark, Splunk, Nessus, Autopsy |
| Team Guidelines | Overview, Roles & Responsibilities, Contact Directory |
| Training Materials | Overview, Module 1: Fundamentals, Module 2: Threat Analysis, Module 3: Forensics |
| Reference | Glossary, FAQ |

## Tech Stack

- **Framework**: Next.js 14 (React 18)
- **UI**: IBM Carbon Design System (`@carbon/react`)
- **Icons**: `@carbon/icons-react`
- **Styling**: Carbon SCSS + custom Towson brand tokens
- **Content**: MDX-ready (`next-mdx-remote`, `gray-matter`)
- **Code highlighting**: `rehype-highlight` + `highlight.js`

## Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- npm v9 or higher

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/cyber-clinic-docs.git
cd cyber-clinic-docs
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production

```bash
npm run build
npm start
```

## Deployment

### Vercel (recommended — free)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Click **Deploy** — no configuration needed

### Other platforms

This is a standard Next.js app and can be deployed to any platform that supports Node.js (Netlify, Railway, Render, AWS, etc.).

```bash
npm run build   # Creates optimized production build
npm start       # Starts production server on port 3000
```

## Project Structure

```
cyber-clinic-docs/
├── src/
│   ├── components/
│   │   ├── Layout/          # Header, Sidebar, TOC, Breadcrumbs
│   │   ├── MDX/             # Callout, CodeBlock, StepGuide, Checklist
│   │   └── Search/          # SearchModal (Ctrl+K)
│   ├── lib/
│   │   ├── mdx.js           # MDX content loading utilities
│   │   └── navigation.js    # Site navigation config & breadcrumb logic
│   ├── pages/               # All 30 pages (Next.js file-based routing)
│   └── styles/
│       └── globals.css      # Carbon overrides + Towson brand tokens
├── content/                 # MDX files directory (extend with .mdx files)
├── public/                  # Static assets
└── package.json
```

## Customization

### Brand colors
Edit the CSS variables in `src/styles/globals.css`:
```css
:root {
  --tu-gold: #d4a017;   /* Towson University gold */
}
```

### Navigation
Add or remove sections in `src/lib/navigation.js`.

### Adding a new page
1. Create `src/pages/section/page-name.js`
2. Add it to the `items` array in `src/lib/navigation.js`

## License

MIT — free to use and adapt for educational and non-commercial purposes.

---

*Towson University Cyber Clinic · Academic Year 2025–2026*
