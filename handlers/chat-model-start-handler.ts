import { BaseCallbackHandler } from "@langchain/core/callbacks/base";
import { BaseMessage } from "@langchain/core/messages";
import { boxenPrint } from "../utils/boxen-print.ts";

class ChatModelStartHandler extends BaseCallbackHandler {
  name = "ChatModelStartHandler";

  handleChatModelStart(_: any, messages: BaseMessage[][]) {
    console.log(
      "\n\n\n========= Sending Messages to the Model =========\n\n\n",
    );
    for (const message of messages[0]) {
      const text = message.text;
      if (message.type === "system") {
        boxenPrint(text, "System Message", "green");
      } else if (message.type === "human") {
        boxenPrint(text, "User Message", "blue");
      } else if (
        message.type === "ai" &&
        message.additional_kwargs.tool_calls?.length
      ) {
        for (const call of message.additional_kwargs.tool_calls) {
          boxenPrint(
            `Running tool ${call.function.name} with args ${call.function.arguments}`,
            "Tool Call",
            "cyan",
          );
        }
      } else if (message.type === "ai") {
        boxenPrint(text, "Assistant Message", "magenta");
      } else if (message.type === "function") {
        boxenPrint(text, "Function Result", "yellow");
      } else {
        boxenPrint(text, message.type, "red");
      }
    }
  }
}

export { ChatModelStartHandler };
