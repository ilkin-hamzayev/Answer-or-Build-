import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { questions, projects } from "./data.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, "assignments.json");

const BUILD_DURATION = "3 weeks";
const PENALTY_DURATION = "1 week";

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "start.html"));
});

function normalize(str) {
  return String(str || "")
    .toLocaleLowerCase("az")
    .replace(/\s+/g, " ")
    .trim();
}

function getOwnerCandidates(id) {
  const sources = [questions[id] || {}, projects[id] || {}];
  const candidates = [];

  for (const src of sources) {
    if (typeof src.name === "string" && src.name.trim()) candidates.push(src.name);
    if (typeof src.student === "string" && src.student.trim()) candidates.push(src.student);
    if (typeof src.recipient === "string" && src.recipient.trim()) candidates.push(src.recipient);
    if (typeof src.group === "string" && src.group.trim()) candidates.push(src.group);
    if (Array.isArray(src.names)) src.names.forEach((n) => n?.trim() && candidates.push(n));
    if (Array.isArray(src.students)) src.students.forEach((n) => n?.trim() && candidates.push(n));
  }
  return candidates;
}

function hasDedicatedOwner(id) {
  return getOwnerCandidates(id).length > 0;
}

function matchesPlayer(id, playerName) {
  if (!playerName) return false;
  const target = normalize(playerName);
  return getOwnerCandidates(id).some((entry) => {
    const normEntry = normalize(entry);
    return normEntry === target || normEntry.includes(target) || target.includes(normEntry);
  });
}

function readList() {
  if (!fs.existsSync(DB_FILE)) return [];
  return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
}

function writeList(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.get("/api/numbers", (req, res) => {
  const ids = new Set([...Object.keys(questions), ...Object.keys(projects)]);
  res.json([...ids].sort((a, b) => Number(a) - Number(b)));
});

app.post("/api/draw", (req, res) => {
  const { mode, playerName, number, usedIds = [] } = req.body;

  if (mode !== "answer" && mode !== "build") {
    return res.status(400).json({ error: "Invalid mode" });
  }

  const pool = mode === "answer" ? questions : projects;
  const textOf = (it) => (mode === "answer" ? it?.q : it?.title);
  const all = Object.keys(pool).filter((id) => textOf(pool[id]));

  if (!all.length) {
    return res.status(404).json({ error: mode === "answer" ? "No questions yet" : "No projects yet" });
  }

  let id;
  let matchStatus = "general";

  if (number) {
    if (!all.includes(String(number))) {
      return res.status(404).json({ error: `No ${mode === "answer" ? "question" : "project"} #${number}` });
    }
    id = String(number);
    matchStatus = matchesPlayer(id, playerName) ? "matched" : "manual";
  } else {
    const matchedIds = all.filter((i) => matchesPlayer(i, playerName));

    if (matchedIds.length > 0) {
      matchStatus = "matched";
      let available = matchedIds.filter((i) => !usedIds.includes(i));
      if (!available.length) available = matchedIds;
      id = available[Math.floor(Math.random() * available.length)];
    } else {
      const unassignedIds = all.filter((i) => !hasDedicatedOwner(i));
      const fallbackPool = unassignedIds.length > 0 ? unassignedIds : all;
      matchStatus = unassignedIds.length > 0 ? "general" : "fallback";

      let available = fallbackPool.filter((i) => !usedIds.includes(i));
      if (!available.length) available = fallbackPool;
      id = available[Math.floor(Math.random() * available.length)];
    }
  }

  const item = pool[id];
  res.json({
    id,
    mode,
    text: textOf(item),
    duration: mode === "build" ? BUILD_DURATION : undefined,
    matchStatus
  });
});

app.post("/api/reveal", (req, res) => {
  const { id } = req.body;
  const item = questions[id];
  if (!item) return res.status(404).json({ error: "Question not found" });
  res.json({ correctAnswer: item.a });
});

app.post("/api/assign", (req, res) => {
  const { id, mode, recipient, answer, revealed } = req.body;
  const cleanRecipient = String(recipient || "").trim().slice(0, 50);

  if (!cleanRecipient || !id || (mode !== "answer" && mode !== "build")) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const current = readList();

  if (mode === "answer") {
    const qItem = questions[id];
    if (!qItem) return res.status(404).json({ error: "Question not found" });

    const given = String(answer || "").trim();
    if (!given && !revealed) {
      return res.status(400).json({ error: "Write the answer" });
    }

    const correct = !revealed && normalize(given) === normalize(qItem.a);
    const entry = {
      id,
      mode: "answer",
      text: qItem.q,
      recipient: cleanRecipient,
      answer: given || "(revealed)",
      correct,
      ...(correct ? {} : { correctAnswer: qItem.a, duration: PENALTY_DURATION }),
      timestamp: new Date().toISOString()
    };

    current.push(entry);
    writeList(current);
    return res.status(201).json(entry);
  } else {
    const pItem = projects[id];
    if (!pItem) return res.status(404).json({ error: "Project not found" });

    const entry = {
      id,
      mode: "build",
      text: pItem.title,
      recipient: cleanRecipient,
      duration: BUILD_DURATION,
      timestamp: new Date().toISOString()
    };

    current.push(entry);
    writeList(current);
    return res.status(201).json(entry);
  }
});

app.get("/api/list", (req, res) => {
  res.json(readList());
});

app.delete("/api/list", (req, res) => {
  writeList([]);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});