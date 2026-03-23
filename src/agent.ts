import OpenAI from "openai";
import { TOOLS } from "./tools.js";
import { runTools } from "./toolRunner.js";

const openai = new OpenAI();

export async function runAgent(userMessage: string, systemPrompt?: string) {
  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [];

  if (systemPrompt) messages.push({ role: "system", content: systemPrompt });
  messages.push({ role: "user", content: userMessage });

  console.log(`🤖 Agent starting...\n`);

  // THE LOOP — run tools until GPT is done
  while (true) {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      tools: TOOLS,
      messages,
    });

    const choice = response.choices[0];
    messages.push(choice.message);

    if (choice.finish_reason === "stop") break;

    if (choice.message.tool_calls) {
      const results = runTools(choice.message.tool_calls);
      messages.push(...results);
    }
  }

  // After the loop, stream the final answer word by word
  console.log("\n📋 Summary:\n");

  const stream = await openai.chat.completions.create({
    model: "gpt-4o",
    stream: true,
    messages: [
      ...messages,
      { role: "user", content: "Give a brief summary of what you just did." },
    ],
  });

  for await (const chunk of stream) {
    process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
  }

  console.log("\n");
}
