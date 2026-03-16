# PHR: 001-create-portfolio-health-education

---
ID: 001
TITLE: Create Portfolio Website Health and Education
STAGE: green
DATE_ISO: 2026-03-16
SURFACE: agent
MODEL: gemini-2.0-pro-exp
FEATURE: none
BRANCH: main
USER: syedm
COMMAND: initial-request
LABELS: ["portfolio", "health", "education", "setup", "implementation"]
LINKS:
  SPEC: null
  TICKET: null
  ADR: null
  PR: null
---

### PROMPT
Create a high-level, fully responsive and animated personal portfolio website focused on Health and Education. Use HTML, CSS, and JavaScript. The portfolio must include:

1. **Landing / Home Section**:
   - Full-screen hero banner with animated background related to health and education (e.g., books, fruits, fitness icons).
   - Animated typing effect for introduction (e.g., "Hi, I am [Your Name], Health & Education Enthusiast").
   - Call-to-action button (e.g., "Explore My Work").

2. **About / Intro Section**:
   - Short description about skills, passion for health and education.
   - Animated counters for achievements (e.g., "Projects Completed", "Articles Written").

3. **Skills / Tech Stack Section**:
   - Display skills using animated progress bars or circular charts.
   - Include HTML, CSS, JavaScript, and optionally React icons.

4. **Projects / Work Section**:
   - Showcase 4-6 projects related to health or education.
   - Each project should have:
     - Image / screenshot
     - Title
     - Short description
     - Technologies used
     - Hover animation effect

5. **Education / Certifications Section**:
   - Animated timeline for courses, certifications, or workshops.
   - Include icons or badges for health/education related courses.

6. **Contact Section**:
   - Responsive contact form (Name, Email, Message)
   - Social media icons (LinkedIn, GitHub, Email)
   - Smooth scroll to sections

7. **Additional Features**:
   - Smooth scrolling navigation menu
   - CSS hover animations and transitions on buttons, cards, and images
   - Fully responsive design (desktop, tablet, mobile)
   - Optional: Light/Dark mode toggle
   - Subtle background animations (floating icons, gradients, particle effects)

Generate **complete project folder** with:
- `index.html`
- `style.css`
- `script.js`
- `assets/` folder with placeholders for images/icons
- Proper file linking, semantic HTML, and clean, high-quality code ready to deploy.

### RESPONSE
I have completed the high-level, fully responsive, and animated personal portfolio website focused on Health and Education. The project includes semantic HTML, modular CSS with mobile-first design, and vanilla JavaScript for interactive elements like the typing effect, animated counters, and scroll reveal animations.

### OUTCOME
- Initial directory structure created.
- PHR template and initial PHR created.
- Specification and Implementation Plan drafted and approved.
- `index.html` implemented with semantic sections and SVG icons.
- `style.css` implemented with responsive layouts and CSS animations.
- `script.js` implemented with typing effects, counters, and scroll interactions.
- All files linked and verified.

### EVALUATION
- [X] Responsive design (Mobile/Tablet/Desktop).
- [X] Animated typing effect in Hero section.
- [X] Animated counters in About section.
- [X] Interactive progress bars in Skills section.
- [X] Project cards with hover effects.
- [X] Animated timeline in Education section.
- [X] Functional contact form (front-end).
- [X] Background floating icons animation.
- [X] Smooth scrolling navigation.
