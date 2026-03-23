import "dotenv/config";
import OpenAI from "openai";
import { TOOLS } from "./tools.js";
import { runTools } from "./toolRunner.js";

// Now we close the loop — when GPT says "call this tool", we do it!

const openai = new OpenAI();

async function main() {
  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
    { role: "user", content: "Add 'buy milk' to my todo list" },
  ];

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    tools: TOOLS,
    messages,
  });

  const choice = response.choices[0];
  messages.push(choice.message); // always save GPT's response

  if (choice.finish_reason === "tool_calls" && choice.message.tool_calls) {
    console.log("GPT wants tools! Running them...\n");
    const results = runTools(choice.message.tool_calls);
    messages.push(...results);

    // Now call GPT again with the tool results
    const followUp = await openai.chat.completions.create({
      model: "gpt-4o",
      tools: TOOLS,
      messages,
    });

    console.log("\nGPT says:", followUp.choices[0].message.content);
  }
}

main();
