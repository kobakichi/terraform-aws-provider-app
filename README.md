<div align="center">

# Terraform AWS Provider Watcher (React + Vite)

[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/Node-%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Chakra UI](https://img.shields.io/badge/Chakra%20UI-319795?logo=chakraui&logoColor=white)](https://chakra-ui.com/)
[![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?logo=reactquery&logoColor=white)](https://tanstack.com/query/latest)
[![three.js](https://img.shields.io/badge/three.js-000000?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![date-fns](https://img.shields.io/badge/date--fns-3.x-770C56)](https://date-fns.org/)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fkobakichi%2Fterraform-aws-provider-app&project-name=terraform-aws-provider-app&repository-name=terraform-aws-provider-app&framework=vite&build-command=npm%20run%20build&output-directory=dist)

<br/>

<p><em>A tiny dashboard that fetches recent releases of <code>hashicorp/terraform-provider-aws</code>, parses the release notes, and presents the changes for the last N days (defaults to 7).</em></p>

</div>

## Table of Contents
- Overview
- Features
- Tech Stack
- Quick Start
- Build
- Deploy to Vercel
- Configuration
- How It Works
- Troubleshooting

## Overview
This single-page app periodically queries the GitHub Releases API for the Terraform AWS Provider and extracts key sections from the release notes to help you scan changes at a glance.

## Features
- Time window: shows releases published within the last 7 days.
- One-click refresh to get the latest results on demand.
- Copies the current view as Markdown for easy sharing.
- Subtle starfield background — dark theme by default.

## Tech Stack
- Vite + React 18 + TypeScript
- Chakra UI for the component library
- TanStack Query for fetching/caching/auto-refetch
- date-fns for date formatting
- three.js for the animated background

## Quick Start
1) Install Node.js 18 or later.
2) Install dependencies:
```bash
npm install
```
3) Start the dev server and open the suggested URL (usually http://localhost:5173):
```bash
npm run dev
```

## Build
Create a production build into `dist/`:
```bash
npm run build
```
You can preview it locally:
```bash
npm run preview -- --port 5173
```

## Deploy to Vercel
- Click “Deploy with Vercel” above, or import your Git repository on the Vercel dashboard.
- Recommended settings:
  - Install Command: `npm install`
  - Build Command: `npm run build`
  - Output Directory: `dist`

If you use client-side routing later, add a `vercel.json` rewrite to serve `index.html` for all routes.

## Configuration
- Target repository: update `AWS_PROVIDER_REPO` in `src/api/github.ts:4` if you want to watch a different repo.
- Time window: adjust the constant `DAYS` in `src/App.tsx:20` (default: 7).

## How It Works
- `src/api/github.ts`: Calls the GitHub Releases API and filters by `published_at >= (today - N days)`.
- `src/parser/releaseParser.ts`: Parses the release notes and extracts `FEATURES / ENHANCEMENTS / BUG FIXES / BREAKING CHANGES / NOTES` sections.
- `src/components/*`: UI components and Markdown copy.

## Troubleshooting
- GitHub rate limiting: unauthenticated calls are limited (roughly 60 req/hour per IP). If you hit the limit, wait a bit and try again, or reduce refresh frequency.
- Node version: ensure you are running Node 18+ if builds fail.

---
This project is fully client-side. No server or database is required.
