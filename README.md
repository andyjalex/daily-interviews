# Daily Interview Agent

An agent that emails me one React/TypeScript interview question every morning, with the answer hidden below a spoiler gap.

## How it works

1. **GitHub Actions** wakes it up on a schedule (`.github/workflows/daily.yml`).
2. It picks today's topic (`src/topics.ts`).
3. It reads `history.json` so it doesn't repeat recent questions.
4. It asks **Claude** for a question as JSON and validates it with **Zod** (`src/generate.ts`).
5. It emails the question with **Resend** (`src/email.ts`).
6. It saves the title to `history.json` and commits it back to the repo.

## Setup

1. Get an API key from console.anthropic.com and one from resend.com (free tier is fine).
2. Run locally:
   ```bash
   npm install
   cp .env.example .env   # fill in your keys
   npm run dry-run   # prints the question, sends nothing
   npm run local     # sends a real email
   ```
3. Push to GitHub. In **Settings → Secrets and variables → Actions**, add `ANTHROPIC_API_KEY`, `RESEND_API_KEY`, `EMAIL_TO` and `EMAIL_FROM`.
4. On the **Actions** tab, run "Daily interview question" once by hand to test it.

Note: with Resend's test sender (`onboarding@resend.dev`), emails only go to the address you signed up to Resend with. Verify a domain to send from your own address.

## Ideas to extend it

- **Reply to mark:** reply with your answer and have Claude grade it (Resend inbound emails + a webhook).
- **Adaptive difficulty:** store your scores and have the agent pick topics you're weakest at.
- **Tools:** let Claude call tools (e.g. run your solution against tests) using tool use.
- **Website:** a Next.js front end so other people can sign up.
# daily-interviews
