import {ChatGroq} from "@langchain/groq"
import dotenv from "dotenv"
dotenv.config()

const model =   new ChatGroq({
    model:"qwen/qwen3.8-27b",
    apiKey:process.env.GROQ_API_KEY
})

const response =await model.invoke("hello how are you")
console.log(response.content)