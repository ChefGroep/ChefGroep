<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/chefgroep-profile-banner-dark.svg">
  <img alt="ChefGroep: agent infrastructure for real work. GroepOnline Engineering." src="assets/chefgroep-profile-banner.svg" width="1000">
</picture>

# ChefGroep Engineering

We build developer tools and agent infrastructure for [GroepOnline](https://github.com/GroepOnline): the tools to choose models, orchestrate work, execute across environments and verify the result.

[Website](https://chefgroep.online) · [Public repositories](https://github.com/orgs/GroepOnline/repositories?type=public) · [Pi package ecosystem](https://pi.dev/)

## 01 / Runtime & execution

The infrastructure layer: model access, distributed execution and workload placement.

**[OpenCodex](https://github.com/GroepOnline/opencodex)**  
A local-first model gateway with OpenAI and Anthropic-compatible APIs, provider adapters, account pooling and a web dashboard. [Project website](https://opencodex.chefgroep.online/).

**[ChefGroep Commander](https://github.com/GroepOnline/chefgroep-commander)**  
A distributed execution substrate with a command daemon, MCP facade, audited sessions, snapshots and secure device routing.

**[Smart Load Orchestra](https://github.com/GroepOnline/Smart-load-orchestra)**  
Go and Valkey-based workload orchestration for ephemeral compute, load balancing and dispatch.

## 02 / The Pi ecosystem

A modular toolkit for developers who want more control over their coding agents. Each project can be explored on its own; this is a portfolio, not a claim that every extension is bundled or compatible with every other version.

- **[Pi Wishcraft](https://github.com/GroepOnline/pi-wishcraft)** · Operator cockpit, status line, idea inbox, skills, hooks and policy.
- **[Pi Agent Orchestrator](https://github.com/GroepOnline/pi-agent-orchestrator)** · Subagents, swarms, worktrees, schedules, handoffs and live TUI observability.
- **[Pi Control](https://github.com/GroepOnline/pi-control)** · Runtime control, session and model management, verification and guardrails.
- **[Pi Missions](https://github.com/GroepOnline/pi-missions)** · Durable plans, queues, evidence trails and restart-safe session handoffs.
- **[Pi Tools](https://github.com/GroepOnline/pi-tools)** · Fast local file and content search using a Rust core.
- **[OpenAI Pi](https://github.com/GroepOnline/openai-pi)** · Explicit Codex account selection, priorities and quota snapshots.
- **[Autoresearch](https://github.com/GroepOnline/autoresearch-skill)** · Bounded, benchmark-driven optimization experiments.

Explore the [Pi extensions showcase](https://github.com/GroepOnline/pi-extensions-showcase) for more of the ecosystem.

## 03 / Design & engineering practice

**[Signaal / Design System](https://github.com/GroepOnline/design-system)**  
A standalone design language, component catalog, token studio and documentation tooling. We treat interfaces as instruments: calm surfaces, purposeful interaction and visible evidence.

**[GroepOnline Homebrew tap](https://github.com/GroepOnline/homebrew-tap)**  
Distribution entry point for GroepOnline tools, including OpenCodex.

## How we build

**Evidence over assumptions.** Tie verification to the actual revision and distinguish a passing check from a proven runtime outcome.

**Boundaries by design.** Prefer explicit capabilities, scoped authorization, auditable execution and isolated workspaces.

**Tools that compose.** Local-first where it fits; clear interfaces, durable state and recoverable handoffs where work spans agents or environments.

**Interfaces for operators.** Make state, decisions and outcomes visible rather than adding decorative complexity.

## Explore or contribute

Start with the README of the project that fits your use case. Installation instructions, support expectations and licensing belong to each repository; check them there before adopting or extending a tool.

[Browse GroepOnline on GitHub](https://github.com/GroepOnline) · [chefgroep.online](https://chefgroep.online)

<sub>Maintained as the public engineering profile of ChefGroep. Project descriptions are curated from public repositories; this page is not a live service-status dashboard.</sub>
