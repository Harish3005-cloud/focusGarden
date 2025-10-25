"use client";

import { useEffect, useState } from "react";

type Session = {
  _id: string;
  duration: number;
  stressAlerts: number;
  focusAlerts: number;
  createdAt: string;
};

export default function StatsGarden() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/sessions", { credentials: "include" });
        const data = await res.json();
        if (Array.isArray(data)) setSessions(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const totalDuration = sessions.reduce((acc, s) => acc + (s.duration || 0), 0);

  return (
    <div className="space-y-3">
      {loading ? (
        <div className="text-sm text-zinc-500">Loading sessions…</div>
      ) : (
        <>
          <div className="text-sm">Sessions: {sessions.length}</div>
          <div className="text-sm">Total Focus Time: {Math.round(totalDuration / 60)} min</div>
          <ul className="text-xs text-zinc-600 space-y-1">
            {sessions.slice(0, 5).map((s) => (
              <li key={s._id}>
                {new Date(s.createdAt).toLocaleDateString()} • {Math.round(s.duration / 60)}m • stress {s.stressAlerts} • focus {s.focusAlerts}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
