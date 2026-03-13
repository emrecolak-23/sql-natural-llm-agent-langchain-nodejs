import initSqlJs from "sql.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "..", "db.sqlite");

const SQL = await initSqlJs();
const fileBuffer = fs.readFileSync(dbPath);
const db = new SQL.Database(fileBuffer);

const listTables = () => {
  const result = db.exec("SELECT name FROM sqlite_master WHERE type='table';");
  return result.length > 0 ? result[0].values.map((row) => row[0]) : [];
};

const describeTableFromDB = (tableNames: string) => {
  const tables = tableNames.split(",").map((t) => t.trim());
  const results = tables.map((table) => {
    const columns = runQuery(`PRAGMA table_info(${table})`);
    const columnNames = columns.map((col) => col[1]);
    return `${table}: ${columnNames.join(", ")}`;
  });
  return results.join("\n");
};

const runQuery = (query: string) => {
  const result = db.exec(query);
  return result.length > 0 ? result[0].values : [];
};

const runQueryTool = () =>
  tool(
    (input: { query: string }) => {
      const results = runQuery(input.query);
      return JSON.stringify(results);
    },
    {
      name: "run_sqlite_query",
      description:
        "Run a SQLite query against the database to answer questions about data.",
      schema: z.object({
        query: z.string().describe("The SQL query to run"),
      }),
    },
  );

const describeTables = tool(
  (input: { tableNames: string }) => describeTableFromDB(input.tableNames),
  {
    name: "describe_tables",
    description: "Describe the tables in the database",
    schema: z.object({
      tableNames: z.string().describe("The name of the tables in the database"),
    }),
  },
);

export {
  db,
  runQuery,
  runQueryTool,
  listTables,
  describeTables,
  describeTableFromDB,
};
