# LangChain SQL Agent

AI agent that queries a SQLite database using natural language and generates HTML reports. Built with LangChain, LangGraph, and OpenAI.

## Features

- **Natural language to SQL** — Ask questions in plain English, the agent translates them to SQL queries
- **Multi-tool agent** — SQL execution, table schema inspection, and HTML report generation
- **Conversation memory** — Uses LangGraph's MemorySaver for multi-turn conversations
- **Structured output** — Zod schema for consistent response format
- **Pretty CLI output** — Custom callback handler with boxen for readable console output

## Tech Stack

- [LangChain](https://langchain.com/) — LLM orchestration
- [LangGraph](https://langchain-ai.github.io/langgraph/) — Agent workflow & checkpointing
- [OpenAI GPT-4o-mini](https://platform.openai.com/docs/models) — Language model
- [sql.js](https://sql.js.org/) — SQLite in the browser/Node.js
- [Zod](https://zod.dev/) — Schema validation
- [TypeScript](https://www.typescriptlang.org/)

## Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- OpenAI API key

## Setup

### 1. Clone and install

```bash
git clone <your-repo-url>
cd agents
pnpm install
```

### 2. Environment variables

Create a `.env` file in the project root:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Database

Place a `db.sqlite` file in the project root, or create one with sample data:

```bash
# Create sample database with sqlite3
sqlite3 db.sqlite <<EOF
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, amount REAL, created_at TEXT);
INSERT INTO users VALUES (1, 'Alice', 'alice@example.com');
INSERT INTO users VALUES (2, 'Bob', 'bob@example.com');
INSERT INTO orders VALUES (1, 1, 99.99, '2024-01-15');
INSERT INTO orders VALUES (2, 2, 149.50, '2024-01-16');
EOF
```

## Usage

```bash
pnpm dev
```

The agent runs with example prompts: it queries order count, generates an HTML report, then does the same for users. Modify the prompts in `app.ts` to try your own questions.

### Example questions

- "How many users are there in the database?"
- "How many orders are there? Write the result to an html report"
- "What is the total amount of all orders?"

## Project Structure

```
├── app.ts                 # Main entry, agent setup
├── handlers/
│   └── chat-model-start-handler.ts  # Custom callback for CLI output
├── tools/
│   ├── sql.ts             # SQLite query & describe_tables tools
│   ├── report.ts          # HTML report generation tool
│   └── *.html             # Generated reports
├── utils/
│   └── boxen-print.ts     # Pretty console formatting
└── db.sqlite              # SQLite database (create locally)
```

## License

ISC
