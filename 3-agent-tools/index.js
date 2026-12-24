import { ChatGroq } from "@langchain/groq";
import rl from "readline/promises";
import { tool, createAgent } from "langchain";
import * as z from "zod";

import dotenv from "dotenv";
dotenv.config();

const events = [];

const createEventTool = tool(
  async function ({ date, title, description }) {
    console.log("create event: ", { date, title, description });
    events.push({
      date,
      title,
      description,
    });
    return "event created";
  },
  {
    name: "CreateEvent",
    description: "Creates a new event with a date, title, and description",
    schema: z.object({
      date: z.string(),
      title: z.string(),
      description: z.string(),
    }),
  },
);

const getEventTool = tool(
  async function ({}) {
    console.log("retrieve events: ", events);
    return events;
  },
  {
    name: "getEvents",
    description: "Retrieves all events",
    schema: z.object({}),
  },
);

/**
 * basic code
 * @readline =>use for cli input or output
 * @Chatgroq =>use for model
 * @message and @answer use for msg backup
 */
const readline = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const model = new ChatGroq({
  model: "qwen/qwen3.8-27b",
  apiKey: process.env.GROQ_API_KEY,
});

const messages = [];

const agent = createAgent({
  model,
  tools: [createEventTool, getEventTool],
});

while (true) {
  const userInput = await readline.question("Enter the input:");

//   messages.push({
//     role: "user",
//     content: userInput,
//   });

 const stream = await agent.stream({
        messages: [
            {
                role: "user",
                content: userInput
            },
        ]
    }, { streamMode: "messages" })

  let answer = "";

  for await (const [chunk] of stream) {
    answer += chunk.text;
    process.stdout.write(chunk.text);
  }

  messages.push({
    role: "assistant",
    content: answer,
  });

  process.stdout.write("\n");
}
