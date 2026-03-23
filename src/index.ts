import "dotenv/config";
import { runAgent } from "./agent.js";
import { SYSTEM_PROMPT } from "./prompts.js";

// Now with a system prompt — GPT follows a clear process every time
runAgent(
  "Add buy milk, walk the dog, and call mom. Then mark buy milk as done and show me the list.",
  SYSTEM_PROMPT,
);
