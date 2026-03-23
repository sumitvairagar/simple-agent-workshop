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

Navigate through the workshop step-by-step using the demo script:

```bash
# Download the demo script to the parent directory
cd ..
curl -O https://raw.githubusercontent.com/YOUR_USERNAME/simple-agent-workshop/main/simple-agent-workshop-demo.sh
chmod +x simple-agent-workshop-demo.sh

# Run the demo
./simple-agent-workshop-demo.sh
```

Commands:
- `n` or `next` - Go to next step
- `p` or `prev` - Go to previous step  
- `l` or `list` - List all steps
- `g <num>` or `goto <num>` - Jump to specific step
- `r` or `reset` - Go back to step 1
- `e` or `end` - Jump to final step
- `q` or `quit` - Exit demo and return to main branch
