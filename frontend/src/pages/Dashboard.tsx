import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { Button } from '@/components/ui/button';

interface DashboardData {
  totalTasks: number;
  completed: number;
  overdue: number;
  byStatus: { todo: number; in_progress: number; done: number };
  overdueTasks: Array<{
    id: string;
    title: string;
    due_date: string;
    priority: string;
    project_name: string;
    assigned_to_name: string | null;
  }>;
  myTasks: Array<{
    id: string;
    title: string;
    status: string;
    priority: string;
    due_date: string | null;
    project_name: string;
    project_id: string;
  }>;
  tasksPerUser: Array<{
    id: string;
    name: string;
    email: string;
    total_tasks: number;
    completed: number;
    in_progress: number;
    todo: number;
  }>;
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/api/dashboard')
      .then((r) => setData(r.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <p className="font-serif text-xl text-muted-foreground italic">Loading the ledger…</p>
      </div>
    );
  }

  if (!data) return null;

  const { totalTasks, completed, overdue, byStatus, overdueTasks, myTasks, tasksPerUser } = data;
  const now = new Date();
  const editionDate = now.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

  return (
    <div className="flex-1 flex flex-col">
      {/* ═══ Masthead Header ═══ */}
      <div className="px-6 md:px-12 py-10 md:py-16 hairline-b bg-card">
        <div className="max-w-4xl">
          <p className="label-caps text-secondary mb-4">Edition — {editionDate}</p>
          <h1 className="font-serif text-5xl md:text-7xl font-light text-primary tracking-tight mb-4 leading-[1.1]">
            The Daily Ledger.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            A curated view of current obligations, ongoing projects, and recently archived materials.
            Maintain focus; clarity precedes execution.
          </p>
        </div>
      </div>

      {/* ═══ Metrics Grid (Bento / Swiss Hybrid) ═══ */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-px bg-border hairline-b">
        {/* Total Tasks */}
        <div className="md:col-span-4 bg-card p-6 md:p-8 flex flex-col justify-between hover:bg-background transition-colors group min-h-[200px]">
          <div className="flex justify-between items-start mb-8 md:mb-12">
            <span className="label-caps text-muted-foreground">Active Index</span>
            <span className="material-symbols-outlined text-border text-[20px]">description</span>
          </div>
          <div>
            <div className="font-serif text-6xl md:text-[84px] leading-none text-primary mb-2 group-hover:-translate-y-0.5 transition-transform">
              {String(totalTasks).padStart(2, '0')}
            </div>
            <div className="text-sm text-muted-foreground">
              Total unarchived items awaiting review or completion.
            </div>
          </div>
        </div>

        {/* Completed */}
        <div className="md:col-span-4 bg-card p-6 md:p-8 flex flex-col justify-between hover:bg-background transition-colors group min-h-[200px]">
          <div className="flex justify-between items-start mb-8 md:mb-12">
            <span className="label-caps text-muted-foreground">Resolved</span>
            <span className="material-symbols-outlined text-border text-[20px]">check_circle</span>
          </div>
          <div>
            <div className="font-serif text-6xl md:text-[84px] leading-none text-primary mb-2 group-hover:-translate-y-0.5 transition-transform">
              {String(completed).padStart(2, '0')}
            </div>
            <div className="text-sm text-muted-foreground">
              Tasks concluded and committed to the archive.
            </div>
          </div>
        </div>

        {/* Overdue */}
        <div className="md:col-span-4 bg-muted p-6 md:p-8 flex flex-col justify-between group border-b-4 border-secondary min-h-[200px]">
          <div className="flex justify-between items-start mb-8 md:mb-12">
            <span className="label-caps text-secondary">Pending Action</span>
            <span className="material-symbols-outlined text-secondary text-[20px]">schedule</span>
          </div>
          <div>
            <div className="font-serif text-6xl md:text-[84px] leading-none text-secondary mb-2 group-hover:-translate-y-0.5 transition-transform">
              {String(overdue).padStart(2, '0')}
            </div>
            <div className="text-sm text-muted-foreground">
              Items past their designated epoch. Attention recommended.
            </div>
          </div>
        </div>
      </div>

      {/* ═══ Status Breakdown Bars ═══ */}
      <div className="px-6 md:px-12 py-8 hairline-b bg-card">
        <div className="max-w-4xl">
          <div className="flex justify-between items-end mb-6">
            <h3 className="label-caps text-muted-foreground">Status Distribution</h3>
            <span className="text-xs text-muted-foreground font-serif italic">
              {totalTasks} total entries
            </span>
          </div>
          <div className="space-y-3">
            {[
              { label: 'To Do', value: byStatus.todo, color: 'bg-border' },
              { label: 'In Progress', value: byStatus.in_progress, color: 'bg-secondary' },
              { label: 'Done', value: byStatus.done, color: 'bg-primary' },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-4">
                <span className="w-24 text-xs text-muted-foreground font-semibold">{row.label}</span>
                <div className="flex-1 bg-accent h-1.5 overflow-hidden">
                  <div
                    className={`${row.color} h-full transition-all duration-700 ease-out`}
                    style={{ width: totalTasks ? `${(row.value / totalTasks) * 100}%` : '0%' }}
                  />
                </div>
                <span className="text-xs font-semibold text-foreground w-6 text-right">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ Tasks Per User ═══ */}
      {tasksPerUser && tasksPerUser.length > 0 && (
        <div className="px-6 md:px-12 py-8 hairline-b bg-card">
          <div className="max-w-4xl">
            <div className="flex justify-between items-end mb-6 border-b-2 border-primary pb-3">
              <h3 className="font-serif text-2xl md:text-3xl text-primary">Workload Distribution</h3>
              <span className="label-caps text-muted-foreground">{tasksPerUser.length} contributors</span>
            </div>
            <div className="flex flex-col">
              {/* Header */}
              <div className="hidden md:grid grid-cols-12 gap-2 py-2 px-2 label-caps text-[10px] text-muted-foreground">
                <span className="col-span-4">Contributor</span>
                <span className="col-span-2 text-center">Total</span>
                <span className="col-span-2 text-center">To Do</span>
                <span className="col-span-2 text-center">In Progress</span>
                <span className="col-span-2 text-center">Done</span>
              </div>
              {/* Rows */}
              {tasksPerUser.map((u) => (
                <div key={u.id} className="grid grid-cols-2 md:grid-cols-12 gap-2 py-3 px-2 hairline-b hover:bg-background transition-colors items-center">
                  <div className="col-span-2 md:col-span-4 flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent text-primary flex items-center justify-center text-[10px] font-bold border border-border flex-shrink-0">
                      {u.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                    </div>
                    <div className="min-w-0">
                      <div className="font-serif text-sm text-primary truncate">{u.name}</div>
                      <div className="text-[10px] text-muted-foreground truncate">{u.email}</div>
                    </div>
                  </div>
                  <div className="hidden md:flex md:col-span-2 justify-center">
                    <span className="font-serif text-lg text-primary font-semibold">{u.total_tasks}</span>
                  </div>
                  <div className="hidden md:flex md:col-span-2 justify-center">
                    <span className="text-xs text-muted-foreground bg-accent px-2 py-0.5 border border-border">{u.todo}</span>
                  </div>
                  <div className="hidden md:flex md:col-span-2 justify-center">
                    <span className="text-xs text-secondary bg-secondary/5 px-2 py-0.5 border border-secondary/30">{u.in_progress}</span>
                  </div>
                  <div className="hidden md:flex md:col-span-2 justify-center">
                    <span className="text-xs text-primary bg-primary/5 px-2 py-0.5 border border-primary/20">{u.completed}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ═══ Activity Ledger ═══ */}
      <div className="flex-1 px-6 md:px-12 py-8 bg-card">
        <div className="max-w-4xl">
          {/* My Tasks */}
          {myTasks.length > 0 && (
            <div className="mb-10">
              <div className="flex justify-between items-end mb-6 border-b-2 border-primary pb-3">
                <h3 className="font-serif text-2xl md:text-3xl text-primary">Current Entries</h3>
                <span className="label-caps text-muted-foreground">{myTasks.length} items</span>
              </div>
              <div className="flex flex-col">
                {myTasks.map((task) => (
                  <Link
                    key={task.id}
                    to={`/projects/${task.project_id}`}
                    className="flex flex-col md:flex-row md:items-center py-4 hairline-b group hover:bg-background transition-colors px-2 cursor-pointer"
                  >
                    <div className="w-full md:w-28 mb-1 md:mb-0 label-caps text-muted-foreground text-[10px]">
                      {task.project_name}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-serif text-lg text-primary group-hover:text-secondary transition-colors">
                        {task.title}
                      </h4>
                    </div>
                    <div className="mt-1 md:mt-0 flex items-center gap-3">
                      <span
                        className={`px-2 py-0.5 label-caps text-[10px] border ${
                          task.priority === 'high'
                            ? 'text-secondary border-secondary/30 bg-secondary/5'
                            : task.priority === 'medium'
                            ? 'text-foreground border-border bg-accent'
                            : 'text-muted-foreground border-border'
                        }`}
                      >
                        {task.priority}
                      </span>
                      {task.due_date && (
                        <span className="text-sm text-muted-foreground">
                          {new Date(task.due_date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Overdue Tasks */}
          {overdueTasks.length > 0 && (
            <div className="mb-10">
              <div className="flex justify-between items-end mb-6 border-b-2 border-secondary pb-3">
                <h3 className="font-serif text-2xl text-secondary flex items-center gap-2">
                  <span className="material-symbols-outlined text-[24px]">schedule</span>
                  Overdue
                </h3>
              </div>
              <div className="flex flex-col">
                {overdueTasks.map((t) => (
                  <div
                    key={t.id}
                    className="flex flex-col md:flex-row md:items-center py-3 hairline-b px-2"
                  >
                    <div className="w-full md:w-28 mb-1 md:mb-0 label-caps text-muted-foreground text-[10px]">
                      {t.project_name}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-serif text-base text-primary">{t.title}</h4>
                    </div>
                    <div className="mt-1 md:mt-0 flex items-center gap-3">
                      <span className="text-sm text-destructive font-semibold">
                        {new Date(t.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                      <span className="text-xs text-muted-foreground">{t.assigned_to_name || '—'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {totalTasks === 0 && (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-border text-[48px] mb-4 block">auto_stories</span>
              <h3 className="font-serif text-2xl text-primary mb-2">The ledger is empty</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-6">
                Create a project and begin logging entries to populate your daily ledger.
              </p>
              <Link to="/projects">
                <Button className="rounded-none font-sans text-sm font-semibold tracking-wide">
                  Open Projects →
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
