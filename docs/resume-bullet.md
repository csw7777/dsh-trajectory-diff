# Agent Trajectory Diff — Resume Bullets

Copy-ready bullets for a resume or LinkedIn. All claims are backed by the
public repository and its CI.

## One-line summary

Built an open-source deterministic semantic diff for agent session
trajectories: locates the first divergence between two agent runs across
messages, tool calls, and token usage, with OpenTelemetry span mapping.

## Bullet options

- Designed and shipped **Agent Trajectory Diff**, an open-source TypeScript
  plugin that deterministically compares two agent sessions and reports the
  first semantic divergence with exact turn/step/tool-call position.
- Implemented **noise-robust alignment**: random message IDs, tool-call IDs,
  sequence numbers, and timestamps are normalized so equivalent trajectories
  compare identical while real regressions are pinpointed.
- Added **OpenTelemetry span mapping** (OTLP/JSON projection contract) so
  traces from instrumented agents can be diffed against session logs.
- Built a **zero-side-effect diff engine**: no model calls, no tool execution,
  no session mutation; human-readable and JSON reports for CI integration.
- Verified with 17 tests including real Loader composition; CI green on every
  push; published as versioned releases (v0.1.0, v0.2.0).

## Skills demonstrated

TypeScript, event-sourced systems, semantic diffing, OpenTelemetry/OTLP,
agent evaluation, deterministic testing, plugin architecture, CI/CD.

## Link

https://github.com/csw7777/dsh-trajectory-diff
