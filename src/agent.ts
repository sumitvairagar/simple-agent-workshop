import OpenAI from "openai";
import { TOOLS } from "./tools.js";
import { runTools } from "./toolRunner.js";

// THIS IS THE AGENT.
//
// The whole idea in plain English:
//   Keep asking GPT what to do next.
//   If it wants a tool → run it, give GPT the result, ask again.
//   If it says it's done → stop.
//
// That loop is what makes this an "agent" instead of a chatbot.

const openai = new OpenAI();

export async function runAgent(userMessage: string, systemPrompt?: string) {
  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [];

  if (systemPrompt) messages.push({ role: "system", content: systemPrompt });
  messages.push({ role: "user", content: userMessage });

  console.log(`🤖 Agent starting...\n`);

  // THE LOOP — this is the entire agent
  while (true) {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      tools: TOOLS,
      messages,
    });

    const choice = response.choices[0];
    messages.push(choice.message);

    // GPT is done → stop the loop
    if (choice.finish_reason === "stop") {
      console.log("\n✅ Agent done!\n");
      console.log(choice.message.content);
      return;
    }

    // GPT wants tools → run them and loop again
    if (choice.message.tool_calls) {
      const results = runTools(choice.message.tool_calls);
      messages.push(...results);
      // loop continues...
    }
  }
}
