# Vasanthan P — Full Stack Developer Portfolio

A modern, interactive developer portfolio built with **React 19 + Vite 8 + Tailwind CSS v4 + Motion + React Router**.

## ✨ Key Features

- **Split-Curtain Boot Loader & Custom Cursor** (`PageLoader.jsx`, `CustomCursor.jsx`)
- **Floating Command-Dock Navbar** with scroll progress indicator, active section tracking, and Light/Dark theme toggle (`Navbar.jsx`)
- **Interactive Pendulum Lanyard ID Badge** with pointer drag physics, hover breeze nudge, starburst stickers, and color photo (`Lanyard.jsx`)
- **Editorial Project Showcase & Case Studies** with dedicated `/work/:slug` detail pages (`Projects.jsx`, `CaseStudy.jsx`)
- **Balanced About Bento** with engineering pillars, stats, and an interactive `vasanthan.ts` / `focus.json` code terminal (`About.jsx`)
- **Animated Technical Skills** featuring dual infinite marquee tickers, category filters, and icon-mapped skill pills (`Skills.jsx`)
- **Interactive Experience & Education Split View** with role inspector tabs and academic score progress bars (`Experience.jsx`)
- **Dedicated `/resume` Page** with downloadable PDF link (`ResumePage.jsx`)
- **Floating Ask AI Assistant** with glowing radar animation and quick Q&A drawer (`AskDrawer.jsx`)
- **Interactive Footer Mini-Game** (*Vasanthan's Bug Run* HTML5 `<canvas>` runner with `localStorage` high score) (`Footer.jsx`)
- **100% Responsive** across mobile, tablet, and desktop with SPA routing support (`vercel.json`)

## 🛠️ Tech Stack

- **Core:** React 19, Vite 8, React Router v7
- **Styling & Animation:** Tailwind CSS v4 (`@tailwindcss/vite`), Motion (`motion/react`), Lucide React
- **Typography:** Instrument Serif, Inter Tight, JetBrains Mono, Anton, Caveat

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run ESLint checks
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```text
├── public/                 # Static assets & profile photo
├── src/
│   ├── components/
│   │   ├── About.jsx       # Bio, engineering pillars & interactive code terminal
│   │   ├── AskDrawer.jsx   # Floating glowing Ask AI button & Q&A drawer
│   │   ├── CaseStudy.jsx   # Dedicated /work/:slug project case study page
│   │   ├── Contact.jsx     # Availability pill, copy-email & social links
│   │   ├── CustomCursor.jsx# Contextual pointer-following cursor
│   │   ├── Experience.jsx  # Split-view work experience & education track
│   │   ├── Footer.jsx      # Footer strip & Bug Run canvas mini-game
│   │   ├── Hero.jsx        # Editorial hero & typing role intro
│   │   ├── Icons.jsx       # Brand SVG icons (GitHub, LinkedIn, etc.)
│   │   ├── Lanyard.jsx     # Draggable pendulum ID badge
│   │   ├── Navbar.jsx      # Scroll-tracking floating dock & progress bar
│   │   ├── PageLoader.jsx  # Split-curtain boot counter loader
│   │   ├── Projects.jsx    # Alternating editorial project cards
│   │   ├── ResumePage.jsx  # Dedicated /resume view
│   │   └── Skills.jsx      # Dual marquee & icon-mapped bento skill matrix
│   ├── data/
│   │   └── portfolio.js    # Centralized portfolio data (skills, projects, timeline, FAQ)
│   ├── hooks/
│   │   └── usePortfolio.js # Custom hooks (useTyping, useReveal, useScrolled)
│   ├── App.jsx             # Router & root layout
│   ├── index.css           # Theme tokens, dot-grid background & utilities
│   └── main.jsx            # App entry point
├── index.html              # Google Fonts & metadata
├── package.json
└── vercel.json             # SPA route rewrites for Vercel
```

## ✏️ Customization

Edit [src/data/portfolio.js](src/data/portfolio.js) to update your skills, projects, experience, education, contact links, and Ask AI FAQ responses.
