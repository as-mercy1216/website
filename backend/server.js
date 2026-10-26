const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());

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
  
  // Validate required fields
  if (
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof description !== "string" ||
    description.trim() === ""
  ) {
    return res.status(400).json({
      error: "Title and description are required and must be non-empty strings."
    });
  }
// Validate the published field
if (
  published !== undefined &&
  published !== 0 &&
  published !== 1
) {
  return res.status(400).json({
    error: "Published must be either 0 or 1."
  });
}
// Validate optional fields
const optionalFields = {
  technologies,
  image_path,
  live_link,
  github_link
};

for (const [field, value] of Object.entries(optionalFields)) {
  if (value !== undefined && typeof value !== "string") {
    return res.status(400).json({
      error: `${field} must be text.`
    });
  }
}
// Validate project links
for (const [field, value] of Object.entries({
  live_link,
  github_link
})) {
  if (value && !/^https?:\/\/.+/i.test(value)) {
    return res.status(400).json({
      error: `${field} must start with http:// or https://.`
    });
  }
}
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
app.get("/api/projects", (req, res) => {
  const projects = db.prepare(
    "SELECT * FROM projects WHERE published = 1"
  ).all();

  res.json(projects);
});
// Get all certificates
// Get all published certificates
app.get("/api/certificates", (req, res) => {
  const certificates = db.prepare(
    "SELECT * FROM certificates WHERE published = 1"
  ).all();

  res.json(certificates);
});
// Add a new certificate
app.post("/api/certificates", (req, res) => {
  const {
    title,
    organization,
    date_earned,
    file_path,
    verification_link,
    published
  } = req.body;

  // Validate required fields
  if (
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof organization !== "string" ||
    organization.trim() === ""
  ) {
    return res.status(400).json({
      error: "Title and organization are required."
    });
  }

  // Validate published field
  if (
    published !== undefined &&
    published !== 0 &&
    published !== 1
  ) {
    return res.status(400).json({
      error: "Published must be either 0 or 1."
    });
  }

  const result = db.prepare(`
    INSERT INTO certificates (
      title,
      organization,
      date_earned,
      file_path,
      verification_link,
      published
    )
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    title.trim(),
    organization.trim(),
    date_earned ?? null,
    file_path ?? null,
    verification_link ?? null,
    published ?? 0
  );

  res.status(201).json({
    message: "Certificate added successfully!",
    id: result.lastInsertRowid
  });
});