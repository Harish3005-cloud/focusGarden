"use client";

import { useState } from "react";

export default function SessionPage() {
  const [seconds, setSeconds] = useState(0);
  const [stressAlerts, setStress] = useState(0);
  const [focusAlerts, setFocus] = useState(0);
  const [running, setRunning] = useState(false);
  const [saving, setSaving] = useState(false);

  function toggle() {
    setRunning((r) => !r);
    if (!running) {
      const id = setInterval(() => setSeconds((s) => s + 1), 1000);
      (window as any).__session_timer = id;
    } else {
      clearInterval((window as any).__session_timer);
    }
  }

  async function saveSession() {
    setSaving(true);
    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ duration: seconds, stressAlerts, focusAlerts }),
      });
      if (res.ok) {
        setSeconds(0);
        setStress(0);
        setFocus(0);
        setRunning(false);
        clearInterval((window as any).__session_timer);
        alert("Session saved!");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 space-y-6">
      <h1 className="text-2xl font-semibold">Study Session</h1>

      <div className="rounded-md border border-neutral-800 bg-neutral-900 p-6 space-y-4">
        <div className="text-5xl font-mono tabular-nums">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</div>
        <div className="flex gap-2">
          <button onClick={toggle} className="rounded px-4 py-2 bg-emerald-500 text-neutral-950 hover:bg-emerald-400">
            {running ? "Pause" : "Start"}
          </button>
          <button onClick={() => { setSeconds(0); setRunning(false); clearInterval((window as any).__session_timer); }} className="rounded px-4 py-2 border border-neutral-800 hover:bg-neutral-800">
            Reset
          </button>
        </div>
      </div>

      <div className="rounded-md border border-neutral-800 bg-neutral-900 p-6 space-y-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-neutral-400">Stress Alerts</span>
          <div className="flex gap-2">
            <button onClick={() => setStress((n) => Math.max(0, n - 1))} className="rounded px-3 py-1 border border-neutral-800 hover:bg-neutral-800">-</button>
            <span className="min-w-8 text-center">{stressAlerts}</span>
            <button onClick={() => setStress((n) => n + 1)} className="rounded px-3 py-1 border border-neutral-800 hover:bg-neutral-800">+</button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-neutral-400">Focus Alerts</span>
          <div className="flex gap-2">
            <button onClick={() => setFocus((n) => Math.max(0, n - 1))} className="rounded px-3 py-1 border border-neutral-800 hover:bg-neutral-800">-</button>
            <span className="min-w-8 text-center">{focusAlerts}</span>
            <button onClick={() => setFocus((n) => n + 1)} className="rounded px-3 py-1 border border-neutral-800 hover:bg-neutral-800">+</button>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button disabled={saving} onClick={saveSession} className="rounded px-4 py-2 bg-emerald-500 text-neutral-950 hover:bg-emerald-400 disabled:opacity-50">
          Save Session
        </button>
        <a href="/dashboard" className="rounded px-4 py-2 border border-neutral-800 hover:bg-neutral-800">Back to Dashboard</a>
      </div>
    </main>
  );
}
