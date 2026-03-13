import { StructuredTool } from "@langchain/core/tools";
import { z } from "zod";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

class GenerateHtmlReport extends StructuredTool {
  name = "write_report";
  description =
    "Write a HTML report to disk. Whenever someone asks for a report";
  schema = z.object({
    filename: z.string().describe("The filename to write the report to"),
    html: z.string().describe("The HTML content to write to the report"),
  });

  async _call(input: { filename: string; html: string }): Promise<string> {
    const reportPath = path.join(__dirname, input.filename);
    fs.writeFileSync(reportPath, input.html);
    return reportPath;
  }
}

const generateHtmlReport = new GenerateHtmlReport();

export { generateHtmlReport };
