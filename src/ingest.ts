// ingest.ts
import fs from "fs";
import path from "path";
import {glob} from "glob";
import db from "./db";

import { createEmbedding } from "./embedding";

export async function ingestFolder(folder: string) {
    const files = glob.sync(path.join(folder, "**/*.txt"));
    for (const filePath of files) {
        const fileName = path.basename(filePath);
        const content = fs.readFileSync(filePath, "utf-8");

        // Split paragrafi
        const paragraphs = content.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);

        for (const p of paragraphs) {
            const embedding = await createEmbedding(p);
            const embeddingBuffer = Buffer.from(embedding.buffer);

            // Salva nella tabella base
            const insertBase = db.prepare("INSERT INTO paragraphs (file_name, paragraph, embedding) VALUES (?, ?, ?)");
            insertBase.run(fileName, p, embeddingBuffer);

            // Salva nell'indice vettoriale
            const lastId = (db.prepare("SELECT last_insert_rowid() as id").get() as { id: number }).id;
            db.prepare("INSERT INTO paragraph_index(rowid, embedding) VALUES (CAST(? AS INTEGER), ?)").run(Number(lastId), embeddingBuffer);
        }
    }
}

(async () => {
    await ingestFolder("./data");
    console.log("Ingestion completata.");
})();


