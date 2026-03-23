import "dotenv/config";
import OpenAI from "openai";

// Our first message to GPT and back!
// This is the foundation everything else builds on.

const openai = new OpenAI(); // reads OPENAI_API_KEY from .env

async function main() {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "user", content: "What are 3 things I should do today?" },
    ],
  });

  // GPT's reply lives in choices[0].message.content
  console.log("GPT says:\n", response.choices[0].message.content);

  // finish_reason tells us WHY GPT stopped
  // "stop" = it finished naturally
  console.log("\nFinish reason:", response.choices[0].finish_reason);
}

main();
