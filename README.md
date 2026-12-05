# Modern AI Stack: Context Engineering Exercise

A small Next.js starter app for training people to use coding agents with better project context.

The app is a simple **Team Directory**. Participants will ask a coding agent to add search and department filtering twice:

1. once with only the feature request
2. once after creating project context, such as `CLAUDE.md`

## Getting started

Use Node.js 24 LTS (see `.nvmrc`). Supported Node versions are declared in `package.json`.

```bash
nvm install
nvm use
npm ci
npm run dev
```

Open <http://localhost:3000>.

## Useful commands

```bash
npm run dev        # start local dev server
npm run build      # build production app
npm run lint       # run linting
npm run typecheck  # run TypeScript checks
npm test           # run tests in watch mode
npm run test:run   # run tests once
```

## Exercise

See [`exercise.md`](./exercise.md).

**Current state:** search and department filtering are already implemented. To use the original exercise, prepare a separate starter branch without those features; the current branch is not the unimplemented baseline described in the exercise.

## Important note

This repository intentionally does **not** include a `CLAUDE.md`. Participants should create one during the exercise.

A suggested reference is available in [`CLAUDE.example.md`](./CLAUDE.example.md).
