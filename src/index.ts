import "dotenv/config";
import { runAgent } from "./agent.js";
import { SYSTEM_PROMPT } from "./prompts.js";

runAgent(
  "Add these tasks: buy milk, finish presentation, call doctor, water plants. Then prioritize them for me.",
  SYSTEM_PROMPT,
);
