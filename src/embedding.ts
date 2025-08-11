import ollama from 'ollama';

/**
 * Generates embeddings for the given text.
 */
export async function createEmbedding(content: string) {
    const model = process.env.OLLAMA_EMBED_MODEL || "mxbai-embed-large:latest";
    const res = await ollama.embed({
        model,
        truncate: true,
        input: content,
    });
    return new Float32Array(res.embeddings.flat()); // Convert to binary
}