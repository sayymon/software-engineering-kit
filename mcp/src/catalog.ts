// SPDX-License-Identifier: MIT
// Names and descriptions of the tools and prompts of sek-mcp, in the order the MCP page of the site shows them (spec
// servidor-mcp, task 16). The descriptions are the ones the server registers, so the page follows the code; a test checks
// this list against what the server lists over the protocol.
import { ASSESS_DESCRIPTION } from './tools/assess.js';
import { FEEDBACK_DESCRIPTION } from './tools/feedback.js';
import { GUIDE_DEMAND_DESCRIPTION } from './tools/guide-demand.js';
import { PROFILE_DESCRIPTION } from './tools/profile.js';
import { DESCRIPTIONS } from './tools/read.js';
import { PROMPT_DESCRIPTIONS, ROLEPLAY_DESCRIPTION } from './tools/roleplay.js';
import { SUGGEST_DESCRIPTION } from './tools/suggest.js';
import { SYNC_DESCRIPTION } from './tools/sync.js';

export type Entry = { name: string; description: string };

export const TOOLS: readonly Entry[] = [
  { name: 'search', description: DESCRIPTIONS.search },
  { name: 'read_note', description: DESCRIPTIONS.read_note },
  { name: 'read_flow', description: DESCRIPTIONS.read_flow },
  { name: 'get_relations', description: DESCRIPTIONS.get_relations },
  { name: 'guide_demand', description: GUIDE_DEMAND_DESCRIPTION },
  { name: 'profile', description: PROFILE_DESCRIPTION },
  { name: 'roleplay', description: ROLEPLAY_DESCRIPTION },
  { name: 'assess', description: ASSESS_DESCRIPTION },
  { name: 'feedback', description: FEEDBACK_DESCRIPTION },
  { name: 'suggest', description: SUGGEST_DESCRIPTION },
  { name: 'sync', description: SYNC_DESCRIPTION },
];

export const PROMPTS: readonly Entry[] = Object.entries(PROMPT_DESCRIPTIONS).map(([name, description]) => ({ name, description }));
