import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, "assignments.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "start.html"));
});

app.get("/api/list", (req, res) => {
  if (!fs.existsSync(DB_FILE)) return res.json([]);
  const data = JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
  res.json(data);
});

app.post("/api/list", (req, res) => {
  const { id, mode, text, recipient, answer, correct, correctAnswer, duration } = req.body;

  if (!recipient || !mode || !text) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const cleanRecipient = String(recipient).trim().slice(0, 50);
  const current = fs.existsSync(DB_FILE)
    ? JSON.parse(fs.readFileSync(DB_FILE, "utf-8"))
    : [];

  const entry = {
    id,
    mode,
    text,
    recipient: cleanRecipient,
    answer: answer ? String(answer).slice(0, 300) : undefined,
    correct: typeof correct === "boolean" ? correct : undefined,
    correctAnswer,
    duration,
    timestamp: new Date().toISOString()
  };

  current.push(entry);
  fs.writeFileSync(DB_FILE, JSON.stringify(current, null, 2));
  res.status(201).json(entry);
});

// Siyahını təmizlə
app.delete("/api/list", (req, res) => {
  fs.writeFileSync(DB_FILE, "[]");
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});