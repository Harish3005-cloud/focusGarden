import TaskList from './components/TaskList';
import StatsGarden from './components/StatsGarden';

export default function DashboardPage() {
  return (
    <main className="min-h-screen p-6 space-y-8">
      <h1 className="text-2xl font-semibold">Focus Garden - Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="border rounded-md p-4">
          <h2 className="font-medium mb-2">Tasks</h2>
          <TaskList />
        </section>
        <section className="border rounded-md p-4">
          <h2 className="font-medium mb-2">Recent Sessions</h2>
          <StatsGarden />
        </section>
      </div>
    </main>
  );
}
