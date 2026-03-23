import "dotenv/config";
import OpenAI from "openai";

// GPT has NO memory between calls — every request starts fresh.
// So we keep a messages array and send the full conversation every time.

const openai = new OpenAI();

const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [];

async function chat(userMessage: string) {
  // 1. Push the user message into history
  messages.push({ role: "user", content: userMessage });

  // 2. Call the API with the FULL history
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages,
  });

  const reply = response.choices[0].message.content!;

  // 3. Push GPT's reply into history too — never skip this!
  messages.push({ role: "assistant", content: reply });

  return reply;
}

async function main() {
  console.log("Turn 1:");
  console.log(await chat("My name is Alex. I need to buy groceries today."));

  console.log("\nTurn 2 (GPT should remember my name):");
  console.log(await chat("What's my name and what did I need to do?"));
}

main();
