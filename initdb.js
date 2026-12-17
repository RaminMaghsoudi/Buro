const sql = require("better-sqlite3");
const db = sql("buro.db");

db.prepare(
  `
   CREATE TABLE IF NOT EXISTS price (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       slug TEXT NOT NULL UNIQUE,
       service TEXT NOT NULL,
       service_type TEXT NOT NULL,
       description TEXT NOT NULL,
       instructions TEXT NOT NULL,
       creator TEXT NOT NULL,
       image TEXT NOT NULL,
       date TEXT NOT NULL,
       detailes TEXT NOT NULL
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
         @description,
         @instructions,
         @creator,
         @image,
         @date,
         @detailes
      )
   `);
}

initData();
