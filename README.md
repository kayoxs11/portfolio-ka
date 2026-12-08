# portfolio-kassio-jose

Independent React, TypeScript, and Vite portfolio for Kássio José, adapted from the authorized `portfolio-lua` reference. It keeps the reference layout and interaction patterns while using neutral client placeholders and no Luane-specific photos, copy, or project artwork.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Edit the content

- `src/data/strings.ts`: name, intro, biography, interests, navigation, and contact details.
- `src/data/projects.ts`: project titles, category, cover artwork, and editable metadata.
- `src/data/cases.ts`: each project’s gallery rows, type specimens, colors, and presentation theme.
- `public/img/portrait-placeholder.svg`: replace with Kássio’s supplied portrait.
- `public/projects/projeto-*/capa.svg`: replace with supplied project artwork.

The project uses the original React 18, TypeScript, Vite, React Router DOM, Framer Motion, and Lucide React stack in the independent GitHub repository kayoxs11/portfolio-ka, with the content ready for an independent Vercel deployment.
