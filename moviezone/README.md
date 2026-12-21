# MovieZone

A responsive movie recommendation website built with React, JavaScript, Vite, Tailwind CSS v4, and React Router.

## Features

- Landing page with hero section and featured movies
- Movie listing page
- Search movies by title
- Filter movies by genre
- Reusable Header, Footer, MovieCard, and Layout components
- Responsive design

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

1. Extract the ZIP file.
2. Open the extracted `moviezone` folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── components/
│   ├── Footer.jsx
│   ├── Header.jsx
│   └── MovieCard.jsx
├── data/
│   └── movies.js
├── layout/
│   └── Layout.jsx
├── pages/
│   ├── Home.jsx
│   └── Movies.jsx
├── App.jsx
├── index.css
└── main.jsx
```

Movie poster images are loaded from TMDB image URLs and therefore require an internet connection.
