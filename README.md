# Skill Workspace

A personal, GitHub-backed studio for managing Agent Skills. The app (React + Vite + Tailwind) is hosted on GitHub Pages; your skills live in `skills/<name>/SKILL.md` in this same repository. GitHub is the source of truth: there is no backend or database.

## Use

1. Create a fine-grained personal access token scoped to this repository with **Contents: Read and write** and **Metadata: Read-only**.
2. Open the app, go to **Settings**, enter owner, repo, branch and the token.
3. Browse, edit, create and delete skills. Each save is a commit.

The token is kept in memory and `sessionStorage` only, and is cleared on logout.

## Develop

```bash
npm install
npm run dev
```

Pushes to `main` that touch app code deploy to GitHub Pages (Settings → Pages → Source: GitHub Actions). Changes under `skills/**` do not trigger a build.
