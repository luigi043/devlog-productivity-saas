import {
  formatDuration,
  heatmapDays,
  projectName,
  projects,
  sessions,
  totalMinutes,
  user,
  weeklyGoalPercent,
  weeklySummary,
} from "@/lib/devlog-data";

function heatTone(minutes: number) {
  if (minutes === 0) return "bg-slate-100";
  if (minutes < 60) return "bg-emerald-100";
  if (minutes < 140) return "bg-emerald-300";
  return "bg-emerald-600";
}

export default function Page() {
  const total = totalMinutes();
  const goal = weeklyGoalPercent();

  return (
    <main className="min-h-screen px-5 py-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-5">
        <header className="flex flex-col gap-4 rounded-lg border border-line bg-panel p-6 shadow-soft lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-normal">DevLog</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Track coding sessions, streaks, project time, and weekly developer summaries.
            </p>
          </div>
          <div className="rounded-md border border-line bg-canvas px-4 py-3 text-sm">
            <span className="block text-muted">Developer</span>
            <strong>{user.name}</strong>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-4">
          <Metric label="This week" value={formatDuration(total)} detail={`${goal}% of weekly goal`} />
          <Metric label="Current streak" value={`${user.currentStreak} days`} detail={`Best: ${user.longestStreak} days`} />
          <Metric label="Projects" value={projects.length} detail="Active this month" />
          <Metric label="Sessions" value={sessions.length} detail="Recent tracked blocks" />
        </section>

        <section className="grid gap-5 lg:grid-cols-[1fr_380px]">
          <div className="grid gap-5">
            <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
              <div className="mb-5 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Coding Heatmap</h2>
                  <p className="text-sm text-muted">Last 35 days of tracked coding time.</p>
                </div>
                <span className="text-sm text-muted">Darker means longer sessions</span>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {heatmapDays.map((day) => (
                  <div
                    className={`aspect-square rounded ${heatTone(day.minutes)}`}
                    key={day.day}
                    title={`Day ${day.day}: ${formatDuration(day.minutes)}`}
                  />
                ))}
              </div>
            </article>

            <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
              <h2 className="text-xl font-semibold">Recent Sessions</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                  <thead className="bg-canvas text-muted">
                    <tr>
                      <th className="px-4 py-3 font-medium">Project</th>
                      <th className="px-4 py-3 font-medium">Language</th>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium">Duration</th>
                      <th className="px-4 py-3 font-medium">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sessions.map((session) => (
                      <tr className="border-t border-line" key={session.id}>
                        <td className="px-4 py-3 font-medium">{projectName(session.projectId)}</td>
                        <td className="px-4 py-3 text-muted">{session.language}</td>
                        <td className="px-4 py-3 text-muted">{session.date}</td>
                        <td className="px-4 py-3 font-semibold">{formatDuration(session.minutes)}</td>
                        <td className="px-4 py-3 text-muted">{session.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </div>

          <aside className="grid gap-5">
            <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
              <h2 className="text-lg font-semibold">Weekly Goal</h2>
              <p className="mt-2 text-sm text-muted">
                {formatDuration(total)} of {formatDuration(user.weeklyGoalMinutes)}
              </p>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-canvas">
                <div className="h-full rounded-full bg-accent" style={{ width: `${goal}%` }} />
              </div>
            </article>

            <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
              <h2 className="text-lg font-semibold">Project Breakdown</h2>
              <div className="mt-4 grid gap-4">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span>{project.name}</span>
                      <strong>{formatDuration(project.totalMinutes)}</strong>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-canvas">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.round((project.totalMinutes / projects[0].totalMinutes) * 100)}%`,
                          backgroundColor: project.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
              <h2 className="text-lg font-semibold">Mock AI Weekly Summary</h2>
              <h3 className="mt-3 font-semibold text-accent">{weeklySummary.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{weeklySummary.text}</p>
              <ul className="mt-4 grid gap-2">
                {weeklySummary.highlights.map((highlight) => (
                  <li className="rounded-md bg-canvas px-3 py-2 text-sm" key={highlight}>
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          </aside>
        </section>
      </section>
    </main>
  );
}

function Metric({ label, value, detail }: { label: string; value: string | number; detail: string }) {
  return (
    <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
      <span className="text-sm text-muted">{label}</span>
      <strong className="mt-2 block text-2xl">{value}</strong>
      <p className="mt-2 text-sm text-muted">{detail}</p>
    </article>
  );
}
