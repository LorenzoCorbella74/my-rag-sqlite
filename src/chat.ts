
import ollama from 'ollama';
import { search } from "./search";

const MODEL = process.env.OLLAMA_CHAT_MODEL || "gemma3:4b";

export async function chatWithContext(question: string) {
    const contextChunks = await search(question, 5);
    const contextText = contextChunks.map((c: { paragraph: string }) => c.paragraph).join("\n\n");

    const prompt = `
        Sei un assistente. Usa esclusivamente ßle informazioni seguenti per rispondere alla domanda.
        Se non sai, dì che non lo sai.

        Contesto:s
        ${contextText}

        Domanda: ${question}
    `;
    const response = await ollama.chat({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        stream: false,
    });
    return response.message.content;
}
