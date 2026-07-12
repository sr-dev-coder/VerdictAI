import "dotenv/config"
import OpenAI from "openai"
import { GoogleGenAI } from '@google/genai'

const geminiClient = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
})

const generateByOpenAi = async (prompt) =>{
    const response = await client.responses.create({
        model: "gpt-4o-mini",
        input: prompt
    })

   return response?.output_text
}

const generateByGeminiAi = async (prompt) => {
    const response = await geminiClient.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
  });

  return response.text
}

const collectResponses = async (prompt) => {
    try{
        const [openAiResponse, geminiAiResponse] = await Promise.allSettled([
            generateByOpenAi(prompt),
            generateByGeminiAi(prompt)
        ])

        return {
            openai: openAiResponse,
            geminiai: geminiAiResponse
        }
    }catch(err){
        console.error(err)
    }
}

const finalOutput = async (prompt)=> {
    const res = await collectResponses(prompt)

   const SYSTEM_PROMPT = `
        You are an expert AI evaluator.

        Your job is to compare multiple AI responses to the same question.

        Rules:
        - Check factual correctness.
        - Ignore repeated information.
        - Merge the strongest parts of each answer.
        - If one answer is clearly better, prefer it.
        - If both contain useful information, combine them naturally.
        - Never mention OpenAI or Gemini in the final answer.
        - Return only the final answer.

        OpenAI Response:
        ${res.openai || 'No Response' }

        Gemini Response:
        ${res.geminiai || 'No Response' }

    `;
    const llmresponse  = await client.chat.completions.create({
        model: "gpt-4o",
        messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: 'user', content: prompt }
        ]
    })
    console.log(llmresponse?.choices[0]?.message?.content)
   return llmresponse?.choices[0]?.message?.content
}

finalOutput("Tell me about the earth in short")
