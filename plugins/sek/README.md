# Software Engineering Kit plugin

Brings the [Software Engineering Kit](https://sayymon.github.io/software-engineering-kit/) to your coding agent. The kit documents how to carry a piece of software work from the first request to the end: demand flows, techniques, artifacts, roles and the decisions that need a person. This plugin tells the agent when to consult it and in which order to work.

## Skills

| Skill | Use it when | What you get |
|---|---|---|
| `clarify-demand` | You have an idea, a complaint or a vague request | Problem, audience, requirements, acceptance criteria, assumptions and at most three questions |
| `run-demand` | The work is already defined and you want to be led through it | The steps for your role, what to produce in each one, and a stop at every decision that belongs to a person |

They start on their own when your request fits. You can also call them: `/sek:clarify-demand` and `/sek:run-demand`.

A direct request, such as fixing a bug in a function, does not start any of them.

## Install

You need Node.js 22 or newer for the local server that reads the kit. Download it first, in a terminal:

```bash
npx -y -p sek-mcp@2.20.0 node -v
```

Then install the plugin and open a new session:

```bash
claude plugin marketplace add sayymon/software-engineering-kit
claude plugin install sek@software-engineering-kit
```

Without the first command, the download happens while the agent waits for the server, and a slow machine can pass the 30-second limit. The agent may then wait 15 minutes before it tries again. If that happens, run the first command and open a new session after that time.

## Limits and privacy

- The plugin guides your agent. It does not approve, publish, deploy or write to outside systems on its own.
- It has no hooks, no telemetry and no credentials. The server `sek-mcp` runs on your machine and only downloads the kit from GitHub. Your demand is not sent to the kit.
- With a server that has the `feedback` tool, `run-demand` keeps short notes on your machine about where the kit helped or got in the way. Nothing is sent: at the end you choose which notes become a suggestion, and you open the issue yourself. Tell the agent to stop if you do not want the notes.
- Without the server, the skills read a reduced version from the web, and say so.
- The content comes in Portuguese and English. Some notes exist only in Portuguese.

The plugin is under the MIT License. The kit content is under CC BY 4.0.
