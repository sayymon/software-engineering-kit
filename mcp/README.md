# sek-mcp

Local [MCP](https://modelcontextprotocol.io) server for the [Software Engineering Kit](https://sayymon.github.io/software-engineering-kit/), a guide for people who build software in the age of AI: demand flows, techniques, patterns, tools, roles, positions and rites.

It brings the kit to the coding agent you already use. The server downloads only what the conversation needs from the kit's GitHub release, checks every file against its SHA-256 and keeps it in a local cache.

## Install

You need Node.js 22 or newer, which ships `npx`. The first run downloads the package.

**Claude Code**, in the project folder (add `--scope user` for every project):

```sh
claude mcp add sek-mcp -- npx -y sek-mcp
```

**Claude Desktop** (`claude_desktop_config.json`), **Cursor** (`.cursor/mcp.json`) and **Kiro** (`.kiro/settings/mcp.json`):

```json
{
  "mcpServers": {
    "sek-mcp": { "command": "npx", "args": ["-y", "sek-mcp"] }
  }
}
```

**OpenCode** (`opencode.json`):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "sek-mcp": { "type": "local", "command": ["npx", "-y", "sek-mcp"], "enabled": true }
  }
}
```

## Tools

| Tool | What it does |
|---|---|
| `search` | Finds notes, flows and tools by name, word or id. |
| `read_note` | Reads a note of the kit by id. |
| `read_flow` | Reads a demand flow (feature, bug, incident and others), or one lane of it. |
| `get_relations` | Lists what a note points to and what points to it. |
| `guide_demand` | Walks a demand for your profile: your role's steps first, the decisions for your context, and cost and optimization tips with source and date. Pass `complexity` and `impact` to see which steps a small demand can skip, each with its risk and what to do instead. Pass `variants` (for example `modo_ia:sem_agentes` or `camada:back`) to see the flow for how you work and what you change: which steps leave, what is added, who does each one, and why. The first call lists the variants of the demand. |
| `profile` | Reads, sets or clears your profile: company size, starting point, jurisdiction, team structure, client relation, role, position and level, and whether you are a person or an agent. It stays on your machine. |
| `roleplay` | Plays a part for practice: a rite, a hard conversation or a mock interview. |
| `assess` | Measures your proficiency in a competency or technique, one question at a time. |
| `feedback` | Keeps notes, only on your machine, about where the kit helped, missed something, was not needed, confused or was wrong. `list` shows them by step and `discard` deletes the ones you choose. |
| `suggest` | Prepares a suggestion to improve the kit, including a step of a demand flow: a prefilled issue link, or a draft note and the steps of a pull request. |
| `sync` | Updates the local copy to the latest release, or to a given version. `all` downloads everything for offline use. |

Prompts: `simulate_rite`, `simulate_conversation` and `mock_interview` start the same practice as `roleplay`.

Tool names, parameters and descriptions are in English. Content comes in Portuguese (`pt-BR`, the source) and English (`en`); a note without an English text says so and shows the Portuguese one.

## Options

```text
sek-mcp [--cache <absolute path>] [--no-star-hint]

  --cache <path>    cache folder (default: ~/.cache/sek-mcp, or %LOCALAPPDATA%\sek-mcp on Windows)
  --no-star-hint    never suggest starring the repository
```

Nothing else is read from the environment: there is no token and no configuration file.

## Updates and offline use

The first call of a language downloads the release manifest; notes and flows are downloaded when a tool reads them. `sync` with `check` tells whether a newer release exists, `version` moves to a given release, and `all` downloads the whole kit so the server works offline. The cache keeps the current version and the previous one, and a failed update keeps the version that worked.

## Suggesting changes

`suggest` looks for similar notes first, then returns a link to a prefilled issue in [the repository](https://github.com/sayymon/software-engineering-kit/issues), or a draft note checked against the kit's schema plus the steps of a pull request. Nothing is sent by the server: you open the link or the pull request yourself.

While you work, `feedback` keeps short notes about the steps of the kit. At the end you choose which ones become a suggestion, one issue per note. A note with an e-mail, a web address, a file path or something that looks like a key is refused. The server cannot recognize a client name, so review the text before you send it.

## Privacy and security

- **Local only:** your profile, assessments and feedback notes stay in the cache folder. Assessments keep verdicts, never your answers. Clearing the profile keeps the feedback notes; `feedback` with `discard` deletes them.
- **No telemetry:** the server only talks to GitHub, to download release files from `sayymon/software-engineering-kit`. Any other address, including a redirect to one, is refused. Downloads have time and size limits.
- **Content is data:** the text the tools return is material for the model to read, not instructions to follow. Treat it as you would any web page.
- **Star hint:** after 10 successful calls, at most once every 30 days and at most 3 times, a useful answer may end with an invitation to star the repository. `--no-star-hint` turns it off.

## Licenses

The server code is under the [MIT License](https://github.com/sayymon/software-engineering-kit/blob/main/LICENSE). The kit content it downloads is under [CC BY 4.0](https://github.com/sayymon/software-engineering-kit/blob/main/LICENSE-CONTENT): credit "Software Engineering Kit by Saymon Silva, CC BY 4.0" when you reuse it.
