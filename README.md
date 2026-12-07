# Mercy Hospital

Frontend built with React, Vite, and React Router.

## Run locally

```sh
npm install
npm run dev
```

## Deploy to Vercel

Import this project in Vercel and use the following build settings:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

The `vercel.json` rewrite serves the React app for client-side routes such as
`/login` and `/register`, including on direct visits and page refreshes.
