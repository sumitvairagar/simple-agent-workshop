# Simple AI Agent Workshop

Build an AI agent from scratch — one step at a time.

We'll build a **Todo Assistant** that can add tasks, list them, mark them done,
and even prioritize them using AI. Along the way you'll learn the core pattern
behind every AI agent: **it's just a loop**.

## What you'll learn

1. How to call GPT from code
2. How conversation memory works
3. How streaming makes responses feel instant
4. How to give GPT tools (functions it can call)
5. How to execute those tools
6. **The agent loop** — the heart of every AI agent
7. How system prompts shape behaviour
8. How to stream the final answer
9. How agents can call other agents (nested GPT calls)

## Run

```bash
cp .env.example .env   # add your OpenAI API key
npm install
npm start
```

## Workshop Demo Mode

Navigate through the workshop step-by-step:

```bash
./simple-agent-workshop-demo.sh
```

Commands: `n` (next) | `p` (prev) | `l` (list) | `g <num>` (goto) | `q` (quit)
