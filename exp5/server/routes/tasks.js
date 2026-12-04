const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

const SORT_WHITELIST = {
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  title: { title: 1 },
  priority: { priority: 1, createdAt: -1 },
};

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const filter = {};
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";

    if (search) {
      const re = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ title: re }, { description: re }];
    }

    if (req.query.done === "true" || req.query.done === "false") {
      filter.done = req.query.done === "true";
    }

    const sortKey = typeof req.query.sort === "string" ? req.query.sort : "newest";
    const sortObj = SORT_WHITELIST[sortKey] || SORT_WHITELIST.newest;

    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));
    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort(sortObj).skip(skip).limit(limit).lean(),
      Task.countDocuments(filter),
    ]);

    res.json({
      data: tasks,
      meta: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
    });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id).lean();
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ data: task });
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { title, description, priority, done } = req.body || {};
    const task = await Task.create({ title, description, priority, done });
    res.status(201).location(`/api/tasks/${task._id}`).json({ data: task });
  })
);

router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { title, description = "", priority = "medium", done = false } = req.body || {};
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, priority, done },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ data: task });
  })
);

router.patch(
  "/:id",
  asyncHandler(async (req, res) => {
    const updates = {};
    for (const key of ["title", "description", "priority", "done"]) {
      if (req.body && Object.prototype.hasOwnProperty.call(req.body, key)) {
        updates[key] = req.body[key];
      }
    }
    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ data: task });
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const deleted = await Task.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Task not found" });
    res.status(204).send();
  })
);

module.exports = router;
