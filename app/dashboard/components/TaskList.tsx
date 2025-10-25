"use client";

import { useEffect, useState } from "react";

type Task = {
  _id: string;
  title: string;
  isCompleted: boolean;
  createdAt: string;
};

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/tasks", { credentials: "include" });
      const data = await res.json();
      if (Array.isArray(data)) setTasks(data);
    } catch (e) {
      // noop
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ title: title.trim() }),
    });
    if (res.ok) {
      const t = await res.json();
      setTasks((prev) => [t, ...prev]);
      setTitle("");
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={addTask} className="flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a task"
          className="flex-1 rounded border border-neutral-800 bg-neutral-900 px-3 py-2 text-neutral-100 placeholder-neutral-500"
        />
        <button className="px-3 py-2 rounded bg-emerald-500 text-neutral-950 hover:bg-emerald-400">Add</button>
      </form>

      {loading ? (
        <div className="text-sm text-zinc-500">Loading tasks…</div>
      ) : tasks.length === 0 ? (
        <div className="text-sm text-zinc-500">No tasks yet.</div>
      ) : (
        <ul className="space-y-2">
          {tasks.map((t) => (
            <li key={t._id} className="flex items-center justify-between border rounded px-3 py-2">
              <span>{t.title}</span>
              <span className="text-xs text-zinc-500">{new Date(t.createdAt).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
