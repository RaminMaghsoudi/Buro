const sql = require("better-sqlite3");
const db = sql("buro.db");

db.prepare(
  `
   CREATE TABLE IF NOT EXISTS price (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       slug TEXT NOT NULL,
       service TEXT NOT NULL,
       service_type TEXT NOT NULL,
       pricevalue INTEGER NOT NULL,
       description TEXT,
       instructions TEXT,
       creator TEXT,
       image TEXT,
       date TEXT,
       status TEXT,
       detailes TEXT
    )
`,
).run();
async function initData() {
  const stmt = db.prepare(`
      INSERT INTO price VALUES (
         null,
         @slug,
         @service,
         @service_type,
         @pricevalue,
         @description,
         @instructions,
         @creator,
         @image,
         @date,
         @status,
         @detailes
      )
   `);
}

initData();
