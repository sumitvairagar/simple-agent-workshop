#!/bin/bash

# Simple AI Agent Workshop Demo Navigation Script
# Run this from the parent directory of the workshop repo

REPO_DIR="simple-agent-workshop"
STATE_FILE=".simple_workshop_state"

COMMITS=(
  "327a25f:chore: set up the project skeleton"
  "3a4ab20:chore: add dependencies and TypeScript config"
  "4deed8c:feat: say hello to GPT 👋"
  "8722c5e:feat: give GPT a memory with conversation history"
  "ac86a29:feat: stream GPT's reply word by word ✨"
  "fe19ccb:feat: give GPT tools to work with 🔧"
  "30e81cb:feat: actually run the tools GPT asks for 🏃"
  "b77faf2:feat: the agent loop — this is where the magic happens 🤖"
  "45f969a:feat: add a system prompt to guide the agent's behaviour"
  "d56f7f2:feat: stream the final answer to the user in real time"
  "6190fcb:feat: add a prioritize tool that calls GPT under the hood 🪆"
)

if [ ! -d "$REPO_DIR" ]; then
  echo "❌ Error: $REPO_DIR directory not found"
  echo "   Run this script from the parent directory of the workshop repo"
  exit 1
fi

get_current_step() {
  if [ -f "$STATE_FILE" ]; then
    cat "$STATE_FILE"
  else
    echo "0"
  fi
}

set_current_step() {
  echo "$1" > "$STATE_FILE"
}

show_step() {
  local step=$1
  local total=${#COMMITS[@]}
  local commit_info="${COMMITS[$step]}"
  local hash="${commit_info%%:*}"
  local message="${commit_info#*:}"

  echo ""
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "  Step $((step + 1))/$total"
  echo "  $message"
  echo "  Commit: $hash"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo ""
}

checkout_step() {
  local step=$1
  local commit_info="${COMMITS[$step]}"
  local hash="${commit_info%%:*}"

  cd "$REPO_DIR" || exit 1

  git reset --hard -q 2>/dev/null
  git clean -fd -q 2>/dev/null

  git checkout "$hash" -q 2>&1 >/dev/null
  local result=$?

  cd ..

  if [ $result -eq 0 ]; then
    set_current_step "$step"
    show_step "$step"

    if [ -f "$REPO_DIR/package.json" ]; then
      echo "📦 Installing dependencies..."
      cd "$REPO_DIR"
      npm install --silent 2>/dev/null
      cd ..
    fi
  else
    echo "❌ Failed to checkout commit $hash"
    return 1
  fi
}

list_steps() {
  echo ""
  echo "📚 Workshop Steps:"
  echo ""
  local current=$(get_current_step)
  for i in "${!COMMITS[@]}"; do
    local commit_info="${COMMITS[$i]}"
    local message="${commit_info#*:}"
    if [ $i -eq $current ]; then
      echo "  ▶ $((i + 1)). $message"
    else
      echo "    $((i + 1)). $message"
    fi
  done
  echo ""
}

show_menu() {
  echo ""
  echo "Commands: [n]ext | [p]rev | [l]ist | [g]oto <num> | [r]eset | [e]nd | [q]uit"
  echo -n "→ "
}

interactive_mode() {
  rm -f "$STATE_FILE"
  echo "🎬 Starting demo from the beginning..."
  checkout_step 0

  while true; do
    show_menu
    read -r cmd arg

    case "$cmd" in
      n|next)
        current=$(get_current_step)
        next=$((current + 1))
        if [ $next -ge ${#COMMITS[@]} ]; then
          echo "⚠️  Already at the last step!"
        else
          checkout_step "$next"
        fi
        ;;
      p|prev)
        current=$(get_current_step)
        prev=$((current - 1))
        if [ $prev -lt 0 ]; then
          echo "⚠️  Already at the first step!"
        else
          checkout_step "$prev"
        fi
        ;;
      l|list)
        list_steps
        current=$(get_current_step)
        show_step "$current"
        ;;
      g|goto)
        if [ -z "$arg" ]; then
          echo "Usage: g <step_number>"
          list_steps
        else
          step=$((arg - 1))
          if [ $step -lt 0 ] || [ $step -ge ${#COMMITS[@]} ]; then
            echo "❌ Invalid step number. Must be between 1 and ${#COMMITS[@]}"
          else
            checkout_step "$step"
          fi
        fi
        ;;
      r|reset)
        checkout_step 0
        ;;
      e|end)
        checkout_step $((${#COMMITS[@]} - 1))
        ;;
      q|quit|exit)
        echo ""
        echo "🏁 Returning to main branch..."
        cd "$REPO_DIR"
        git reset --hard -q 2>/dev/null
        git clean -fd -q 2>/dev/null
        git checkout main -q 2>/dev/null
        cd ..
        rm -f "$STATE_FILE"
        echo "✅ Demo ended. You're back on main."
        echo ""
        exit 0
        ;;
      "")
        continue
        ;;
      *)
        echo "❌ Unknown command: $cmd"
        ;;
    esac
  done
}

interactive_mode
