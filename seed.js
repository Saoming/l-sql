import fs from "fs"
import Database from "better-sqlite3"

if (fs.existsSync("./db.sqlite")) fs.unlinkSync("./db.sqlite")

const db = new Database("db.sqlite");

const cardsJson = JSON.parse(fs.readFileSync("./cardlist.json"));

if (!cardsJson) console.log("invalid cardlist")

// create a new table for the cards
const tableCreate = `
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
`

db.prepare(tableCreate).run()
const columns = db.prepare('SELECT * FROM cards LIMIT 1').columns().map((col) => col.name);
const insertStmt = db.prepare(`
    INSERT INTO cards (${columns.join(', ')})
    VALUES (${columns.map(() => '?').join(', ')})
`);

// Batch insert data into the cards table
const insertBatch = db.transaction((cards) => {
    for (const card of cards) {
        try {
        const values = columns.map((col) => {
            if (col === 'linkmarkers' && Array.isArray(card[col])) {
                // Convert array to string
                return card[col].join(', ');
            }
            return card[col] || null;
        });
        insertStmt.run(...values)
        } catch {
            console.log("error with card: ", card.linkmarkers );
        }
    }
});

insertBatch(cardsJson.data);

db.close();