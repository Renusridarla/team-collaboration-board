import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import ActivityTimeline from '../components/ActivityTimeline';
import { StatCardSkeleton } from '../components/SkeletonLoader';
import api from '../services/api';
import {
  Calendar,
  FolderKanban,
  CheckCircle2,
  Clock,
  Users,
  ArrowRight,
  Building2,
  ListChecks,
} from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await api.get('/dashboard/stats');
      setStats(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
    const handler = () => loadDashboardData();
    window.addEventListener('tasksUpdated', handler);
    return () => window.removeEventListener('tasksUpdated', handler);
  }, []);

  const statItems = [
    { num: '01', title: 'Total Projects', value: stats?.totalProjects ?? 0, sub: 'Active initiatives', icon: FolderKanban },
    { num: '02', title: 'Total Tasks', value: stats?.totalTasks ?? 0, sub: 'Tracked deliverables', icon: Clock },
    { num: '03', title: 'Completed', value: stats?.completedTasks ?? 0, sub: 'Shipped & closed', icon: CheckCircle2 },
    { num: '04', title: 'Pending', value: stats?.pendingTasks ?? 0, sub: 'In progress or queued', icon: Clock },
    { num: '05', title: 'Team Members', value: stats?.teamMembers ?? 1, sub: 'Active collaborators', icon: Users },
  ];

  const workflowPillars = [
    { num: '01', title: 'Workspaces', desc: 'Organize teams, departments, and shared environments.', icon: Building2, path: '/workspaces' },
    { num: '02', title: 'Projects', desc: 'Plan milestones, track status, and manage project members.', icon: FolderKanban, path: '/projects' },
    { num: '03', title: 'Tasks & Kanban', desc: 'Filter tasks by priority, deadline, and assignee.', icon: ListChecks, path: '/tasks' },
    { num: '04', title: 'Team Directory', desc: 'Invite members and manage pending invitations.', icon: Users, path: '/team' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-12">
        {/* Spotmies-Style Hero Header */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-2">
          <div>
            <div className="eyebrow-pill mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
              </span>
              <span>Workspace Live</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-main leading-[1.08]">
              Workspace <span className="text-muted">Overview</span>
            </h1>
            <p className="mt-3 text-base md:text-lg text-muted max-w-2xl font-normal leading-relaxed">
              Manage your team projects, monitor task progress, and stay aligned on upcoming deadlines from one unified hub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => navigate('/tasks/new')}
              className="btn-secondary inline-flex items-center gap-2.5 pl-5 pr-2.5 py-2 text-sm cursor-pointer"
            >
              <span>Create Task</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg-surface)] border border-[var(--border-main)]">
                <ArrowRight size={13} />
              </span>
            </button>
            <button
              onClick={() => navigate('/projects/new')}
              className="btn-primary inline-flex items-center gap-2.5 pl-5 pr-2.5 py-2 text-sm cursor-pointer"
            >
              <span>New Project</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/15">
                <ArrowRight size={13} />
              </span>
            </button>
          </div>
        </section>

        {/* Metrics Bento Grid */}
        {loading ? (
          <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[...Array(5)].map((_, i) => (
              <StatCardSkeleton key={i} />
            ))}
          </section>
        ) : error ? (
          <div className="card-simple p-8 text-center text-muted">
            <p className="text-sm">{error}</p>
            <button onClick={loadDashboardData} className="btn-secondary mt-4 px-5 py-2 text-sm">
              Retry
            </button>
          </div>
        ) : (
          <>
            <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {statItems.map((s) => (
                <div
                  key={s.title}
                  className="card-simple card-simple-hover p-6 flex flex-col justify-between min-h-[165px]"
                >
                  <div className="flex items-start justify-between">
                    <div className="surface-subtle flex h-10 w-10 items-center justify-center rounded-xl text-amber-500">
                      <s.icon size={18} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-muted/40">
                      {s.num}
                    </span>
                  </div>
                  <div className="mt-5">
                    <p className="text-3xl font-bold tracking-tight text-main">{s.value}</p>
                    <p className="mt-1 text-sm font-medium text-main">{s.title}</p>
                    <p className="text-xs text-muted">{s.sub}</p>
                  </div>
                </div>
              ))}
            </section>

            {/* Split Activity & Deadlines */}
            <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="card-simple p-6 md:p-7">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-main)]">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 font-semibold">
                      Live Feed
                    </p>
                    <h2 className="mt-1 text-xl font-bold tracking-tight text-main">
                      Recent Activity
                    </h2>
                  </div>
                  <button
                    onClick={() => navigate('/activity')}
                    className="btn-secondary inline-flex items-center gap-2 pl-4 pr-2 py-1.5 text-xs cursor-pointer"
                  >
                    <span>See All</span>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--bg-surface)]">
                      <ArrowRight size={11} />
                    </span>
                  </button>
                </div>
                <div className="mt-3">
                  <ActivityTimeline limit={7} />
                </div>
              </div>

              <div className="card-simple p-6 md:p-7">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-main)]">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 font-semibold">
                      Schedule
                    </p>
                    <h2 className="mt-1 text-xl font-bold tracking-tight text-main">
                      Upcoming Deadlines
                    </h2>
                  </div>
                  <div className="surface-subtle flex h-9 w-9 items-center justify-center rounded-xl text-amber-500">
                    <Calendar size={16} />
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  {!stats?.upcomingDeadlines || stats.upcomingDeadlines.length === 0 ? (
                    <div className="py-10 text-center text-sm text-muted">
                      No upcoming deadlines.
                    </div>
                  ) : (
                    stats.upcomingDeadlines.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => navigate(`/tasks/${item.id}`)}
                        className="surface-subtle rounded-2xl p-3.5 cursor-pointer flex items-center justify-between hover:border-amber-500/55 transition-colors"
                      >
                        <div className="min-w-0 pr-3">
                          <p className="text-sm font-semibold text-main truncate">{item.title}</p>
                          <p className="text-xs text-muted truncate mt-0.5">{item.project}</p>
                        </div>
                        <span className="rounded-full border border-[var(--border-main)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-amber-500 shrink-0">
                          {item.due}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </section>

            {/* Spotmies-Style 4-Column Quick Access ("Workspace Pillars") */}
            <section className="space-y-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 font-semibold">
                    Quick Access
                  </p>
                  <h2 className="mt-1 text-2xl md:text-3xl font-bold tracking-tight text-main">
                    Workspace <span className="text-muted">Modules</span>
                  </h2>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {workflowPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    onClick={() => navigate(pillar.path)}
                    className="group card-simple card-simple-hover p-6 md:p-7 flex flex-col justify-between min-h-[185px] cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <div className="surface-subtle flex h-11 w-11 items-center justify-center rounded-2xl text-amber-500 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        <pillar.icon size={19} />
                      </div>
                      <span className="text-2xl font-bold tracking-tight text-muted/35">
                        {pillar.num}
                      </span>
                    </div>
                    <div className="mt-6">
                      <h3 className="text-lg font-bold text-main flex items-center justify-between">
                        <span>{pillar.title}</span>
                        <ArrowRight size={15} className="text-muted group-hover:text-amber-500 transition-colors" />
                      </h3>
                      <p className="mt-1.5 text-xs text-muted leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
