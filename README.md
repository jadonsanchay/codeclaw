# 🦞 codeclaw

A beautiful, interactive CLI developer agent scaffolding built with **Bun** and **TypeScript**. 

`codeclaw` is designed to be a lightweight, local terminal assistant that helps developers transition between raw CLI interactions, structured planning modes, autonomous agent executions, and remote Telegram integrations.

---

## ✨ Features

- **🎨 Modern TUI / CLI Entry**: Includes a high-fidelity shadowed ASCII banner generated using `figlet` and styled dynamically with custom `chalk` hex colors.
- **⚡ Fast Runtime**: Powered by **Bun** for near-instant startup and execution.
- **💬 Interactive Prompts**: Powered by `@clack/prompts` to guide the user seamlessly through modes.
- **🛠️ Modular Modes**:
  - **CLI Mode**: An interactive menu supporting multiple agent sub-modes:
    - 🤖 **Agent Mode**: Autonomous execution sub-mode (scaffolded).
    - 📝 **Plan Mode**: Implementation and architectural plan builder (scaffolded).
    - ❓ **Ask Mode**: Conversational Q&A sub-mode (scaffolded).
  - **Telegram Mode**: Planned Telegram bot integration for remote operations.

---

## 🚀 Getting Started

### Prerequisites

You need [Bun](https://bun.sh/) installed on your machine.

### Installation

1. Clone this repository (once pushed):
   ```bash
   git clone <your-repository-url>
   cd codeclaw
   ```

2. Install the dependencies:
   ```bash
   bun install
   ```

### Running the Application

To start the TUI program locally:

```bash
bun run index.ts wakeup
```

Alternatively, you can link the binary and run:
```bash
bun link
codeclaw-build wakeup
```

---

## 📁 Project Structure

```text
codeclaw/
├── modes/
│   └── cli.ts        # Interactive CLI sub-modes (Agent, Plan, Ask)
├── tui/
│   └── wakeup.ts     # Startup banner and main menu prompt selection
├── index.ts          # CLI Entrypoint using Commander.js
├── package.json      # Dependencies and package metadata
├── tsconfig.json     # TypeScript configuration
└── README.md         # Project documentation
```

---

## ⚙️ Configuration & Tech Stack

- **Runtime & Package Manager**: [Bun](https://bun.sh/)
- **CLI Commands Parser**: [Commander.js](https://github.com/tj/commander.js)
- **TUI & Prompts**: [@clack/prompts](https://github.com/natemoo-re/clack)
- **Visuals & Styling**: `chalk` (for custom terminal coloring) and `figlet` (for ASCII text generation)

---

## 🔮 Roadmap

- [ ] Connect agent sub-modes to LLM providers (Google Gemini / OpenAI).
- [ ] Implement remote control via Telegram bot integration.
- [ ] Introduce file workspace reading and editing capabilities.
- [ ] Add support for customizable system prompts.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
