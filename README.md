<<<<<<< HEAD
# React Portfolio (Vite)

A React 18 portfolio organized into reusable components and a central data file.

## Requirements
- Node.js 18 or newer
- npm

## Run in VS Code

1. Extract this ZIP.
2. Open the extracted `react-portfolio-vite` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The optimized production site is generated in the `dist/` folder.

## Personalize the content

Edit `src/data/portfolioData.js` to change:
- Name, role, email, GitHub and LinkedIn URLs
- Skills
- Projects and GitHub links
- Experience
- Education

Also review the descriptive text in `src/components/About.jsx`, `Hero.jsx` and `Contact.jsx`.
Only include experience, project results, and skills that are accurate.

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository.
4. Keep the detected Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Select **Deploy**.

No environment variables or backend are required for this static portfolio.

## Deploy to Netlify

- Build command: `npm run build`
- Publish directory: `dist`

## Project structure

```text
react-portfolio-vite/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── About.jsx
    │   ├── Skills.jsx
    │   ├── Projects.jsx
    │   ├── Experience.jsx
    │   ├── Education.jsx
    │   ├── Contact.jsx
    │   └── Footer.jsx
    ├── data/
    │   └── portfolioData.js
    └── styles/
        └── global.css
```

> The supplied example content is retained as a starting point. Replace placeholder links and verify all personal details before publishing.
=======
# portfolio
My Personal Portfolio Website
>>>>>>> dc05dffd537823b6fe11765c8e068590dedba6df
