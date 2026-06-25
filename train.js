import dotenv from "dotenv";
import { ChromaClient, OpenAIEmbeddingFunction } from "chromadb";
import Database from "better-sqlite3";

const db = new Database("./db.sqlite");
dotenv.config();

const embedder = new OpenAIEmbeddingFunction({
  openai_api_key: process.env.OPENAI_KEY,
  openai_model: "text-embedding-3-small",
});

const chroma = new ChromaClient({
    path: "http://65.109.96.6:8025",
    auth: {
        provider: "token",
        credentials: process.env.CHROMA_TOKEN
    }
});

let ExampleCollection = await chroma.getOrCreateCollection({
    name: "ExampleCollection",
    embeddingFunction: embedder,
})

await ExampleCollection.add({
    ids: ["example-5"],
    metadatas: [{description: "get all monsters with a level under 5"}],
    documents: ["SELECT * FROM cards WHERE level < 5"]
})
//console.log(await ExampleCollection.get())