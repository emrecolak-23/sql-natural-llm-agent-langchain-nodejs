import "dotenv/config";
import { ChatOpenAI } from "@langchain/openai";
// import {
//   ChatPromptTemplate,
//   HumanMessagePromptTemplate,
//   MessagesPlaceholder,
// } from "@langchain/core/prompts";

// import {
//   AgentExecutor,
//   createOpenAIToolsAgent,
// } from "@langchain/classic/agents";

import {
  runQueryTool,
  listTables,
  // describeTableFromDB,
  describeTables,
} from "./tools/sql.ts";
import { createAgent } from "langchain";
import { z } from "zod";
import { generateHtmlReport } from "./tools/report.ts";
import { MemorySaver } from "@langchain/langgraph";
import { ChatModelStartHandler } from "./handlers/chat-model-start-handler.ts";

const tables = listTables();
// const tableDescriptions = describeTableFromDB(tables.join(", "));
const tools = [runQueryTool(), describeTables, generateHtmlReport];

const handler = new ChatModelStartHandler();
const model = new ChatOpenAI({
  model: "gpt-4o-mini",
  callbacks: [handler],
});

// ---- old code ---- //

// const prompt = ChatPromptTemplate.fromMessages([
//   HumanMessagePromptTemplate.fromTemplate("{input}"),
//   new MessagesPlaceholder("agent_scratchpad"),
// ]);

// const agent = await createOpenAIToolsAgent({
//   llm: chat,
//   tools,
//   prompt: prompt,
// });

// const agentExecutor = new AgentExecutor({
//   agent: agent,
//   tools,
//   verbose: true,
// });

// const result = await agentExecutor.invoke({
//   input: "How many users are there in the database?",
// });

// ---- new code ---- //

const checkpointer = new MemorySaver();

const agent = createAgent({
  model,
  tools,
  checkpointer,
  responseFormat: z.object({
    query: z.string(),
    result: z.string(),
  }),
  systemPrompt: `You are an AI that has access to SQLite database.
  The Database has tables of: ${tables.join(", ")}
  Do not make any assumptions about what tables exist
  or what columns exist. Instead, use the 'describe_tables' function`,
});

const config = {
  configurable: {
    thread_id: "1",
  },
  // debug: true,
};

const result = await agent.invoke(
  {
    messages: [
      {
        role: "user",
        content:
          "How many orders are there? Write the result to an html report",
      },
    ],
  },
  config,
);

await agent.invoke(
  {
    messages: [
      {
        role: "user",
        content: "Repeat the exact same process for users",
      },
    ],
  },
  config,
);
