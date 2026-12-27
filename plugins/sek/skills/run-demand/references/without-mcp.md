# When the sek-mcp server does not answer

Open the final answer with one or two lines about this, then continue with the skill.

Say which of these happened:

- **Still connecting, or it timed out while connecting.** The server is already installed: do not ask to install it. Say that the first start downloads it and can be slow, and that a new session in about 15 minutes gives the full answer, because the agent may wait that long before it tries again.
- **A call failed because the download limit was reached** (GitHub answered 403 or 429). Say that the limit resets within an hour and that asking again later gives the full answer.
- **Missing, or it could not start.** Say that the kit was read in reduced form, or not at all, and how to install the local server, which needs Node.js 22 or newer: `claude mcp add sek-mcp -- npx -y sek-mcp` (other clients: https://sayymon.github.io/software-engineering-kit/en/mcp/). Leave the command out where local servers cannot run.

Then read the kit from the web, if you can:

1. Fetch https://sayymon.github.io/software-engineering-kit/llms.txt. It lists every demand type with its source file, and says how to read it.
2. Fetch the source file of the demand type, exactly as linked there. Do not fetch the JSON files: they are too large.
3. If you read only part of a file, say so.

Without web access, say that the kit could not be read and work only from the user's request. Do not invent content or links of the kit.
