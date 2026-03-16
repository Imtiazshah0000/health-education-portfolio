# PHR: 002-project-focused-portfolio-refactor

---
ID: 002
TITLE: Refactor Portfolio to Project-Focused Showcase
STAGE: green
DATE_ISO: 2026-03-16
SURFACE: agent
MODEL: gemini-2.0-pro-exp
FEATURE: none
BRANCH: main
USER: syedm
COMMAND: project-focused-refactor
LABELS: ["portfolio", "refactor", "project-focused", "clean-code"]
LINKS:
  SPEC: null
  TICKET: null
  ADR: null
  PR: null
---

### PROMPT
Generate a clean, high-level Health & Education portfolio website with the following requirements:

1. **Hero Section**:
   - Full-screen animated background with floating health & education icons.
   - Typing text effect with general welcome message (no personal name or intro).
   - Call-to-action button linking directly to Projects section.

2. **Projects Section Only**:
   - Showcase 6 projects with:
     - Image placeholders
     - Title
     - Short description
     - Technologies used
     - Hover overlay animations
   - No skill or personal intro section.

3. **Contact Section**:
   - Responsive contact form (Name, Email, Message)
   - Social links (LinkedIn, GitHub, Email)
   - Smooth scroll navigation

4. **Theme & Animations**:
   - Fully functional Light/Dark mode toggle with localStorage persistence
   - Scroll-triggered reveal animations
   - Floating background icons
   - Hover transitions on project cards
   - Smooth scrolling and sticky navigation

5. **Responsive Design**:
   - Mobile-first
   - Fully responsive on desktop, tablet, and mobile

6. **Code Quality**:
   - Clean, semantic, modern HTML, CSS, and vanilla JavaScript
   - Well-organized folder structure ready for deployment

7. **README.md**:
   - Professional documentation
   - Step-by-step deployment instructions for Vercel and GitHub Pages
   - Folder structure and customization instructions
   - License statement

8. **Folder & Files**:
   - `index.html`
   - `style.css`
   - `script.js`
   - `assets/` (images/icons)
   - `README.md`

Generate a **fully functional, project-focused portfolio** that is immediately openable in a browser and ready for live deployment.

### RESPONSE
I have refactored the portfolio into a project-focused showcase. The "About" and "Skills" sections have been removed to prioritize the project grid. The hero section now features a general welcome message with a typing effect, and the contact section remains for engagement. All animations, including the background floating icons and theme toggle, have been preserved and optimized for this new structure.

### OUTCOME
- `index.html` updated to focus on Hero, Projects, and Contact sections.
- `style.css` cleaned up to remove unused section styles.
- `script.js` optimized to remove counter and skill bar logic.
- `README.md` updated to reflect the project-focused design.

### EVALUATION
- [X] Removed About and Skills sections.
- [X] Updated Hero with general welcome message.
- [X] Maintained 6-project grid with hover effects.
- [X] Preserved Dark/Light mode and background animations.
- [X] Verified responsive behavior.
