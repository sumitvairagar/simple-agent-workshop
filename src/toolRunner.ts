import OpenAI from "openai";

// Our simple in-memory todo list
const todos: { task: string; done: boolean }[] = [];

function addTodo(task: string): string {
  todos.push({ task, done: false });
  return `Added: "${task}"`;
}

function listTodos(): string {
  if (todos.length === 0) return "Todo list is empty.";
  return todos
    .map((t, i) => `${i + 1}. [${t.done ? "✅" : " "}] ${t.task}`)
    .join("\n");
}

function markDone(task: string): string {
  const todo = todos.find((t) => t.task.toLowerCase().includes(task.toLowerCase()));
  if (!todo) return `Task not found: "${task}"`;
  todo.done = true;
  return `Done: "${todo.task}" ✅`;
}

// A tool that calls GPT under the hood — agent inside an agent! 🪆
async function prioritize(): Promise<string> {
  console.log("  🪆 Calling GPT-mini to prioritize...");
  const openai = new OpenAI();

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini", // cheaper model for sub-tasks
    messages: [
      {
        role: "user",
        content: `Reorder these tasks by priority (most urgent first) and explain why:\n${listTodos()}`,
      },
    ],
  });

  return response.choices[0].message.content ?? "Could not prioritize.";
}

// When GPT asks for tools, we run them and send results back
export async function runTools(
  toolCalls: OpenAI.Chat.ChatCompletionMessageToolCall[],
) {
  const results = [];

  for (const call of toolCalls) {
    const args = JSON.parse(call.function.arguments);
    let result: string;

    switch (call.function.name) {
      case "add_todo":    result = addTodo(args.task); break;
      case "list_todos":  result = listTodos(); break;
      case "mark_done":   result = markDone(args.task); break;
      case "prioritize":  result = await prioritize(); break;
      default:            result = `Unknown tool: ${call.function.name}`;
    }

    console.log(`  🔧 ${call.function.name} → ${result}`);
    results.push({ role: "tool" as const, tool_call_id: call.id, content: result });
  }

  return results;
}
