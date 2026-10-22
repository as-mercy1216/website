
const express = require("express");
const db = require("./database");

const app = express();
const PORT = 3000;

// Allow Express to read JSON data
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("My portfolio backend is running!");
});

// Check server and database connection
app.get("/api/health", (req, res) => {
  const result = db.prepare("SELECT 1 AS connected").get();

  res.json({
    status: "success",
    database: result.connected === 1 ? "connected" : "disconnected"
  });
});

// Get all published projects
app.get("/api/projects", (req, res) => {
  const projects = db.prepare(
    "SELECT * FROM projects WHERE published = 1"
  ).all();

  res.json(projects);
});

// Add a new project
app.post("/api/projects", (req, res) => {
  const {
    title,
    description,
    technologies,
    image_path,
    live_link,
    github_link,
    published
  } = req.body;

  const result = db.prepare(`
    INSERT INTO projects (
      title,
      description,
      technologies,
      image_path,
      live_link,
      github_link,
      published
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    title,
    description,
    technologies,
    image_path,
    live_link,
    github_link,
    published ?? 0
  );

  res.status(201).json({
    message: "Project added successfully!",
    id: result.lastInsertRowid
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
