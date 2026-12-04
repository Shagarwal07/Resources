"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AlertTriangle, Check, Pencil, Plus, RefreshCw, Trash2, X } from "lucide-react";

type Priority = "low" | "medium" | "high";
type DoneFilter = "all" | "open" | "done";

interface Task {
  _id: string;
  title: string;
  description: string;
  priority: Priority;
  done: boolean;
  createdAt: string;
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:4005";

const PRIORITY_STYLES: Record<Priority, string> = {
  low: "bg-slate-100 text-slate-700 border-slate-200",
  medium: "bg-amber-50 text-amber-800 border-amber-200",
  high: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function Experiment5Page() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [total, setTotal] = useState(0);
  const [online, setOnline] = useState<boolean | null>(null);
  const [dbMode, setDbMode] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  const [search, setSearch] = useState("");
  const [doneFilter, setDoneFilter] = useState<DoneFilter>("all");
  const [sort, setSort] = useState("newest");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editPriority, setEditPriority] = useState<Priority>("medium");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const healthRes = await fetch(`${API_BASE}/api/health`);
      if (!healthRes.ok) throw new Error("Health check failed");
      const health = await healthRes.json();
      setOnline(true);
      setDbMode(health.db || "");

      const params = new URLSearchParams({ sort, limit: "50" });
      if (search.trim()) params.set("search", search.trim());
      if (doneFilter === "open") params.set("done", "false");
      if (doneFilter === "done") params.set("done", "true");

      const res = await fetch(`${API_BASE}/api/tasks?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch tasks");
      const payload = await res.json();
      setTasks(payload.data || []);
      setTotal(payload.meta?.total ?? 0);
      setErrorMsg(null);
    } catch {
      setOnline(false);
    } finally {
      setLoading(false);
    }
  }, [search, doneFilter, sort]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleCreate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg("Task title is required.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), description: description.trim(), priority }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.details?.title || data.error || "Could not create task.");
        return;
      }
      setTitle("");
      setDescription("");
      setPriority("medium");
      setErrorMsg(null);
      await loadTasks();
    } catch {
      setOnline(false);
    }
  };

  const toggleDone = async (task: Task) => {
    try {
      const res = await fetch(`${API_BASE}/api/tasks/${task._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: !task.done }),
      });
      if (res.ok) await loadTasks();
    } catch {
      setOnline(false);
    }
  };

  const startEdit = (task: Task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDesc(task.description);
    setEditPriority(task.priority);
  };

  const saveEdit = async (id: string) => {
    if (!editTitle.trim()) {
      setErrorMsg("Title cannot be empty.");
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle.trim(),
          description: editDesc.trim(),
          priority: editPriority,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        setErrorMsg(data.details?.title || data.error || "Update failed.");
        return;
      }
      setEditingId(null);
      setErrorMsg(null);
      await loadTasks();
    } catch {
      setOnline(false);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/api/tasks/${id}`, { method: "DELETE" });
      if (res.ok) await loadTasks();
    } catch {
      setOnline(false);
    }
  };

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-900">
      <div className="mx-auto max-w-4xl space-y-6">
        <header>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600">
            EXP 5 • CRUD APP
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Task Manager</h1>
          <p className="mt-1 text-xs text-zinc-600">
            React UI → Express 5 → Mongoose 9 against{" "}
            <code className="font-mono text-indigo-700">{API_BASE}</code>
          </p>
        </header>

        {online === false ? (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
              <span>
                API offline at <code className="font-mono">{API_BASE}</code>. Start it inside{" "}
                <code className="font-mono">exp5/</code> with{" "}
                <code className="rounded bg-rose-100 px-1.5 py-0.5 font-mono font-semibold">npm run server</code>.
              </span>
            </div>
            <button
              type="button"
              onClick={loadTasks}
              className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 font-semibold text-white hover:bg-rose-700"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
            <span className="flex items-center gap-2 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {online === null
                ? "Checking Express API..."
                : `API online — CRUD operations are live (${dbMode || "mongo"})`}
            </span>
            <span className="font-mono text-[11px] text-emerald-700">
              {total} total • {doneCount} done
            </span>
          </div>
        )}

        <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
            POST /api/tasks — Create
          </h2>
          <form onSubmit={handleCreate} className="mt-3 space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Task title *"
                maxLength={120}
                aria-label="Task title"
                className="flex-1 rounded-xl border border-zinc-300 px-3.5 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              />
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                aria-label="Priority"
                className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
              </select>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description (optional)"
                maxLength={1000}
                aria-label="Task description"
                className="flex-1 rounded-xl border border-zinc-300 px-3.5 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              />
              <button
                type="submit"
                disabled={online === false}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add task</span>
              </button>
            </div>
            {errorMsg && <p role="alert" className="text-xs font-medium text-rose-600">{errorMsg}</p>}
          </form>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search (GET ?search=...)"
            aria-label="Search tasks"
            className="min-w-48 flex-1 rounded-xl border border-zinc-300 px-3 py-1.5 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          />

          <div className="flex flex-wrap items-center gap-2">
            {(["all", "open", "done"] as DoneFilter[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setDoneFilter(f)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  doneFilter === f
                    ? "bg-indigo-600 text-white"
                    : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {f}
              </button>
            ))}

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort tasks"
              className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="title">Title (A–Z)</option>
              <option value="priority">Priority</option>
            </select>
          </div>
        </section>

        <section aria-label="Task list" className="space-y-3">
          {loading ? (
            <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
              Loading tasks...
            </div>
          ) : tasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center">
              <p className="text-sm font-medium text-zinc-700">No tasks found.</p>
              <p className="mt-1 text-xs text-zinc-500">Create a task above or clear your search/filter.</p>
            </div>
          ) : (
            tasks.map((task) => (
              <article key={task._id} className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs">
                {editingId === task._id ? (
                  <div className="space-y-3">
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        aria-label="Edit title"
                        className="flex-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm"
                      />
                      <select
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value as Priority)}
                        aria-label="Edit priority"
                        className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-sm"
                      >
                        <option value="low">low</option>
                        <option value="medium">medium</option>
                        <option value="high">high</option>
                      </select>
                    </div>
                    <input
                      type="text"
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      placeholder="Description"
                      aria-label="Edit description"
                      className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-sm"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => saveEdit(task._id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Save</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() => toggleDone(task)}
                        aria-label={`Mark ${task.title} as ${task.done ? "open" : "done"}`}
                        className="mt-1 h-4 w-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-600"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className={`text-sm font-semibold ${task.done ? "text-zinc-400 line-through" : "text-zinc-900"}`}>
                            {task.title}
                          </h3>
                          <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${PRIORITY_STYLES[task.priority]}`}>
                            {task.priority}
                          </span>
                        </div>
                        {task.description && <p className="mt-1 text-xs text-zinc-600">{task.description}</p>}
                        <p className="mt-1.5 font-mono text-[10px] text-zinc-400">
                          {new Date(task.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEdit(task)}
                        aria-label={`Edit ${task.title}`}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100"
                      >
                        <Pencil className="inline h-3.5 w-3.5" aria-hidden="true" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTask(task._id)}
                        aria-label={`Delete ${task.title}`}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="inline h-3.5 w-3.5" aria-hidden="true" /> Delete
                      </button>
                    </div>
                  </div>
                )}
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
