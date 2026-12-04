const express = require("express");
const cors = require("cors");
const { connectDB, disconnectDB, getDbMode } = require("./lib/db");
const tasksRouter = require("./routes/tasks");

const PORT = Number(process.env.PORT) || 4005;
const app = express();

app.use(cors());
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", experiment: 5, db: getDbMode() });
});

app.use("/api/tasks", tasksRouter);

app.use((err, _req, res, _next) => {
  if (err && err.name === "ValidationError") {
    const details = {};
    for (const [field, info] of Object.entries(err.errors || {})) {
      details[field] = info.message;
    }
    return res.status(400).json({ error: "Validation Error", details });
  }
  if (err && err.name === "CastError") {
    return res.status(400).json({ error: "Invalid task ID format" });
  }
  if (err && err.code === 11000) {
    return res.status(409).json({ error: "Duplicate resource conflict" });
  }
  console.error("Unhandled Express error:", err);
  res.status(500).json({ error: "Internal server error" });
});

async function start() {
  const { mode } = await connectDB();
  const server = app.listen(PORT, () => {
    console.log(`[exp5] Task API running on http://localhost:${PORT} (db: ${mode})`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((err) => {
  console.error("Failed to start Exp 5 server:", err);
  process.exit(1);
});
