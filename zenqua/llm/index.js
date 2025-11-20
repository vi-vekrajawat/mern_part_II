import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync"
const ai = new GoogleGenAI({ apiKey: "AIzaSyCHFP9mmmr4j2z9H_m-1CoHESw0O0rn9wY" });

const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    history: [],

})

async function main() {
    const userQue = readlineSync.question("Ask me anything.......->")
    const response = await chat.sendMessage({
        message: userQue
    })
    console.log(response.text)
    main()
}
 main();