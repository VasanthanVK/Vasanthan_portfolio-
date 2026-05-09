# Vasanthan Kumar — Portfolio

A modern full-stack developer portfolio built with **React.js + Vite + Tailwind CSS**.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Sticky nav with dark/light toggle
│   ├── Hero.jsx         # Hero section with typing animation
│   ├── About.jsx        # About me section
│   ├── Skills.jsx       # Technical skills grid
│   ├── Projects.jsx     # Project cards
│   ├── Experience.jsx   # Timeline (work + education)
│   ├── Contact.jsx      # Contact cards & CTA
│   ├── Footer.jsx       # Footer with social links
│   ├── Icons.jsx        # SVG icon components
│   └── SectionLabel.jsx # Reusable section label
├── data/
│   └── portfolio.js     # ← Edit your content here!
├── hooks/
│   └── usePortfolio.js  # Custom hooks (typing, reveal, scroll)
├── App.jsx
├── main.jsx
└── index.css            # Global styles & animations
```

## ✏️ Customisation

All your content lives in `src/data/portfolio.js`:
- Update your name, roles, skills, projects, timeline, contact links
- Add your real photo: replace the avatar in `Hero.jsx`
- Add your CV: update the `href="#"` in `Hero.jsx` Download CV button

## 🎨 Features
- ⚛️ React.js + Vite
- 🎨 Tailwind CSS v4
- 🌙 Dark / Light mode
- ✍️ Typing animation
- 📜 Scroll-reveal animations
- 📱 Fully responsive (mobile + desktop)
- ⚡ Smooth hover effects throughout
