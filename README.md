# ASTRA | أسترا — بوابة استكشاف الفضاء

An Arabic (RTL) space-exploration website built with **React 18**, **React Router 6**, **Tailwind CSS 3** and **Vite 5**.
Web Programming 1 project — College of Computer Science.

## Team

| Name | Student ID | Role |
| --- | --- | --- |
| حمزة مصطفى حسن | 12503453 | UI/UX & Frontend Lead |
| عمرو بشار عامودي | 12543541 | Astronomy Data & Research |
| عمر احمد هزيم | 12325155 | Interaction & Scripting |
| اسلام بدر احسون | 12506348 | Responsive Design & QA |

## Running the project

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Pages (routes)

| Route | Page |
| --- | --- |
| `/sun` | The Sun — structure, fusion, space weather, importance for life |
| `/milky-way` | The Milky Way — galaxy map, Sagittarius A*, gallery, Milkomeda |
| `/about` | About the project, team, contact form, FAQ |
| `/` | Redirects to `/sun` |
| `*` | 404 page |

## Project structure

```
src/
├── main.jsx              # entry point (React root + BrowserRouter)
├── App.jsx               # route table
├── index.css             # Tailwind layers + custom effects (stars, glass, black hole…)
├── assets/               # images imported by components
├── data/                 # page content as plain JS arrays/objects
│   ├── site.js           #   navigation + footer links
│   ├── sun.jsx
│   ├── milkyWay.jsx
│   └── about.jsx         #   team members, FAQ, contact subjects…
├── components/
│   ├── Icons.jsx         # shared SVG icons
│   ├── layout/           # Header, Footer, FooterBar, PageLayout, ScrollToTop
│   ├── sun/              # Sun page sections
│   ├── milky-way/        # Milky Way page sections
│   └── about/            # About page sections (ContactForm, TeamSection…)
├── hooks/                # useDocumentTitle, useClickOutside, useInView
├── utils/                # validateContact (form validation)
└── pages/                # one component per route
```

### Design decisions

- **Content is separated from markup.** Repeated items (stats, layers, gallery, team, FAQ) live in `src/data/` and are rendered with `.map()`, so content can be edited without touching components.
- **One `PageLayout`** provides the header, star background and footer for every page.
- **State is local and simple**: `useState` for menus, the FAQ accordion and the contact form; a custom `useInView` hook animates the Milkomeda progress bar when it scrolls into view.
- **Accessibility**: semantic landmarks, `aria-expanded` on toggles, `aria-invalid` / `aria-describedby` on form errors, Escape/click-outside closes the planets menu, and animations respect `prefers-reduced-motion`.
- The contact form validates on the client only; there is no backend, so messages are not sent anywhere.

The original static HTML version of the site is kept in `legacy-html/` for reference.
