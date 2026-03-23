import OpenAI from "openai";

// Tools tell GPT what it CAN do.
// GPT does NOT run them — it just says "please run add_todo with this input".
// We do the actual work (next step).

export const TOOLS: OpenAI.Chat.ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: "add_todo",
      description: "Add a new task to the todo list",
      parameters: {
        type: "object",
        properties: {
          task: { type: "string", description: "The task to add" },
        },
        required: ["task"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "list_todos",
      description: "Show all tasks on the todo list",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "mark_done",
      description: "Mark a task as completed",
      parameters: {
        type: "object",
        properties: {
          task: { type: "string", description: "The task to mark done" },
        },
        required: ["task"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "prioritize",
      description: "Reorder the todo list by priority using AI. Use when the user asks to prioritize or sort tasks.",
      parameters: { type: "object", properties: {} },
    },
  },
];
