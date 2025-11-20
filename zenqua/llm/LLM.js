import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync"
const ai = new GoogleGenAI({apiKey:"AIzaSyCHFP9mmmr4j2z9H_m-1CoHESw0O0rn9wY"});

const History = []
async function Chatting(userQue) {
    History.push({
        role:"user",
        parts:[{text:userQue}]
    })
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: History,
  });

  History.push({
        role:"user",
        parts:[{text:response.text}]
    })
  console.log(response.text);
}


async function main(){
    const userQue = readlineSync.question("Ask me anything.......->")
    await Chatting(userQue)
    main()
}
await main();