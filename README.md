# 🇩🇪 German Learning Platform

A multi-page static website for learning German — designed for Arabic and English speakers.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Home / Landing page |
| `pages/dashboard.html` | User dashboard with progress & leaderboard |
| `pages/grammar.html` | Grammar topics overview |
| `pages/vocabulary.html` | Vocabulary flashcards (EN/AR → DE) |
| `pages/quizzes.html` | Interactive multiple-choice quizzes |
| `pages/admin.html` | Admin CMS — add & manage questions |
| `pages/sitemap.html` | Full platform sitemap (3 tabs) |

## Folder Structure

```
german-learning-platform/
├── index.html               ← Home page (entry point)
├── css/
│   └── style.css            ← All shared styles + dark mode
├── js/
│   └── main.js              ← Shared JS: tabs, nav, form logic, search
├── pages/
│   ├── dashboard.html
│   ├── grammar.html
│   ├── vocabulary.html
│   ├── quizzes.html
│   ├── admin.html
│   └── sitemap.html
└── README.md
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `german-learning-platform`)
2. Upload all files keeping the folder structure intact
3. Go to **Settings → Pages**
4. Under **Source**, select `main` branch and `/ (root)`
5. Click **Save**
6. Your site will be live at:
   `https://<your-username>.github.io/german-learning-platform/`

## Features

- **Bilingual**: All UI supports English and Arabic (RTL-aware)
- **Dark mode**: Automatic via `prefers-color-scheme`
- **Responsive**: Works on mobile and desktop
- **No dependencies**: Pure HTML, CSS, JavaScript — no frameworks or build tools needed
- **Admin CMS**: Dynamic subtopic dropdown, question form, questions table with search & filter
- **Quizzes**: 5-question demo quiz with scoring and feedback
- **Vocabulary**: Flashcards filterable by category with favourites

## Tech Stack

- HTML5
- CSS3 (custom properties, grid, flexbox)
- Vanilla JavaScript (no frameworks)
- GitHub Pages (static hosting)

## Future Development

- Connect to a backend (Node.js + PostgreSQL or Django)
- Add user authentication
- Implement drag & drop and fill-in-the-blank quiz types
- Build out all grammar topic lesson pages
- Add bulk question upload (Excel)
- Implement full approval workflow

---

*Built for EN & AR speakers learning German — 2026*
