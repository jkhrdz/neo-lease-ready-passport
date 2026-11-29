# Hand-off: Neo Lease Ready Passport demo

This file is for the next Claude session (or teammate) picking up this project. Read `CLAUDE.md` for the full case brief and the decisions the team made, and `DEMO.md` for the test checklist and stage script.

## What this is

A clickable demo of the **Lease Ready Passport**, a student credit-building feature inside the Neo Financial app, built for the TCC 2026 case competition (Ivey). It recreates the dark Neo app (Accounts, Insights, Rewards, Payments) with a Passport tab that walks a first-year student from sign-up to Lease Ready, through graduation, to a first home.

- **Live demo:** https://neo-lease-ready-passport.vercel.app
- **Stack:** Vite + React + TypeScript + Tailwind v4 + lucide-react. No backend; all data is mocked, demo state is saved in `localStorage`.
- **Git:** 20+ commits on `main`, one per approved section. No GitHub remote yet; creating one is the task below.

## Run it locally

```powershell
npm install
npm run dev
```

Open http://localhost:5173. Press `.` for demo controls (Advance 1 month / 1 year, Lease Ready, Graduation, Reset).

```powershell
npm run build
npm run preview
```

`build` must finish with no TypeScript errors before any commit or deploy.

## Where things live

| Path | What |
|---|---|
| `src/data/content.ts` | Every number, plan, stamp, path step, celebration and mock record. Case numbers must match `CLAUDE.md`. |
| `src/state/demo.ts` | Demo state and reducer: onboarding, card, statement, advance month/year, jumps, money moves. |
| `src/state/passport.ts` | The "Now" step and level for every stage. |
| `src/state/DemoContext.tsx` | Context, `localStorage` (versioned key), pushed screens, the shared sheet controller. |
| `src/screens/` | Accounts, Insights, Rewards, Payments, rent split, Profile/Memberships/Rewards balance/Refer (`More.tsx`). |
| `src/screens/passport/` | Onboarding, Passport home, path, sheets, secured card, statement alert, Renter Profile. |
| `src/components/` | Phone frame, tab bar, celebration, intro, demo panel, shared bottom sheet and money flows. |

## Task: create the GitHub repository

Do these in order, from the project folder. Ask the user before anything marked **(ask)**.

1. **Check the working tree is clean and on `main`.**
   ```powershell
   git status --short
   git branch --show-current
   git log --oneline -5
   ```
   If there are uncommitted changes, ask the user whether to commit them first.

2. **Check the GitHub CLI.** It is installed on the original machine.
   ```powershell
   gh auth status
   ```
   - If it shows a signed-in account, **(ask)** the user to confirm that account is the one the repo should live under (it may belong to a teammate).
   - If not signed in, ask the user to run `gh auth login` themselves. Never type, paste or store a token or password for them.

3. **(ask) Decide the details** with the user:
   - **Name:** suggest `neo-lease-ready-passport`.
   - **Visibility:** suggest **private**. The demo imitates the look of a real company's app for a case competition, so it should not be public unless the user explicitly wants that.
   - **Owner:** personal account or an organization.

4. **Create the repo and push the existing history** (example for a private repo under the signed-in account):
   ```powershell
   gh repo create neo-lease-ready-passport --private --source . --remote origin --push --description "TCC 2026: Lease Ready Passport demo for Neo Financial"
   ```
   For an organization, use `ORG/neo-lease-ready-passport` as the name.

5. **Verify.**
   ```powershell
   git remote -v
   git status -sb
   gh repo view --json name,visibility,url
   ```
   `git status -sb` should show `main...origin/main` with nothing ahead or behind. Give the user the repo URL.

6. **(ask) Optional: connect Vercel to GitHub** so pushes to `main` deploy automatically. The project is already deployed with the Vercel CLI (`npx vercel --prod`); the local `.vercel/` link folder is git-ignored. Connecting is done in the Vercel dashboard (Project, Settings, Git) or with the Vercel CLI; confirm the current command in Vercel's docs before running it. Until then, redeploy manually with `npx vercel --prod`.

### Rules while doing this

- Never commit secrets. `.gitignore` already excludes `node_modules`, `dist`, `.vercel`, logs, `*.tsbuildinfo` and `*.zip`. Only `.claude/launch.json` (the dev server command) is tracked under `.claude/`; leave `settings.local.json` and similar out.
- Do not force-push or rewrite history.
- End commit messages with the attribution line your environment asks for.

## If you start from the exported zip instead of this folder

The zip contains the full source **and** the `.git` folder (all commits), without `node_modules` or build output.

```powershell
Expand-Archive neo-lease-ready-passport-export.zip -DestinationPath .
cd neo-lease-ready-passport
git log --oneline -3
npm install
npm run build
```

Then follow the GitHub steps above from step 1.

## Working style the team asked for

- Build section by section: build, the team tests, changes, repeat. Commit and redeploy only after the team approves.
- Match the real Neo app (dark theme, their screenshots) but never copy Neo's logo, card art, partner logos or photos.
- No em dashes or emoji in UI copy. No cashback, never promise a score increase, mock personal data must look illustrative.
- After changes, run the stage script in `DEMO.md` end to end before redeploying.
