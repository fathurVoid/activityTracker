# Activity Tracker

A React + TypeScript + Vite application for the Component-Based UI Development
assignment (Pertemuan 7). It demonstrates components, props, state, event
handling, conditional rendering, and list rendering through a small activity
manager.

## Student

- **Name:** Farid Fathurrahman Hakim
- **NIM:** 1247050060

Identity values are configured in `src/config/student.ts`.

## Live Demo

- **Application:** https://activity-tracker-phi-one.vercel.app
- **Source:** https://github.com/fathurVoid/activityTracker

## Features

- Add an activity (title is required and cannot be whitespace-only)
- Delete an activity
- Toggle status between Pending and Completed
- Search activities by title
- Filter by All / Pending / Completed
- Live summary counts and a meaningful empty state
- Dark, responsive interface with accessible labels and visible focus states

The interface uses a monochrome glass style (black background, translucent white
cards, white primary actions) consistent with the CampusTask visual theme.

Data is held in React state only; activities reset on page reload.

## Getting started

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

Latest recorded verification: `typecheck`, `lint`, and `build` pass. Functional
verification covered 15 interaction checks and 2 responsive layout checks; see
the assignment report for the detailed results.

## Project structure

```text
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── activities/
│   │   ├── ActivityForm.tsx
│   │   ├── ActivityToolbar.tsx
│   │   ├── ActivityList.tsx
│   │   ├── ActivityCard.tsx
│   │   └── ActivitySummary.tsx
│   └── common/
│       └── EmptyState.tsx
├── config/student.ts
├── data/initialActivities.ts
├── types/activity.ts
├── styles/global.css
├── App.tsx
└── main.tsx
```

## Screenshots

- Desktop: `docs/screenshots/desktop.png`
- Mobile: `docs/screenshots/mobile.png`

## Deployment

Static Vite build, suitable for hosting on Vercel:

- Build command: `npm run build`
- Output directory: `dist`
