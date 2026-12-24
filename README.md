# SKILLORA — Career Intelligence & Readiness Platform

SKILLORA is a full-stack starter built with React, Vite, Express, Prune's OpenAI-compatible gateway, and Maritime's agent REST API.

## Important integration behavior

- **Prune** is the single LLM gateway used by the backend for direct model requests. The server reads `PRUNE_API_KEY`; it is never sent to the browser.
- **Maritime** provisions and runs five hosted agents. Each agent receives a role-specific task and returns structured JSON. Agent IDs are saved in the server's local data file.
- Maritime's generic agent chat API returns a text response. SKILLORA validates/parses that response; malformed output is treated as an integration error, not silently presented as a successful result.
- The Maritime hosted agent framework's own internal model-provider configuration is controlled by Maritime. This starter does not claim those internal calls are automatically routed through Prune. All SKILLORA-owned LLM calls are routed through Prune. For strict end-to-end Prune routing inside hosted agents, configure their supported model endpoint/secrets in Maritime according to your account's current agent framework documentation before production use.

## Requirements

- Node.js 20+ (Node 24 is suitable)
- npm
- A Prune account and API key
- A Maritime account and API key

## Setup

1. Extract this folder or copy its contents into your `vihaan project` folder.
2. Open the folder in VS Code.
3. In the terminal, run:

   ```powershell
   npm install
   ```

4. Create your local environment file:

   ```powershell
   Copy-Item .env.example .env
   ```

5. Open `.env` and add:
   - `PRUNE_API_KEY`: your Prune API key.
   - `MARITIME_API_KEY`: your Maritime key (`mk_...`).
   - Leave the other values as they are initially.

6. In Prune, add your model provider key to its provider vault. Do not put the upstream OpenAI key in the frontend or commit it to Git.

7. Start SKILLORA:

   ```powershell
   npm run dev
   ```

8. Open `http://localhost:5173`.

## Maritime agents

Use **Settings → Provision Maritime agents** in the dashboard. This calls the documented Maritime endpoint `POST /api/agents` with the `openclaw` template for each role, then saves the returned agent IDs locally in `server/data/integrations.json`.

Provisioning may incur Maritime plan/usage charges. Review the plan and usage before provisioning. You can also create agents manually and set their IDs in `.env`.

## Current features

- Career profile input and local persistence
- Resume PDF text extraction
- GitHub public profile/repository evidence collection
- LinkedIn URL capture (no scraping; user-provided profile information is needed for analysis)
- Five Maritime agent workflows
- Career readiness score calculated from returned evidence and analysis
- Skill gap and roadmap display
- Prune usage receipt capture when returned by the gateway
- Agent execution history and integration status

## API routes

- `GET /api/health`
- `GET /api/dashboard`
- `POST /api/profile`
- `POST /api/resume`
- `POST /api/analyze`
- `POST /api/integrations/maritime/provision`
- `GET /api/integrations/status`

## Security notes

- `.env` is ignored by Git. Never share it or paste API keys into chat.
- Do not deploy with the default local JSON store for multiple users. Use an authenticated database-backed deployment before handling real student records.
- Add authentication, consent, retention controls, and file-size/content scanning before public deployment.
- GitHub data is limited to public API data. LinkedIn is not scraped or accessed using cookies/passwords.
- Resume uploads are parsed in memory and the original upload is not intentionally persisted.

## Official documentation

- Maritime docs: https://maritime.sh/docs
- Maritime REST API: https://maritime.sh/docs/api
- Prune docs: https://www.withprune.com/docs
- Prune request lifecycle and security: https://www.withprune.com/docs/how-it-works

## Troubleshooting

- `PRUNE_API_KEY is not configured`: add the key to `.env`, then restart the server.
- Prune `401`: verify the Prune key and that a provider key is vaulted in Prune.
- Prune `402`/`429`: check plan, spend limits, and rate limits in Prune.
- Maritime `401`: verify the `mk_` key.
- Maritime `402`: check Maritime plan/usage.
- Agent not ready: wait for deployment to complete, then retry analysis.
- `Agent response was not valid JSON`: retry; the hosted agent may have returned prose instead of the required schema.
