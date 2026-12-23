import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";
import rl from "readline/promises";

dotenv.config();

const readline = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// readline is the package use for the only the input taking from the terminal

const model = new ChatGroq({
  model: "qwen/qwen3.8-27b",
  apiKey: process.env.GROQ_API_KEY,
});

// const response =await model.invoke("hello how are you")
// console.log(response.content)

while (true) {
  const userInput = await readline.question("Enter the input: ");
  const stream = await model.stream([
    {
      role: "user",
      content: userInput,
    },
  ]);
 for await(const chunk of stream){
    // console.log(chunk.text)
    process.stdout.write(chunk.text)
 }
 process.stdout.write("\n")
}
