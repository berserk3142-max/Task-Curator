import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  joined_at: string;
}

interface Project {
  id: string;
  name: string;
  description: string | null;
  owner_id: string;
  my_role: string;
  members: Member[];
}

interface Task {
  id: string;
  project_id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  assigned_to: string | null;
  assigned_to_name: string | null;
  created_by: string;
  created_by_name: string | null;
  due_date: string | null;
  created_at: string;
}

const STATUS_COLUMNS = ['todo', 'in_progress', 'done'] as const;
const COLUMN_LABELS: Record<string, string> = {
  todo: 'I. INTAKE',
  in_progress: 'II. IN PROGRESS',
  done: 'III. ARCHIVED',
};

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddTask, setShowAddTask] = useState(false);
  const [showInvite, setShowInvite] = useState(false);

  async function load() {
    try {
      const [proj, taskData] = await Promise.all([
        api.get(`/api/projects/${id}`),
        api.get(`/api/tasks?project_id=${id}`),
      ]);
      setProject(proj.data);
      setTasks(taskData.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  const myRole = project?.my_role;
  const isAdmin = myRole === 'admin';

  async function changeStatus(taskId: string, newStatus: string) {
    try {
      await api.patch(`/api/tasks/${taskId}/status`, { status: newStatus });
      setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)));
    } catch (err) {
      console.error('Failed to update status', err);
    }
  }

  async function deleteTask(taskId: string) {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/api/tasks/${taskId}`);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    } catch (err) {
      console.error('Failed to delete task', err);
    }
  }

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <p className="font-serif text-xl text-muted-foreground italic">Opening the dossier…</p>
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* ═══ Section Header ═══ */}
      <div className="px-6 md:px-12 py-6 hairline-b flex flex-col md:flex-row md:justify-between md:items-end gap-4 bg-card flex-shrink-0">
        <div>
          {/* Back link */}
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors mb-3 label-caps tracking-widest"
          >
            <span className="material-symbols-outlined text-[14px]">arrow_back</span>
            All Projects
          </Link>

          <div className="flex items-center gap-3 mb-1">
            <h1 className="font-serif text-3xl md:text-4xl text-primary tracking-tight">
              {project.name}
            </h1>
            {isAdmin && (
              <span className="label-caps text-[10px] text-secondary border border-secondary/30 bg-secondary/5 px-2 py-0.5">
                Admin
              </span>
            )}
          </div>
          {project.description && (
            <p className="text-sm text-muted-foreground mt-1 max-w-xl">{project.description}</p>
          )}

          {/* Members */}
          <div className="flex items-center gap-3 mt-3">
            <span className="label-caps text-[10px] text-muted-foreground">Team</span>
            <div className="flex -space-x-1.5">
              {project.members.slice(0, 6).map((m) => {
                const initials = m.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase()
                  .slice(0, 2);
                return (
                  <div key={m.id} className="relative group/member">
                    <div
                      className="w-7 h-7 bg-accent text-primary flex items-center justify-center text-[9px] font-bold border border-card"
                      title={`${m.name} (${m.role})`}
                    >
                      {initials}
                    </div>
                    {isAdmin && m.id !== user?.id && (
                      <button
                        onClick={async () => {
                          if (!window.confirm(`Remove ${m.name} from this project?`)) return;
                          try {
                            await api.delete(`/api/projects/${id}/members/${m.id}`);
                            load();
                          } catch (err) {
                            console.error('Failed to remove member', err);
                          }
                        }}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-white rounded-full items-center justify-center text-[8px] hidden group-hover/member:flex z-10"
                        title={`Remove ${m.name}`}
                      >
                        ×
                      </button>
                    )}
                  </div>
                );
              })}
              {project.members.length > 6 && (
                <div className="w-7 h-7 bg-muted text-muted-foreground flex items-center justify-center text-[9px] font-bold border border-card">
                  +{project.members.length - 6}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isAdmin && (
            <button
              onClick={() => setShowInvite(true)}
              className="border border-border text-muted-foreground px-3 py-2 font-sans text-xs font-semibold hover:bg-accent transition-colors tracking-wide flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">person_add</span>
              Invite
            </button>
          )}
          <button
            onClick={() => setShowAddTask(true)}
            className="border border-primary text-primary px-3 py-2 font-sans text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-colors tracking-wide flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            Log Task
          </button>
        </div>
      </div>

      {/* ═══ Kanban Board ═══ */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden p-4 md:p-6">
        <div className="flex h-full gap-0 min-w-max border border-border">
          {STATUS_COLUMNS.map((col, colIdx) => {
            const colTasks = tasks.filter((t) => t.status === col);
            const isDone = col === 'done';

            return (
              <div
                key={col}
                className={`w-72 md:w-80 flex flex-col h-full ${
                  colIdx < STATUS_COLUMNS.length - 1 ? 'border-r border-border' : ''
                } ${isDone ? 'bg-muted/40 opacity-80 hover:opacity-100 transition-opacity' : 'bg-card'}`}
              >
                {/* Column Header */}
                <div
                  className={`p-4 hairline-b flex justify-between items-center ${
                    col === 'in_progress'
                      ? 'bg-muted border-t-2 border-t-secondary'
                      : isDone
                      ? 'bg-accent'
                      : 'bg-muted'
                  }`}
                >
                  <h3
                    className={`label-caps text-[11px] ${
                      col === 'in_progress' ? 'text-secondary' : isDone ? 'text-muted-foreground' : 'text-primary'
                    }`}
                  >
                    {COLUMN_LABELS[col]}
                  </h3>
                  <span className="font-serif text-sm italic text-muted-foreground">{colTasks.length}</span>
                </div>

                {/* Column Body */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3">
                  {colTasks.map((task) => {
                    const canStatus = isAdmin || task.assigned_to === user?.id;
                    const isOverdue =
                      task.due_date &&
                      new Date(task.due_date) < new Date() &&
                      task.status !== 'done';

                    /* Done tasks — compact archival style */
                    if (isDone) {
                      return (
                        <div
                          key={task.id}
                          className="bg-accent border border-border/50 p-3 flex items-center gap-3 group"
                        >
                          <span className="material-symbols-outlined text-border text-[18px]">check_circle</span>
                          <h4 className="text-sm text-muted-foreground line-through truncate flex-1">
                            {task.title}
                          </h4>
                          {isAdmin && (
                            <button
                              onClick={() => deleteTask(task.id)}
                              className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <span className="material-symbols-outlined text-[16px]">close</span>
                            </button>
                          )}
                        </div>
                      );
                    }

                    /* Active task cards — stationery style */
                    return (
                      <div
                        key={task.id}
                        className={`bg-card border p-4 shadow-sm hover:shadow-md hover:-translate-y-[1px] transition-all group relative ${
                          col === 'in_progress' ? 'border-secondary/30' : 'border-border'
                        }`}
                      >
                        {/* Left accent for in-progress */}
                        {col === 'in_progress' && (
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary" />
                        )}

                        {/* Top: category + menu */}
                        <div className="flex justify-between items-start mb-2">
                          <span
                            className={`inline-block px-2 py-0.5 label-caps text-[9px] tracking-wider border ${
                              task.priority === 'high'
                                ? 'text-secondary border-secondary/30 bg-secondary/5'
                                : task.priority === 'medium'
                                ? 'text-foreground border-border bg-accent'
                                : 'text-muted-foreground border-border/50 bg-muted'
                            }`}
                          >
                            {task.priority}
                          </span>
                          {isAdmin && (
                            <button
                              onClick={() => deleteTask(task.id)}
                              className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive"
                            >
                              <span className="material-symbols-outlined text-[16px]">more_horiz</span>
                            </button>
                          )}
                        </div>

                        {/* Title (serif) */}
                        <h4 className="font-serif text-lg leading-tight text-primary mb-1">
                          {task.title}
                        </h4>

                        {/* Description */}
                        {task.description && (
                          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                            {task.description}
                          </p>
                        )}

                        {/* Footer: date + assignee + status */}
                        <div className="flex items-center justify-between pt-3 hairline-t mt-2">
                          <div className="flex items-center gap-2">
                            {task.due_date && (
                              <span
                                className={`flex items-center gap-1 text-xs font-semibold ${
                                  isOverdue ? 'text-destructive' : 'text-muted-foreground'
                                }`}
                              >
                                <span className="material-symbols-outlined text-[13px]">
                                  {isOverdue ? 'error' : 'calendar_today'}
                                </span>
                                {new Date(task.due_date).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                })}
                              </span>
                            )}
                            {task.assigned_to_name && (
                              <div
                                className="w-5 h-5 bg-accent text-primary flex items-center justify-center text-[8px] font-bold border border-border"
                                title={task.assigned_to_name}
                              >
                                {task.assigned_to_name
                                  .split(' ')
                                  .map((n) => n[0])
                                  .join('')
                                  .toUpperCase()
                                  .slice(0, 2)}
                              </div>
                            )}
                          </div>

                          {canStatus && (
                            <Select value={task.status} onValueChange={(val) => changeStatus(task.id, val)}>
                              <SelectTrigger className="h-6 w-auto text-[10px] gap-1 border-0 bg-transparent px-1 hover:bg-accent rounded-none font-sans">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="rounded-none">
                                {STATUS_COLUMNS.map((s) => (
                                  <SelectItem key={s} value={s} className="text-xs font-sans rounded-none">
                                    {COLUMN_LABELS[s]}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {/* Empty state */}
                  {colTasks.length === 0 && !isDone && (
                    <div className="flex flex-col items-center justify-center h-24 text-center">
                      <p className="text-xs text-muted-foreground/60 italic font-serif">No entries</p>
                    </div>
                  )}

                  {/* Add task button in intake column */}
                  {col === 'todo' && isAdmin && (
                    <button
                      onClick={() => setShowAddTask(true)}
                      className="w-full py-2 flex items-center justify-center gap-2 text-muted-foreground hover:text-primary font-sans text-xs font-semibold border border-dashed border-border hover:border-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-[14px]">add</span>
                      Log New Task
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modals */}
      {showAddTask && (
        <AddTaskModal
          projectId={id!}
          members={project.members}
          onClose={() => setShowAddTask(false)}
          onCreated={(task) => {
            setTasks((prev) => [...prev, task]);
            setShowAddTask(false);
          }}
        />
      )}

      {showInvite && (
        <InviteMemberModal
          projectId={id!}
          onClose={() => setShowInvite(false)}
          onInvited={() => {
            setShowInvite(false);
            load();
          }}
        />
      )}
    </div>
  );
}

/* ──────────────────────────── Add Task Modal ──────────────────────────── */

function AddTaskModal({
  projectId,
  members,
  onClose,
  onCreated,
}: {
  projectId: string;
  members: Member[];
  onClose: () => void;
  onCreated: (task: Task) => void;
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [assignedTo, setAssignedTo] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [creating, setCreating] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setCreating(true);
    try {
      const { data } = await api.post('/api/tasks', {
        project_id: projectId,
        title,
        description: description || undefined,
        priority,
        assigned_to: assignedTo || undefined,
        due_date: dueDate || undefined,
      });
      onCreated(data);
    } catch (err) {
      console.error('Failed to create task', err);
    } finally {
      setCreating(false);
    }
  }

  return (
    <Dialog open onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-lg rounded-none border-border">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-primary">Log New Entry</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Add a new task to the project ledger.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label htmlFor="task-title" className="label-caps text-muted-foreground">Title</Label>
            <Input
              id="task-title"
              placeholder="e.g. Review typesetting proofs"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="h-11 rounded-none border-border bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="task-desc" className="label-caps text-muted-foreground">
              Description
            </Label>
            <Textarea
              id="task-desc"
              placeholder="Add context for this entry…"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="rounded-none border-border bg-background resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="label-caps text-muted-foreground">Priority</Label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger className="h-11 rounded-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-none">
                  <SelectItem value="low" className="rounded-none">Low</SelectItem>
                  <SelectItem value="medium" className="rounded-none">Medium</SelectItem>
                  <SelectItem value="high" className="rounded-none">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="task-due" className="label-caps text-muted-foreground">Due Date</Label>
              <Input
                id="task-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="h-11 rounded-none border-border"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label className="label-caps text-muted-foreground">Assign To</Label>
            <Select value={assignedTo} onValueChange={setAssignedTo}>
              <SelectTrigger className="h-11 rounded-none">
                <SelectValue placeholder="Select a contributor" />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                {members.map((m) => (
                  <SelectItem key={m.id} value={m.id} className="rounded-none">
                    {m.name} ({m.email})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} className="rounded-none">
              Cancel
            </Button>
            <Button type="submit" disabled={creating} className="rounded-none">
              {creating ? 'Creating…' : 'Log Entry'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* ──────────────────────────── Invite Member Modal ──────────────────────────── */

function InviteMemberModal({
  projectId,
  onClose,
  onInvited,
}: {
  projectId: string;
  onClose: () => void;
  onInvited: () => void;
}) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('member');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setError('');
    setLoading(true);
    try {
      await api.post(`/api/projects/${projectId}/members`, { email, role });
      onInvited();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to invite member');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-md rounded-none border-border">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-primary">Invite Contributor</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Add a team member to this project by their email address.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {error && (
            <div className="bg-destructive/10 text-destructive text-sm px-4 py-3 border border-destructive/20">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="invite-email" className="label-caps text-muted-foreground">
              Email Address
            </Label>
            <Input
              id="invite-email"
              type="email"
              placeholder="colleague@taskflow.dev"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-11 rounded-none border-border bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label className="label-caps text-muted-foreground">Role</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger className="h-11 rounded-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                <SelectItem value="member" className="rounded-none">Member</SelectItem>
                <SelectItem value="admin" className="rounded-none">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} className="rounded-none">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="rounded-none">
              {loading ? 'Inviting…' : 'Send Invitation'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
