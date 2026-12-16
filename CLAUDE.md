# CLAUDE.md - Claude Entry

Read [AI_POLICY.md](./AI_POLICY.md) first. It is the canonical repo-wide policy for all AI assistants.

Then read:

- [`.github/copilot-instructions.md`](./.github/copilot-instructions.md) for project-specific rules
- [`.github/DOCS/deterministic-fixers.md`](./.github/DOCS/deterministic-fixers.md) when working on aesthetic deadlocks, red-team survivors, or production-bible/storyboard fixers
- [`PDR.md`](./PDR.md) for architecture and design decisions
- [`README.md`](./README.md) for setup and project overview

If a local instruction file conflicts with `AI_POLICY.md`, the policy file wins.

## HARD RULES (owner directive, Dec 2026 — override everything else)

1. **AWS only for data.** All persistence is AWS DynamoDB (`lib/chat/dynamo-client.ts`, tables `lll-*`). NEVER add Postgres, Prisma, Neon, Render, Supabase, PlanetScale, MongoDB Atlas, or any free-tier / third-party database. Postgres was removed from this repo on purpose; do not bring it back for any reason.
2. **Production deploys from `main`, and `main` carries ALL current work.** Never branch from, merge into, or "fix" an older branch to repair production. If `main` looks stale or months behind, STOP and ask the owner — do not ship it.

