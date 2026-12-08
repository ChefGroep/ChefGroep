<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/chefgroep-profile-banner-dark.svg">
  <img src="assets/chefgroep-profile-banner.svg" alt="ChefGroep. Make agents work. GroepOnline Engineering." width="1000">
</picture>

# ChefGroep Engineering

**We build the tools behind agentic software development.** Model gateways, distributed execution, workload orchestration and a modular toolkit for Pi. Designed for developers who want to see, control and verify what their agents do.

[Website](https://chefgroep.online) · [GroepOnline](https://github.com/GroepOnline) · [All featured projects](docs/projects.md) · [Get started](#get-started) · [Engineering principles](#engineering-principles)

## The infrastructure

<a href="https://github.com/GroepOnline/opencodex">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/opencodex-cover-dark.svg">
  <img src="assets/opencodex-cover.svg" alt="OpenCodex: Your models. One gateway." width="1000">
</picture>
</a>

**[OpenCodex](https://github.com/GroepOnline/opencodex)** · Local-first model gateway with OpenAI and Anthropic-compatible APIs, provider adapters and account pooling. [Website / package](https://opencodex.chefgroep.online/). [See it in action](https://github.com/GroepOnline/opencodex#interactive-client-demos).

<a href="https://github.com/GroepOnline/chefgroep-commander">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/commander-cover-dark.svg">
  <img src="assets/commander-cover.svg" alt="ChefGroep Commander: Execute with boundaries." width="1000">
</picture>
</a>

**[ChefGroep Commander](https://github.com/GroepOnline/chefgroep-commander)** · Distributed local and remote execution, audited sessions and MCP interfaces. Source and runtime acceptance are separate. [See it in action](https://github.com/GroepOnline/chefgroep-commander#product-direction-and-user-experience).

<a href="https://github.com/GroepOnline/Smart-load-orchestra">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/orchestra-cover-dark.svg">
  <img src="assets/orchestra-cover.svg" alt="Smart Load Orchestra: Place work. Move capacity." width="1000">
</picture>
</a>

**[Smart Load Orchestra](https://github.com/GroepOnline/Smart-load-orchestra)** · API-first workload orchestration for ephemeral compute, load balancing and dispatch. [See it in action](https://github.com/GroepOnline/Smart-load-orchestra#interactive-qa-path).

## The Pi ecosystem

<a href="https://github.com/GroepOnline/pi-agent-orchestrator">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/pi-cover-dark.svg">
  <img src="assets/pi-cover.svg" alt="Pi Agent Orchestrator: One session. A team of agents." width="1000">
</picture>
</a>

**[Pi Agent Orchestrator](https://github.com/GroepOnline/pi-agent-orchestrator)** · Subagents, swarms, isolated worktrees, schedules and visible handoffs. [Website / package](https://orchestrator.chefgroep.online/). [See it in action](https://github.com/GroepOnline/pi-agent-orchestrator#see-the-operator-surface).

Turn a Pi session into an operator workspace, a team of agents or a durable mission. Pick the tools you need; they are independently maintained projects, not a promised turnkey integration.

- **[Pi Wishcraft](https://github.com/GroepOnline/pi-wishcraft)** · Operator cockpit, status line, idea inbox, skills, hooks and policy. [Website / package](https://pi.dev/packages/@groeponline/pi-wishcraft).
- **[Pi Control](https://github.com/GroepOnline/pi-control)** · Inspect sessions, models, tools and state; make a bounded change and verify the result. [Website / package](https://pi.dev/packages/@groeponline/pi-control).
- **[Pi Missions](https://github.com/GroepOnline/pi-missions)** · Durable plans, acceptance criteria, evidence and resumable mission state. [Website / package](https://pi.dev/packages/@groeponline/pi-missions).
- **[Pi Tools](https://github.com/GroepOnline/pi-tools)** · Fast local path and content search using a shared Rust core. [Website / package](https://pi.dev/packages/@groeponline/pi-tools).
- **[OpenAI Pi](https://github.com/GroepOnline/openai-pi)** · Explicit Codex account and priority selection, with observed quota information.
- **[Pi Agent Control](https://github.com/GroepOnline/pi-agent-control-extension)** · Route terminal and browser work to drivers and record QA evidence. [Website / package](https://www.npmjs.com/package/@groeponline/pi-agent-control-extension).
- **[Pi Z.AI](https://github.com/GroepOnline/pi-zai)** · Provider diagnostics, cache visibility, thinking inspection and local metrics. [Website / package](https://pi.dev/packages/@groeponline/pi-zai).
- **[Pi Devin Extension](https://github.com/GroepOnline/pi-devin-extension)** · A Pi extension exploring autonomous software-engineering workflows inspired by Devin.
- **[Autoresearch](https://github.com/GroepOnline/autoresearch-skill)** · Bounded benchmark-driven optimization with safety guards and experiment state.
- **[Pi CLI Search Tools](https://github.com/GroepOnline/pi-cli-search-tools)** · Additional command-line search tooling for the Pi ecosystem.

## Get started

**Choose a model gateway:** if OpenCodex fits your environment, check the [installation prerequisites](https://github.com/GroepOnline/opencodex#get-started), then install it:

```sh
npm install -g @groeponline/opencodex
```

**Extend an existing Pi installation:** choose a package for your workflow. Check the project's README for version requirements and settings before installing.

| I want to… | Install with Pi |
| --- | --- |
| Work with a team of agents | ` pi install npm:@groeponline/pi-agent-orchestrator ` |
| Make my terminal an operator cockpit | ` pi install npm:@groeponline/pi-wishcraft ` |
| Inspect and verify runtime state | ` pi install npm:@groeponline/pi-control ` |
| Resume long-running work | ` pi install npm:@groeponline/pi-missions ` |
| Search code and files locally | ` pi install npm:@groeponline/pi-tools ` |
| Select Codex accounts and priority | ` pi install npm:@groeponline/openai-pi ` |

## Design, distribution & experiments

- **[Signaal](https://github.com/GroepOnline/design-system)** · Standalone design language, component catalog, token studio and documentation tooling.
- **[Pi Extensions Showcase](https://github.com/GroepOnline/pi-extensions-showcase)** · Remotion-based showcase of GroepOnline Pi extensions.
- **[GroepOnline Homebrew Tap](https://github.com/GroepOnline/homebrew-tap)** · Homebrew distribution entry point for GroepOnline tools.
- **[ChatGPT Community Build](https://github.com/GroepOnline/chatgpt-community-build)** · Unofficial Linux build recipes, pinned upstream, tested patches and guarded releases; not affiliated with OpenAI.

## Engineering principles

**Evidence before claims.** Test the exact revision. Distinguish source, published artifacts and live runtime behavior.

**Control before autonomy.** Explicit capabilities, bounded execution, auditable decisions and recoverable handoffs.

**Composition over lock-in.** Local-first where it fits, stable interfaces between components and clear ownership of state.

**Interfaces as instruments.** The [Signaal design language](https://github.com/GroepOnline/design-system) prioritizes calm surfaces, useful activity and visible evidence.

## Explore the work

Browse the [project catalog](docs/projects.md), visit the [GroepOnline repositories](https://github.com/orgs/GroepOnline/repositories?type=public), or open a project README for its documentation, licensing and contribution guidance.

<sub>ChefGroep is the engineering profile for GroepOnline. Covers are conceptual illustrations, not runtime screenshots. Public source availability does not establish production availability or an open-source license.</sub>
