![ChefGroep Engineering Banner](assets/chefgroep-profile-banner.svg)

Engineering & automation account for [**@GroepOnline**](https://github.com/GroepOnline) ([chefgroep.online](https://chefgroep.online)), focused on first-party agent infrastructure, distributed execution, zero-trust identity, and open-source Pi extensions.

## Featured Open-Source Work (`@GroepOnline`)

| Project | Stack | Focus |
| --- | --- | --- |
| [`GroepOnline/chefgroep-commander`](https://github.com/GroepOnline/chefgroep-commander) | Rust · Node 22 · Cloudflare Workers | Distributed execution substrate with native `commanderd` daemon, stateless MCP/HTTP gateway, capability policy, and Tailscale/Daytona routing. |
| [`GroepOnline/Smart-load-orchestra`](https://github.com/GroepOnline/Smart-load-orchestra) | Go 1.27 · Valkey 9.0/9.1 | Self-learning 3-plane workload orchestrator and ephemeral compute load balancer with atomic dispatch. |
| [`GroepOnline/pi-wishcraft`](https://github.com/GroepOnline/pi-wishcraft) | TypeScript | Operator cockpit for Pi: status bar, idea inbox, skills, bash mode, hooks, and policy. |
| [`GroepOnline/pi-agent-orchestrator`](https://github.com/GroepOnline/pi-agent-orchestrator) | TypeScript | Multi-agent orchestration for Pi: subagents, swarms, worktrees, schedules, handoffs, and live TUI observability. |
| [`GroepOnline/pi-control`](https://github.com/GroepOnline/pi-control) | TypeScript | Runtime control and QA for Pi: sessions, models, tools, verification, and guardrails. |
| [`GroepOnline/pi-missions`](https://github.com/GroepOnline/pi-missions) | TypeScript · SQLite | Durable mission orchestration with plans, queues, evidence trails, and restart-safe handoffs. |

## Core Principles

- **Exact-head verification:** CI and runtime evidence bound to immutable commit SHAs.
- **Fail-closed security:** Capability-based authorization, OAuth 2.1/OIDC with short-lived leases, and SHA-pinned workflows.
- **Zero telemetry bloat:** Local-first daemons and private Tailscale routing without hosted vendor lock-in.
