# my-rag-sqlite

![rag](./doc/rag.png)

Un semplice sistema di Retrieval-Augmented Generation (RAG) basato su Node.js, TypeScript, SQLite e Ollama.

## Funzionalità
- Estrae paragrafi da file `.txt` in una cartella e li indicizza in SQLite con estensione vettoriale (`sqlite-vec`).
- Genera embedding tramite Ollama (`mxbai-embed-large:latest`).
- Permette la ricerca semantica tramite query vettoriali.

## Comandi principali

- **Ingestione dati**:
  ```sh
  npm run ingest
  ```
  Estrae e indicizza i paragrafi dalla cartella `data/`.

- **Chat/search**:
  ```sh
  npm run chat
  ```
  Avvia una sessione di chat che usa la ricerca semantica sui dati indicizzati.


## Configurazione modelli Ollama
Crea un file `.env` nella root del progetto per specificare i modelli da usare:

```
OLLAMA_EMBED_MODEL=mxbai-embed-large:latest
OLLAMA_CHAT_MODEL=gemma3:4b
```

Se non specificato, verranno usati i valori di default indicati sopra.

## Requisiti
- Node.js >= 18
- Ollama installato e in esecuzione

## Note
- Gli embedding devono avere la stessa dimensione della tabella vettoriale (default: 1024 per `mxbai-embed-large:latest`).
- Per problemi con l'estensione `sqlite-vec`, consultare la [documentazione ufficiale](https://alexgarcia.xyz/sqlite-vec/js.html) e l'[esempio](https://github.com/stephenc222/example-sqlite-vec-tutorial/blob/main/db.ts).
- Al momento sqlite-vec non pare funzionare con Deno 2.4.2 (non si installa)
