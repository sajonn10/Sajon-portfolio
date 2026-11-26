# Immanuvel S — Portfolio

A responsive React + JavaScript portfolio built with Vite.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Manage portfolio content

- `src/data/profile.js` — profile, education, links and contact details
- `src/data/projects.js` — project cards and live/GitHub links
- `src/data/certificates.js` — certificate entries
- `src/data/techStack.js` — technology names and icon URLs

Page sections are separated under `src/components/sections/`. Shared layout components live under `src/components/common/`.

### Images
The home-page profile photo is stored at `public/images/profile.png`. To replace it, overwrite that file with your new photo while keeping the same filename. Project screenshots and certificate images were not included in the original source archive, so their cards currently use the built-in artwork/placeholders.
