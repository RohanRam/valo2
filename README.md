# Rohan Ram — Valorant Portfolio (React)

A Valorant-themed 3D frontend developer portfolio built with **React + Vite + GSAP**.

## Stack
- **React 18** — component architecture
- **Vite 5** — lightning-fast dev server & build
- **GSAP 3 + ScrollTrigger** — all animations, smooth scroll, parallax
- **CSS Custom Properties** — Valorant design tokens

## Project Structure

```
src/
├── components/
│   ├── Cursor.jsx      # Crosshair cursor
│   ├── Loader.jsx      # Boot screen
│   ├── Navbar.jsx      # Fixed nav with scroll hide/show
│   ├── Hero.jsx        # Hero section with 3D agent card
│   ├── About.jsx       # About + animated counters
│   ├── Skills.jsx      # Skill cards + bar animations
│   ├── Projects.jsx    # Project cards with 3D tilt
│   ├── Contact.jsx     # Contact links + magnetic hover
│   ├── Divider.jsx     # Animated red divider
│   └── Footer.jsx
├── App.jsx             # Root — smooth scroll + layout
├── index.css           # All styles (Valorant design system)
└── main.jsx            # ReactDOM entry
```


## Customisation

**Personal info** — update in each component:
- `Hero.jsx` — your name, tagline, description
- `About.jsx` — bio text and stats (years, projects, etc.)
- `Skills.jsx` — your actual skills and proficiency levels
- `Projects.jsx` — your real projects with links
- `Contact.jsx` — your email, GitHub, LinkedIn, resume link

**Design tokens** — all colours live in `index.css` `:root`:
```css
--red: #ff4655;       /* Valorant red */
--dark: #0f1923;      /* Main background */
--off-white: #ece8e1; /* Primary text */
```

![App Output](Hero.png)

