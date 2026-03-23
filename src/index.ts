import "dotenv/config";
import OpenAI from "openai";
import { TOOLS } from "./tools.js";

// Now GPT can SEE our tools. Let's ask it something that needs a tool.
// Watch the finish_reason — it changes to "tool_calls" when GPT wants a tool.

const openai = new OpenAI();

async function main() {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    tools: TOOLS, // ← GPT can see these tools
    messages: [
      { role: "user", content: "Add 'buy milk' to my todo list" },
    ],
  });

  const choice = response.choices[0];
  console.log("Finish reason:", choice.finish_reason);

  // When GPT wants a tool, it tells us which one and with what input
  if (choice.message.tool_calls) {
    for (const call of choice.message.tool_calls) {
      console.log(`\nGPT wants to call: ${call.function.name}`);
      console.log("With input:", call.function.arguments);
    }
  }
}

main();
