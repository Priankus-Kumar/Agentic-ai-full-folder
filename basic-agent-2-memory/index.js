import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";
import rl from "readline/promises";

dotenv.config();

const readline = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const model = new ChatGroq({
  model: "qwen/qwen3.8-27b",
  apiKey: process.env.GROQ_API_KEY,
});

// save the message history.
const message = [];

while (true) {
  const userInput = await readline.question("Enter the input: ");

  message.push({
    role: "user",
    content: userInput,
  });
  const stream = await model.stream(message);

  // save the response fromthe LLm large language model
  let airesponse = "";
  for await (const chunk of stream) {
    airesponse += chunk.text;
    process.stdout.write(chunk.text);
  }
  message.push({
    role: "assistant",
    content: airesponse,
  });
  process.stdout.write("\n");
}
