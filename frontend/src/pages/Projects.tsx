import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
  DialogTrigger,
} from '@/components/ui/dialog';

interface Project {
  id: string;
  name: string;
  description: string | null;
  owner_id: string;
  created_at: string;
  my_role: string;
  member_count: string;
  task_count: string;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    try {
      const { data } = await api.get('/api/projects');
      setProjects(data);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    try {
      await api.post('/api/projects', { name, description });
      setDialogOpen(false);
      setName('');
      setDescription('');
      await loadProjects();
    } finally {
      setCreating(false);
    }
  }

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <p className="font-serif text-xl text-muted-foreground italic">Opening the archive…</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* ═══ Page Header ═══ */}
      <div className="px-6 md:px-12 py-10 md:py-16 hairline-b bg-card">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-serif text-5xl md:text-7xl font-light text-primary tracking-tight mb-3 leading-[1.1]">
              Projects
            </h1>
            <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
              Active portfolios and ongoing workflows. Structured for scholarly review.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <button className="border border-primary text-primary px-4 py-2.5 font-sans text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors tracking-wide">
                  + New Project
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md rounded-none border-border">
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl text-primary">Create Project</DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Start a new volume in your project archive.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreate} className="space-y-4 mt-2">
                  <div className="space-y-2">
                    <Label htmlFor="project-name" className="label-caps text-muted-foreground">
                      Project Name
                    </Label>
                    <Input
                      id="project-name"
                      placeholder="e.g. System Re-Architecture"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="h-11 rounded-none border-border bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="project-description" className="label-caps text-muted-foreground">
                      Description
                    </Label>
                    <Textarea
                      id="project-description"
                      placeholder="Describe the scope of this project…"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                      className="rounded-none border-border bg-background resize-none"
                    />
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setDialogOpen(false)}
                      className="rounded-none"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={creating} className="rounded-none">
                      {creating ? 'Creating…' : 'Create Project'}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* ═══ Bento Grid of Projects ═══ */}
      <div className="flex-1 px-6 md:px-12 py-8 bg-card">
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-min">
            {projects.map((project, i) => {
              const taskCount = Number(project.task_count);
              const memberCount = Number(project.member_count);
              const isFirst = i === 0;
              const isAdmin = project.my_role === 'admin';

              return (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className={`group cursor-pointer relative bg-card border border-border p-6 hover:bg-muted transition-colors flex flex-col justify-between min-h-[280px] ${
                    isFirst ? 'md:col-span-2 xl:col-span-2' : 'col-span-1'
                  }`}
                >
                  {/* Top row: status + ID */}
                  <div className="flex justify-between items-start mb-6">
                    <span
                      className={`label-caps text-[10px] tracking-widest px-2 py-0.5 border ${
                        isAdmin
                          ? 'text-secondary border-secondary/30 bg-secondary/5'
                          : 'text-muted-foreground border-border'
                      }`}
                    >
                      {isAdmin ? 'Admin' : 'Member'}
                    </span>
                    <span className="label-caps text-[10px] text-border tracking-widest">
                      PRJ-{project.id.slice(0, 3).toUpperCase()}
                    </span>
                  </div>

                  {/* Title + Description */}
                  <div className="flex-grow">
                    <h2
                      className={`font-serif text-primary mb-3 leading-tight group-hover:text-secondary transition-colors ${
                        isFirst ? 'text-3xl md:text-4xl' : 'text-2xl'
                      }`}
                    >
                      {project.name}
                    </h2>
                    {project.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 max-w-xl">
                        {project.description}
                      </p>
                    )}
                  </div>

                  {/* Bottom meta */}
                  <div className="mt-8 pt-4 hairline-t flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <span className="label-caps text-[10px] text-muted-foreground tracking-widest flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">group</span>
                        {memberCount} {memberCount === 1 ? 'member' : 'members'}
                      </span>
                      <span className="label-caps text-[10px] text-muted-foreground tracking-widest flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">task_alt</span>
                        {taskCount} {taskCount === 1 ? 'task' : 'tasks'}
                      </span>
                    </div>
                    <span className="label-caps text-[10px] text-border tracking-widest flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">update</span>
                      {new Date(project.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          /* ═══ Empty State ═══ */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="material-symbols-outlined text-border text-[48px] mb-4">folder_open</span>
            <h3 className="font-serif text-2xl text-primary mb-2">The archive is empty</h3>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              Begin by creating your first project to establish a new volume in the archive.
            </p>
            <button
              onClick={() => setDialogOpen(true)}
              className="border border-primary text-primary px-5 py-2.5 font-sans text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors tracking-wide"
            >
              + Create First Project
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
