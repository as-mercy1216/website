
const Database = require("better-sqlite3");
const path = require("path");

// Create or open our database file
const dbPath = path.join(__dirname, "portfolio.db");
const db = new Database(dbPath);

// Create the projects table
db.prepare(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    technologies TEXT,
    image_path TEXT,
    live_link TEXT,
    github_link TEXT,
    published INTEGER NOT NULL DEFAULT 0
  )
`).run();

// Create the certificates table
db.prepare(`
  CREATE TABLE IF NOT EXISTS certificates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    organization TEXT NOT NULL,
    date_earned TEXT,
    file_path TEXT,
    verification_link TEXT,
    published INTEGER NOT NULL DEFAULT 0
  )
`).run();

console.log("Database and tables are ready!");

module.exports = db;

