export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[16rem_1fr] bg-neutral-950 text-neutral-100">
      <aside className="hidden md:block border-r border-neutral-800 bg-neutral-900/40">
        <div className="p-4 text-lg font-semibold">Focus Garden</div>
        <nav className="px-2 pb-4 space-y-1 text-sm">
          <a href="/dashboard" className="block rounded px-3 py-2 hover:bg-neutral-800">Dashboard</a>
          <a href="/session" className="block rounded px-3 py-2 hover:bg-neutral-800">Start Session</a>
        </nav>
      </aside>
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-10 border-b border-neutral-800 bg-neutral-950/70 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/50">
          <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
            <div className="font-medium">Dashboard</div>
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <span className="hidden sm:inline">Mock Mode</span>
              <span className="rounded-full bg-emerald-500/20 text-emerald-400 px-2 py-0.5">{process.env.NEXT_PUBLIC_MOCK === '1' ? 'ON' : 'OFF'}</span>
            </div>
          </div>
        </header>
        <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
