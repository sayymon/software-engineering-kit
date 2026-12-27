# When the sek-mcp server does not answer

Open the final answer with one or two lines about this, then continue with the skill.

1. **The server is configured but still connecting** (common in the first session after installing): say that it is starting and that asking again in a moment gives the full answer. Do not ask the user to install it.
2. **The server is missing or fails:** say that the kit was read in reduced form, or not at all, and how to install the local server, which needs Node.js 22 or newer: `claude mcp add sek-mcp -- npx -y sek-mcp` (other clients: https://sayymon.github.io/software-engineering-kit/en/mcp/). Leave the command out where local servers cannot run.

Then read the kit from the web, if you can:

1. Fetch https://sayymon.github.io/software-engineering-kit/llms.txt. It lists every demand type with its source file, and says how to read it.
2. Fetch the source file of the demand type, exactly as linked there. Do not fetch the JSON files: they are too large.
3. If you read only part of a file, say so.

Without web access, say that the kit could not be read and work only from the user's request. Do not invent content or links of the kit.
