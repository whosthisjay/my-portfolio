# Jay Parmar — IntelliJ IDEA Developer Portfolio

An interactive developer portfolio designed to look and feel like **IntelliJ IDEA (New UI)**, built for **Jay Parmar** — Java Backend & Full Stack Developer.

**Live Site:** [https://jayparmar-dev.netlify.app/](https://jayparmar-dev.netlify.app/)

## Features
- **Authentic IntelliJ IDEA New UI** — Dark (default) & Light themes, Maven/Spring Boot package tree, multi-tab editor, breadcrumbs, live Structure outline, and syntax highlighting.
- **Interactive Code Navigation** — Click any file in the Project Explorer or underlined class references (`XomicInfotech`, `HsvpEAuctionPortal`, `IdbiAuctionTenderPlatform`, `TechnicalStack`, `ContactController`) to inspect modules.
- **Search Everywhere (`⇧⇧` / `⌘K` / `Ctrl+K`)** — Fuzzy search across files, skills, and IDE actions.
- **Animated Spring Boot Run Console (`▶ Run`)** — Boots a simulated `PortfolioApplication` context with startup logs.
- **Built-in Terminal** — Try commands like `help`, `whoami`, `skills`, `experience`, `projects`, `education`, `contact`, `resume`, `ls`, `open <file>`, `java -version`, and `mvn`.
- **Architecture Overviews** — Visual flow diagrams for the HSVP e-Auction Portal and IDBI e-Auction & e-Tender Platform.
- **Interactive Contact HTTP Client** — Copy email/phone, open LinkedIn/GitHub, and validate/prepare messages via a simulated `ContactController` REST panel.
- **Recruiter-Friendly Resume & One-Click PDF** — Formatted `README.md` preview, print layout, and direct `Jay_Parmar_Resume.pdf` download.
- **Zero Build Step** — Pure HTML, CSS, and Vanilla JavaScript; deploys directly to GitHub Pages, Vercel, or Netlify.

## Tech Stack
- **HTML5** — Semantic IDE shell, modals, and accessible controls
- **CSS3** — IntelliJ New UI Dark & Light themes via CSS variables, Grid/Flexbox, responsive mobile drawer, and `@media print` resume styling
- **Vanilla JavaScript (ES6+)** — Interactive tabs, package tree, single-pass syntax highlighter, Search Everywhere (`⇧⇧` / `⌘K`), animated Spring Boot console, built-in CLI terminal, HTTP Client simulator, and `localStorage` theme persistence
- **Fonts & Icons** — JetBrains Mono, Inter (Google Fonts), and inline SVG icons

## Project Structure
```text
.
├── index.html                   # IntelliJ IDEA shell markup
├── styles.css                   # New UI Dark & Light themes, layout & print styles
├── data.js                      # Profile, experience, projects, skills & virtual IDE files
├── app.js                       # IDE interaction engine
├── README.md                    # Project documentation
├── .gitignore                   # Git ignore rules
└── assets/
    ├── jay-parmar-avatar.png    # White-background centered portrait
    └── Jay_Parmar_Resume.pdf    # One-click downloadable resume PDF
```

## Run Locally
Open `index.html` directly in a browser, or serve locally:

```bash
python3 -m http.server 8765
```

Then visit `http://localhost:8765`.

## Customize
All profile data, experience, projects, skills, and virtual IDE files live in [`data.js`](data.js). Replace `assets/Jay_Parmar_Resume.pdf` or `assets/jay-parmar-avatar.png` to update the downloadable resume or portrait.

## Deploy
Works out of the box with zero build configuration on:
- **GitHub Pages** — Push to a repository and enable Pages on the `main` branch (`/` root)
- **Vercel / Netlify** — Import the repository as a static site

## Contact
- **Email:** [pjay24982@gmail.com](mailto:pjay24982@gmail.com)
- **LinkedIn:** [linkedin.com/in/whosthisjay](https://linkedin.com/in/whosthisjay)
- **GitHub:** [github.com/whosthisjay](https://github.com/whosthisjay)
