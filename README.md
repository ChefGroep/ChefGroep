<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/chefgroep-profile-banner-dark.svg">
  <img src="assets/chefgroep-profile-banner.svg" alt="ChefGroep. Make agents work. GroepOnline Engineering." width="1000">
</picture>

# ChefGroep Engineering

**First-party infrastructure for agentic software engineering.** Built in the Netherlands under [GroepOnline](https://github.com/GroepOnline): local-first model gateways, bounded distributed execution, ephemeral workload orchestration and a modular operator toolkit for Pi.

[Website](https://chefgroep.online) · [GroepOnline Org](https://github.com/GroepOnline) · [Project catalog](docs/projects.md) · [Quick start](#quick-start) · [Engineering principles](#engineering-principles)

## Infrastructure & runtimes

<a href="https://github.com/GroepOnline/opencodex">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/opencodex-cover-dark.svg">
  <img src="assets/opencodex-cover.svg" alt="OpenCodex: Your models. One gateway." width="1000">
</picture>
</a>

**[OpenCodex](https://github.com/GroepOnline/opencodex)** · Local-first model gateway with OpenAI and Anthropic-compatible APIs, 40+ provider adapters, account pooling and live dashboard. [Website / package](https://opencodex.chefgroep.online/). [See it in action](https://github.com/GroepOnline/opencodex#interactive-client-demos).

<a href="https://github.com/GroepOnline/chefgroep-commander">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/commander-cover-dark.svg">
  <img src="assets/commander-cover.svg" alt="ChefGroep Commander: Execute with boundaries." width="1000">
</picture>
</a>

**[ChefGroep Commander](https://github.com/GroepOnline/chefgroep-commander)** · Distributed execution substrate: native commanderd daemon, audited local/remote sessions, MCP interfaces and secure device routing. [See it in action](https://github.com/GroepOnline/chefgroep-commander#product-direction-and-user-experience).

<a href="https://github.com/GroepOnline/Smart-load-orchestra">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/orchestra-cover-dark.svg">
  <img src="assets/orchestra-cover.svg" alt="Smart Load Orchestra: Place work. Move capacity." width="1000">
</picture>
</a>

**[Smart Load Orchestra](https://github.com/GroepOnline/Smart-load-orchestra)** · Self-learning 3-plane workload orchestrator and ephemeral compute load balancer built in Go 1.27 and Valkey with atomic Lua fencing. [See it in action](https://github.com/GroepOnline/Smart-load-orchestra#interactive-qa-path).

- **[Coding Provider Manager (cpm)](https://github.com/GroepOnline/coding-provider-manager)** · Interactive and agent-native local control plane for coding-model providers, API-key & OAuth pools, quota tracking and MCP servers.
- **[Kater](https://github.com/GroepOnline/kater-dev-tools)** · Open-source execution and integration gateway for AI agents covering toolkits, connections, actions and MCP providers.

## The Pi ecosystem

<a href="https://github.com/GroepOnline/pi-agent-orchestrator">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/pi-cover-dark.svg">
  <img src="assets/pi-cover.svg" alt="Pi Agent Orchestrator: One session. A team of agents." width="1000">
</picture>
</a>

**[Pi Agent Orchestrator](https://github.com/GroepOnline/pi-agent-orchestrator)** · Multi-agent orchestration for Pi: subagents, swarms, isolated worktrees, schedules, visible handoffs and live TUI observability. [Website / package](https://orchestrator.chefgroep.online/). [See it in action](https://github.com/GroepOnline/pi-agent-orchestrator#see-the-operator-surface).

Turn any Pi session into an operator cockpit, a coordinated swarm or a durable mission. Each package is independently maintained — adopt only what fits your workflow.

- **[Pi Wishcraft](https://github.com/GroepOnline/pi-wishcraft)** · Operator cockpit for Pi: status bar, idea inbox, skills, bash mode, hooks and policy. [Website / package](https://pi.dev/packages/@groeponline/pi-wishcraft).
- **[Pi Control](https://github.com/GroepOnline/pi-control)** · Runtime inspection and QA for Pi: inspect sessions, models, tools and state; apply bounded changes and verify the outcome. [Website / package](https://pi.dev/packages/@groeponline/pi-control).
- **[Pi Missions](https://github.com/GroepOnline/pi-missions)** · Durable mission orchestration for Pi: plans, acceptance criteria, evidence trails and resumable state across restarts. [Website / package](https://pi.dev/packages/@groeponline/pi-missions).
- **[Pi Tools](https://github.com/GroepOnline/pi-tools)** · Fast local file and content search for Pi and developer tools, powered by a shared Rust core. [Website / package](https://pi.dev/packages/@groeponline/pi-tools).
- **[OpenAI Pi](https://github.com/GroepOnline/openai-pi)** · Explicit Codex account selection, priority routing and observed quota snapshots for Pi.
- **[Pi Agent Control](https://github.com/GroepOnline/pi-agent-control-extension)** · Route terminal and browser work to drivers and turn recorded runs into QA evidence, screenshots, casts or showcase video. [Website / package](https://www.npmjs.com/package/@groeponline/pi-agent-control-extension).
- **[Pi Z.AI](https://github.com/GroepOnline/pi-zai)** · Provider diagnostics, cache visibility, thinking inspection and local metrics for Pi. [Website / package](https://pi.dev/packages/@groeponline/pi-zai).
- **[Autoresearch](https://github.com/GroepOnline/autoresearch-skill)** · Bounded benchmark-driven repository optimization with safety guards, JSONL state and experiment loops.
- **[Pi Devin Extension](https://github.com/GroepOnline/pi-devin-extension)** · Pi extension exploring autonomous software-engineering workflows inspired by Devin.
- **[Pi CLI Search Tools](https://github.com/GroepOnline/pi-cli-search-tools)** · Practical, non-interactive command-line search patterns for ripgrep, fzf, jq, awk, sed, grep, find and xargs. [Website / package](https://www.npmjs.com/package/@groeponline/pi-cli-search-tools).

## Quick start

**Run a local-first model gateway** — review the [OpenCodex prerequisites](https://github.com/GroepOnline/opencodex#get-started), then install:

```sh
npm install -g @groeponline/opencodex
```

**Extend an existing Pi installation** — pick the packages you need (check each README for version requirements):

| Goal | Install with Pi |
| --- | --- |
| Coordinate subagents, swarms & worktrees | `pi install npm:@groeponline/pi-agent-orchestrator` |
| Turn your terminal into an operator cockpit | `pi install npm:@groeponline/pi-wishcraft` |
| Inspect sessions, tools & runtime state | `pi install npm:@groeponline/pi-control` |
| Run durable, resumable missions | `pi install npm:@groeponline/pi-missions` |
| Search code & files with a Rust core | `pi install npm:@groeponline/pi-tools` |
| Route Codex accounts with quota visibility | `pi install npm:@groeponline/openai-pi` |

## Design, factory & distribution

- **[Signaal](https://github.com/GroepOnline/design-system)** · Standalone design language, component catalog, token studio, docs renderer and taste system.
- **[Dark Factory](https://github.com/GroepOnline/dark-factory)** · Public teaching kitchen with Poteto-matched factory OS recipes for autonomous engineering workflows.
- **[Devin Factory Plugins](https://github.com/GroepOnline/devin-factory-plugins)** · Dark Factory Devin plugin marketplace bundling converted factory workflows and engineering baselines.
- **[Pi Extensions Showcase](https://github.com/GroepOnline/pi-extensions-showcase)** · Remotion-based showcase of GroepOnline Pi extensions.
- **[GroepOnline Homebrew Tap](https://github.com/GroepOnline/homebrew-tap)** · Homebrew distribution entry point for GroepOnline CLI tools.
- **[ChatGPT Community Build](https://github.com/GroepOnline/chatgpt-community-build)** · Unofficial Linux build recipes with pinned upstream, tested patches and guarded releases; not affiliated with OpenAI.

## Engineering principles

- **Evidence before claims.** Verify the exact revision. Keep source, published artifacts and live runtime behavior strictly separate.
- **Control before autonomy.** Explicit capabilities, bounded execution, auditable decisions and recoverable handoffs.
- **Composition over lock-in.** Local-first where it fits, stable interfaces between components and clear ownership of state.
- **Interfaces as instruments.** The [Signaal design language](https://github.com/GroepOnline/design-system) favors calm surfaces, high-signal telemetry and visible proof.

## Explore GroepOnline

Browse the [full public catalog](docs/projects.md), explore [GroepOnline public repositories](https://github.com/orgs/GroepOnline/repositories?type=public), or open any repository README for licensing, setup and contribution details.

<sub>ChefGroep is the engineering profile for GroepOnline. Covers are conceptual illustrations, not runtime screenshots. Public source availability does not establish production availability or an open-source license.</sub>
