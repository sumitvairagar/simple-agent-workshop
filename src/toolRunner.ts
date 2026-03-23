import OpenAI from "openai";

// Our simple in-memory todo list
const todos: { task: string; done: boolean }[] = [];

// The actual functions that do the work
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

// When GPT asks for tools, we run them and send results back
export async function runTools(
  toolCalls: OpenAI.Chat.ChatCompletionMessageToolCall[],
) {
  return toolCalls.map((call) => {
    const args = JSON.parse(call.function.arguments);
    let result: string;

    switch (call.function.name) {
      case "add_todo":    result = addTodo(args.task); break;
      case "list_todos":  result = listTodos(); break;
      case "mark_done":   result = markDone(args.task); break;
      default:            result = `Unknown tool: ${call.function.name}`;
    }

    console.log(`  🔧 ${call.function.name} → ${result}`);

    // tool_call_id links this result back to GPT's request
    return { role: "tool" as const, tool_call_id: call.id, content: result };
  });
}
