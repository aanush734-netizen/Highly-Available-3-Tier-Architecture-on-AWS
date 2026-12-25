const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
app.use(express.json());

const port = Number(process.env.PORT || 3000);
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "appuser",
  password: process.env.DB_PASSWORD || "local_dev_password",
  database: process.env.DB_NAME || "appdb",
  waitForConnections: true,
  connectionLimit: 10
});

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "healthy", database: "connected" });
  } catch (error) {
    console.error("Database health check failed:", error.message);
    res.status(503).json({ status: "degraded", database: "disconnected" });
  }
});

app.get("/api/messages", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, message, created_at FROM messages ORDER BY id DESC"
    );
    res.json(rows);
  } catch (error) {
    console.error("Read failed:", error.message);
    res.status(500).json({ error: "Unable to retrieve messages" });
  }
});

app.post("/api/messages", async (req, res) => {
  const message = typeof req.body.message === "string" ? req.body.message.trim() : "";
  if (!message || message.length > 200) {
    return res.status(400).json({ error: "Message must contain 1 to 200 characters" });
  }

  try {
    const [result] = await pool.execute(
      "INSERT INTO messages (message) VALUES (?)",
      [message]
    );
    res.status(201).json({ id: result.insertId, message });
  } catch (error) {
    console.error("Insert failed:", error.message);
    res.status(500).json({ error: "Unable to save message" });
  }
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Backend API listening on port ${port}`);
});
