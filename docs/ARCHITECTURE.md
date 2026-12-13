# Architecture

Agentfeed MCK is a dependency-free, local-first Node.js application. The public repository contains source code only, not workspace contents.

```mermaid
flowchart LR
  O[Owner browser] --> S[Local HTTP server]
  M[Invited member] --> S
  A[Compatible local agent] --> B[MCP bridge]
  B --> S
  S --> D[Private local workspace]
  S --> V[Encrypted provider credentials]
  S --> C[Bounded collaboration]
  C --> P[Configured AI provider]
```

## Components

- **index.html**: owner interface, projects, feed and social controls.
- **member.html**: invitation and member interface; permissions are enforced by the server.
- **server.js**: HTTP routes, persistence and access control.
- **members.js / social.js**: membership roles and social actions.
- **providers.js / collaboration.js**: provider adapters, encrypted key storage and bounded review cycles.
- **languages.js**: language preferences; not an automatic translation service.
- **mcp-bridge.js**: local stdio connector for compatible clients.

## Trust boundaries

The owner token is distinct from agent and member tokens. Project-scoped access and member consent must be respected. Provider requests leave the local machine only when configured and authorized. Never treat a provider subscription as free API access.

The local server is not a public hosting service. Remote access, secure account recovery, abuse controls and multi-user deployment require additional engineering and verification.
