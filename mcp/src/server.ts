// SPDX-License-Identifier: MIT
// Builds the MCP server over a cache, apart from the entry point so tests can connect a client to it in memory.
import { readFileSync } from 'node:fs';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { Cache } from './cache.js';
import { Content } from './content.js';
import { SOURCE, type Source } from './network.js';
import type { Options } from './options.js';
import { FeedbackStore } from './feedback.js';
import { ProfileStore } from './profile.js';
import { AssessmentStore } from './assess/store.js';
import { StarHint } from './star-hint.js';
import { registerAssess } from './tools/assess.js';
import { registerFeedback } from './tools/feedback.js';
import { registerProfile } from './tools/profile.js';
import { registerRead } from './tools/read.js';
import { registerGuideDemand } from './tools/guide-demand.js';
import { registerRoleplay } from './tools/roleplay.js';
import { registerSuggest } from './tools/suggest.js';
import { registerSync } from './tools/sync.js';

export const VERSION = (JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as { version: string }).version;

/** `source` is the GitHub of the kit; tests pass a local fixture. */
export function createServer(cache: Cache, options: Options, source: Source = SOURCE): McpServer {
  const server = new McpServer({ name: 'sek-mcp', version: VERSION });
  const content = new Content(cache, source);
  const star = new StarHint(cache, options.noStarHint);
  registerRead(server, content, star);
  registerSync(server, content, star);
  registerSuggest(server, content, star, () => new Date().toISOString().slice(0, 10));
  const profiles = new ProfileStore(cache);
  registerProfile(server, content, profiles, star);
  registerAssess(server, content, profiles, new AssessmentStore(cache), star, () => new Date());
  registerGuideDemand(server, content, profiles, star);
  registerRoleplay(server, content, profiles, star);
  registerFeedback(server, content, new FeedbackStore(cache), () => new Date());
  return server;
}
