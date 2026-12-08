import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import DashboardLayout from '../components/DashboardLayout';
import EmptyState from '../components/EmptyState';
import { CardSkeleton } from '../components/SkeletonLoader';
import ProjectList from '../components/ProjectList';
import { useProjects } from '../hooks/useProjects';
import { Plus } from 'lucide-react';

export default function ProjectsPage() {
  const navigate = useNavigate();
  const { projects, loading, error, success, setSuccess, setError, loadProjects } = useProjects();

  const handleEdit = (project) => {
    navigate(`/projects/${project._id}/edit`);
  };

  const handleDelete = async (project) => {
    const confirmed = window.confirm(`Delete project "${project.projectName}"?`);
    if (!confirmed) return;

    try {
      await api.delete(`/projects/${project._id}`);
      setSuccess('Project deleted successfully.');
      await loadProjects();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete project');
    }
  };

  return (
    <DashboardLayout title="Projects">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-main">Projects</h2>
            <p className="text-sm text-muted">Browse and manage team projects.</p>
          </div>
          <Link
            to="/projects/new"
            className="btn-primary inline-flex items-center justify-center gap-2 px-4 py-2 text-sm"
          >
            <Plus size={16} />
            <span>Create Project</span>
          </Link>
        </div>

        {error ? (
          <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-400">
            {error}
          </div>
        ) : null}

        {success ? (
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
            {success}
          </div>
        ) : null}

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : !projects || projects.length === 0 ? (
          <EmptyState
            title="No projects available"
            description="Create a project to get started."
            actionText="Create Project"
            onAction={() => navigate('/projects/new')}
          />
        ) : (
          <ProjectList projects={projects} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </div>
    </DashboardLayout>
  );
}
