// db.ts
import Database from "better-sqlite3";
import * as sqliteVec from "sqlite-vec";
import path from "path";

const dbPath = path.join(process.cwd(), "rag.db");
const db = new Database(dbPath);

// Carica estensione sqlite-vec
sqliteVec.load(db);

// Crea tabella se non esiste
db.exec(`
CREATE TABLE IF NOT EXISTS paragraphs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    file_name TEXT,
    paragraph TEXT,
    embedding BLOB
);
CREATE VIRTUAL TABLE IF NOT EXISTS paragraph_index USING vec0(embedding float [1024]);
`);

const result = db.prepare("SELECT vec_version() AS vec_version").get() as { vec_version: string };
console.log(`DB inizialized with sqlite-vec version: ${result.vec_version}`);

export default db;
