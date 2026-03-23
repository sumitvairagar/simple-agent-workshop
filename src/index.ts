import "dotenv/config";
import OpenAI from "openai";

// Instead of waiting for the full response, tokens appear as GPT writes them.
// This makes everything feel alive and instant.

const openai = new OpenAI();

async function main() {
  const stream = await openai.chat.completions.create({
    model: "gpt-4o",
    stream: true, // ← the only change from before
    messages: [
      { role: "user", content: "Give me a 5-item grocery list with emojis." },
    ],
  });

  // Each chunk carries a small piece of new text
  for await (const chunk of stream) {
    const text = chunk.choices[0]?.delta?.content ?? "";
    process.stdout.write(text); // print each word as it arrives
  }

  console.log("\n\n--- Stream complete ---");
}

main();
