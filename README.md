# Sprint Planner

Visualises Jira sprint backlogs grouped by goal — built for the SBP planning workflow.

## Setup

```bash
cp .env.example .env.local   # add your credentials
npm install
npm run dev
```

Open http://localhost:5173, adjust sprint name and goals in the config panel, hit **Load sprint**.

### Environment variables

| Variable | Example |
|---|---|
| `JIRA_DOMAIN` | `trustedshops.atlassian.net` |
| `JIRA_EMAIL` | `your.name@trustedshops.com` |
| `JIRA_TOKEN` | generate at https://id.atlassian.com/manage-profile/security/api-tokens |

Credentials are read server-side only (Vite dev proxy in dev, Vercel function in production) and never reach the browser.

## Deploy to Vercel

1. Push to GitHub
2. Import repo in Vercel
3. Add the three environment variables under **Project Settings → Environment Variables**
4. Deploy — done

## Updating for a new sprint

Open the config panel, update **Sprint name** and **Goals**, click **Load sprint**. No code changes needed.

## Project structure

```
api/
  jira.js          — Vercel serverless function (credentials + Jira proxy)
src/
  App.jsx          — root component
  config.js        — default sprint config
  jira.js          — fetch wrapper + JQL builders
  index.css        — design tokens, dark mode
  components/
    ConfigPanel.jsx
    GoalBlock.jsx
    IssueTable.jsx
    StatusBadge.jsx
    SummaryBar.jsx
vite.config.js     — dev proxy (mirrors the Vercel function locally)
```
