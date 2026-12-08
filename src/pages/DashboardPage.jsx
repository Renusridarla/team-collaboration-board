import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import ActivityTimeline from '../components/ActivityTimeline';
import { StatCardSkeleton } from '../components/SkeletonLoader';
import api from '../services/api';
import { Calendar, FolderKanban, CheckCircle2, Clock, Users, Plus } from 'lucide-react';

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
    { title: 'Total Projects', value: stats?.totalProjects ?? 0, icon: FolderKanban },
    { title: 'Total Tasks', value: stats?.totalTasks ?? 0, icon: Clock },
    { title: 'Completed', value: stats?.completedTasks ?? 0, icon: CheckCircle2 },
    { title: 'Pending', value: stats?.pendingTasks ?? 0, icon: Clock },
    { title: 'Team Members', value: stats?.teamMembers ?? 1, icon: Users },
  ];

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-main">Overview</h2>
            <p className="text-sm text-muted">Track projects, tasks, and recent activity.</p>
          </div>
          <button
            onClick={() => navigate('/projects/new')}
            className="btn-primary inline-flex items-center justify-center gap-2 px-4 py-2 text-sm"
          >
            <Plus size={16} />
            <span>New Project</span>
          </button>
        </div>

        {loading ? (
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {[...Array(5)].map((_, i) => (
              <StatCardSkeleton key={i} />
            ))}
          </section>
        ) : error ? (
          <div className="card-simple p-6 text-center text-muted">
            <p className="text-sm">{error}</p>
            <button onClick={loadDashboardData} className="btn-secondary mt-4 px-4 py-2 text-sm">
              Retry
            </button>
          </div>
        ) : (
          <>
            {/* Simple Stat Cards */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
              {statItems.map((s) => (
                <div key={s.title} className="card-simple p-5">
                  <div className="flex items-center justify-between text-muted">
                    <span className="text-xs font-medium">{s.title}</span>
                    <s.icon size={16} className="text-amber-500" />
                  </div>
                  <p className="mt-3 text-2xl font-bold text-main">{s.value}</p>
                </div>
              ))}
            </section>

            {/* Activity & Deadlines */}
            <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="card-simple p-5">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-main)]">
                  <h2 className="text-base font-semibold text-main">Recent Activity</h2>
                  <button
                    onClick={() => navigate('/activity')}
                    className="text-xs font-medium text-orange-500 hover:text-amber-500"
                  >
                    View all
                  </button>
                </div>
                <div className="mt-2">
                  <ActivityTimeline limit={8} />
                </div>
              </div>

              <div className="card-simple p-5">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-main)]">
                  <h2 className="text-base font-semibold text-main">Upcoming Deadlines</h2>
                  <Calendar size={16} className="text-muted" />
                </div>

                <div className="mt-3 space-y-2.5">
                  {!stats?.upcomingDeadlines || stats.upcomingDeadlines.length === 0 ? (
                    <div className="py-8 text-center text-sm text-muted">
                      No upcoming deadlines.
                    </div>
                  ) : (
                    stats.upcomingDeadlines.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => navigate(`/tasks/${item.id}`)}
                        className="surface-subtle rounded-lg p-3 cursor-pointer flex items-center justify-between hover:border-amber-500/60 transition-colors"
                      >
                        <div className="min-w-0 pr-3">
                          <p className="text-sm font-medium text-main truncate">{item.title}</p>
                          <p className="text-xs text-muted truncate">{item.project}</p>
                        </div>
                        <span className="text-xs font-medium text-muted shrink-0">
                          {item.due}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
