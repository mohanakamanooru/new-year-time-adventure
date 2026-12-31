# The Midnight Colour Quest

A ten-scene Happy New Year comic created from children's character drawings. Built with React, TypeScript and Vite.

## Run locally

Install Node.js 22, then run

```bash
npm ci
npm run dev
```

Open the local address printed by Vite. To check a production build, run `npm run build` followed by `npm run preview`.

## Edit the comic

- `story.ts` contains the ten scene titles, narration, dialogue and image descriptions.
- `scene-01.png` through `scene-10.png` are optimised PNG illustrations.
- `hero-01.png` through `hero-04.png` are cartoon author portraits.
- `main.tsx` contains the viewer, credits and sharing controls. `style.css` contains the responsive styling.

The credits page currently lists the names as supplied. Confirm the individual name-to-portrait mapping and final spelling before publishing. The original photograph is not included.

## Publish after approval

The Pages workflow runs manually only. Once the comic and credits are approved, configure GitHub Pages under Settings → Pages → Build and deployment → GitHub Actions. In Actions, select **Deploy comic to GitHub Pages** and run the workflow. The deployment job will provide the site URL. The Vite relative base supports project Pages URLs.

Making a repository or Pages site public can expose the names and cartoon portraits to anyone. Review the credits and obtain appropriate consent before publishing. This workflow has not been run as part of the draft.
