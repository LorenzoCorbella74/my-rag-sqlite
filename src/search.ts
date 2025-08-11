// search.ts
import db from "./db";
import { createEmbedding } from "./embedding";
import { SearchResult } from "./models";

export async function search(query: string, topK = 5): Promise<SearchResult[]> {

    const embedding = await createEmbedding(query);

    /* const rows = db.prepare(`
        SELECT p.id, p.file_name, p.paragraph, distance
        FROM paragraph_index
        JOIN paragraphs p ON p.id = paragraph_index.rowid
        WHERE paragraph_index.embedding MATCH ?
        ORDER BY distance
        LIMIT ?
    `).all(embedding, topK); */
    const rows = db.prepare(`
        SELECT p.id, p.file_name, p.paragraph, distance
        FROM paragraph_index
        JOIN paragraphs p ON p.id = paragraph_index.rowid
        WHERE paragraph_index.embedding MATCH ? AND k = ?
        ORDER BY distance
    `).all(embedding, topK);

    return rows as SearchResult[];
}
