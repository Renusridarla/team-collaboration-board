import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import ActivityTimeline from '../components/ActivityTimeline';
import AnimatedCounter from '../components/AnimatedCounter';
import TiltCard from '../components/TiltCard';
import Magnetic from '../components/Magnetic';
import { StatCardSkeleton } from '../components/SkeletonLoader';
import api from '../services/api';
import { Calendar, FolderKanban, CheckCircle2, Clock, Users, ArrowUpRight, Sparkles } from 'lucide-react';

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
    { title: 'Total Projects', value: stats?.totalProjects ?? 0, icon: FolderKanban, change: 'Active Projects', delay: '0ms', color: 'from-purple-500 to-indigo-500' },
    { title: 'Total Tasks', value: stats?.totalTasks ?? 0, icon: Clock, change: 'Assigned & Created', delay: '50ms', color: 'from-fuchsia-500 to-purple-500' },
    { title: 'Completed Tasks', value: stats?.completedTasks ?? 0, icon: CheckCircle2, change: 'Finished Tasks', delay: '100ms', color: 'from-emerald-500 to-teal-500' },
    { title: 'Pending Tasks', value: stats?.pendingTasks ?? 0, icon: Clock, change: 'Work In Progress', delay: '150ms', color: 'from-amber-500 to-orange-500' },
    { title: 'Team Members', value: stats?.teamMembers ?? 1, icon: Users, change: 'Collaborators', delay: '200ms', color: 'from-purple-400 to-pink-500' },
  ];

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-8">
        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-purple-800/40 bg-gradient-to-r from-purple-950/80 via-indigo-950/40 to-[#090710] p-6 shadow-2xl shadow-purple-950/40">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-purple-600/20 blur-3xl" />
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative z-10">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-300 mb-2">
                <Sparkles size={13} className="text-purple-400" /> Executive Overview
              </div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">Team Collaboration Workspace</h2>
              <p className="text-sm text-purple-200/70 mt-1">Real-time metrics, project milestones, and activity timeline.</p>
            </div>
            <Magnetic strength={6}>
              <button
                onClick={() => navigate('/projects/new')}
                className="btn-purple-glow px-4 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
              >
                <span>+ New Project</span>
              </button>
            </Magnetic>
          </div>
        </div>

        {loading ? (
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {[...Array(5)].map((_, i) => (
              <StatCardSkeleton key={i} />
            ))}
          </section>
        ) : error ? (
          <div className="rounded-2xl border border-purple-900/40 bg-purple-950/20 p-6 text-center text-purple-300">
            <p>{error}</p>
            <button
              onClick={loadDashboardData}
              className="mt-4 rounded-xl bg-purple-900/60 px-4 py-2 text-sm font-semibold text-white btn-interaction hover:bg-purple-800"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {/* Dynamic Stat Cards */}
            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              {statItems.map((s) => (
                <TiltCard
                  key={s.title}
                  className="glass-card-purple p-5 flex flex-col justify-between animate-fade-in relative overflow-hidden"
                  style={{ animationDelay: s.delay }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-purple-300/80 uppercase tracking-wider">{s.title}</span>
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-white shadow-md shadow-purple-950/50`}>
                      <s.icon size={18} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-3xl font-black text-white tracking-tight">
                      <AnimatedCounter value={s.value} />
                    </p>
                    <p className="mt-1 text-xs font-medium text-purple-300/60">{s.change}</p>
                  </div>
                </TiltCard>
              ))}
            </section>

            {/* Content Split: Recent Activity & Deadlines */}
            <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              {/* Recent Activity */}
              <TiltCard className="glass-card-purple p-6 shadow-2xl animate-fade-in">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-900/40">
                  <div>
                    <h2 className="text-lg font-bold text-white tracking-tight">Recent Activity</h2>
                    <p className="text-xs text-purple-300/70">Real-time updates from workspace team members</p>
                  </div>
                  <Magnetic strength={4}>
                    <button
                      onClick={() => navigate('/activity')}
                      className="flex items-center gap-1 text-xs font-semibold text-purple-300 hover:text-white transition-colors"
                    >
                      View all <ArrowUpRight size={14} />
                    </button>
                  </Magnetic>
                </div>
                <div className="mt-4 space-y-3">
                  <ActivityTimeline limit={8} />
                </div>
              </TiltCard>

              {/* Upcoming Deadlines */}
              <TiltCard className="glass-card-purple p-6 shadow-2xl animate-fade-in">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-900/40">
                  <div>
                    <h2 className="text-lg font-bold text-white tracking-tight">Upcoming Deadlines</h2>
                    <p className="text-xs text-purple-300/70">Tasks requiring attention from team</p>
                  </div>
                  <Calendar size={18} className="text-purple-400" />
                </div>

                <div className="mt-4 space-y-3">
                  {!stats?.upcomingDeadlines || stats.upcomingDeadlines.length === 0 ? (
                    <div className="py-8 text-center text-xs text-purple-300/60">
                      No upcoming task deadlines found.
                    </div>
                  ) : (
                    stats.upcomingDeadlines.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => navigate(`/tasks/${item.id}`)}
                        className="rounded-xl border border-purple-900/30 bg-purple-950/30 p-3.5 card-hover cursor-pointer flex items-center justify-between"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{item.title}</p>
                          <p className="text-xs text-purple-300/70 mt-0.5">{item.project}</p>
                        </div>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-900/50 text-purple-200 border border-purple-700/50">
                          {item.due}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </TiltCard>
            </section>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
