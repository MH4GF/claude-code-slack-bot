# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun run all              # Run all checks (typecheck, format, lint, knip)
bun run typecheck        # TypeScript type checking
bun run format:check     # Biome format check
bun run format:fix       # Biome format fix
bun run lint:check       # ESLint check
bun run lint:fix         # ESLint fix
bun run knip:check       # Unused code detection
bun run test             # Run tests
bun run test:coverage    # Run tests with coverage
```

## Architecture

Slack bot package that integrates Claude Agent SDK with Slack via @slack/bolt (Socket Mode).

### Planned Structure

```
src/
├── cli.ts               # CLI entry point (commander)
├── bot.ts               # Bot main class (component integration)
├── config/
│   ├── schema.ts        # Config schema & validation
│   └── loader.ts        # YAML loader with env var expansion
├── services/
│   ├── claude-session.ts    # Claude SDK session management
│   ├── session-store.ts     # thread_ts ↔ session_id mapping
│   ├── slack-streamer.ts    # Slack streaming API wrapper
│   └── scheduler.ts         # node-cron scheduler
├── handlers/
│   ├── mention.ts       # @mention handler
│   ├── message.ts       # Thread message handler
│   └── webhook.ts       # Express webhook endpoint
└── types/
    └── index.ts         # Public type definitions
```

### Data Flow

1. **Mention**: app_mention → new session → save to SessionStore → stream response
2. **Thread reply**: message → lookup SessionStore → resume session → stream response
3. **Cron/Webhook**: create thread → new session → stream response

### Session Management

- `SessionStore` maps Slack `thread_ts` to Claude `session_id`
- Existing sessions are resumed via Claude SDK's resume option
- Sessions are in-memory only (cleared on process restart)
