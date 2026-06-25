import dotenv from "dotenv"
import { ChromaClient, OpenAIEmbeddingFunction } from "chromadb";
import Database from "better-sqlite3";
import OpenAI from "openai";
const db = new Database("./db.sqlite");
dotenv.config();

const query = "Which sky striker link monster is a water attribute monster?"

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

const collection = await chroma.getCollection({
    name: "ExampleCollection",
    embeddingFunction: embedder,
})

const RelevantExamples = await collection.query({
    queryTexts: [query],
    nResults: 5
})

const prompt = `
The user provides a question and you provide SQL. You will only respond with SQL code (SELECT statements only) and not with any explanations.
Respond with only SQL code. Do not answer with any explanations -- just the code.
You may use the following DDL statements as a reference for what tables might be available.

CREATE TABLE cards (
    id INTEGER PRIMARY KEY,
    name TEXT,
    type TEXT,
    frameType TEXT,
    desc TEXT,
    ygoprodeck_url TEXT,
    atk INTEGER,
    def INTEGER,
    level INTEGER,
    race TEXT,
    attribute TEXT,
    archetype TEXT,
    scale INTEGER,
    linkval INTEGER,
    linkmarkers TEXT
);

Example queries:
${RelevantExamples.documents[0].join("\n")}
`.trim()

const openai = new OpenAI({
    apiKey: process.env.OPENAI_KEY
})
console.log("vector query: ", RelevantExamples)
console.log("prompt: ", prompt)

const completion = await openai.chat.completions.create({
    messages: [
        {
        role: "system",
        content: prompt,
        },
        {
            role: "user",
            content: `question: ${query}`,
        }
],
model: "gpt-4-turbo-preview"
})

const AIResult = completion.choices[0].message.content.replace(/^```sql|```$/g, '');
console.log("-------------------------------------------------------------------")
console.log("Resulting query:", AIResult);

try {
    const data = db.prepare(AIResult).all()
    console.log("-----------------------------------------------------------------------")
    console.log("data: ", data)
    db.close()
} catch (error) {
    console.log(error)
    db.close()
}