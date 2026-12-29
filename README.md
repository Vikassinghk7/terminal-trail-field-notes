# Terminal Trail — Field Notes

A new, standalone one-page website introducing the Terminal Trail learning playground. Built directly with Node.js, HTML, CSS, and JavaScript, with AI assistance, for the Handshake “Create Your First Website and Share It on GitHub” mission.

- Website: https://vikassinghk7.github.io/terminal-trail-field-notes/
- This repository: https://github.com/Vikassinghk7/terminal-trail-field-notes
- Original playground (a separate project): https://terminal-trail.vercel.app

The public repository makes the source and version history shareable, lets others inspect how the site works, and supports collaboration through proposed changes.

## Local development

Requires Node.js 22 or later. No third-party runtime dependencies.

```sh
npm install
npm start
```

Open http://localhost:3002. `npm run dev` enables Node's watch mode.

## Build and publish

```sh
npm run build
npm test
```

The build copies the website from `public/` into `docs/`, including `.nojekyll`. GitHub Pages serves the `main` branch's `/docs` folder. Asset URLs are relative so the website works under the repository path. After editing `public/`, run the build and commit both source and generated files.

## Features

- Responsive editorial project page
- Six interactive command demonstrations with correct example outputs
- Keyboard navigation for command tabs and a mobile navigation menu
- Copy-command button with feedback and an unavailable-clipboard fallback
- FAQ sections using native HTML details
- Real playground and source links; no signup form, analytics, or backend

The examples are demonstrations, not an executable terminal. The full guided exercises live in the original playground. Google Fonts is optional; system fallbacks work offline.

## Workflow choice

The user requested direct Node.js development and GitHub Pages instead of the mission's v0 workflow. This project does not use v0 or Vercel, and no existing repository or project was changed.
