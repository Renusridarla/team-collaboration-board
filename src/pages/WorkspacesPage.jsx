import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import EmptyState from '../components/EmptyState';
import { CardSkeleton } from '../components/SkeletonLoader';
import { useToast } from '../components/Toast';
import api from '../services/api';
import { Building2, Plus, Users, ArrowRight } from 'lucide-react';

export default function WorkspacesPage() {
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const fetchWorkspaces = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/workspaces');
      setWorkspaces(response.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load workspaces');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const handleCreateWorkspace = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      setSubmitting(true);
      await api.post('/workspaces', { name: name.trim(), description: description.trim() });
      toast.success(`Workspace "${name.trim()}" created successfully!`);
      setName('');
      setDescription('');
      setShowModal(false);
      fetchWorkspaces();
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to create workspace';
      toast.error(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout title="Workspaces">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-500">Environments</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-main">Your Workspaces</h2>
            <p className="text-sm text-muted">Manage collaboration environments and team projects.</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary inline-flex items-center justify-center gap-2 pl-5 pr-3 py-2 text-sm cursor-pointer"
          >
            <span>Create Workspace</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/15">
              <Plus size={14} />
            </span>
          </button>
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="card-simple p-6 text-center text-muted">
            <p className="text-sm">{error}</p>
            <button onClick={fetchWorkspaces} className="btn-secondary mt-4 px-4 py-2 text-sm">
              Retry
            </button>
          </div>
        ) : workspaces.length === 0 ? (
          <EmptyState
            title="No workspaces yet"
            description="Create your first workspace to collaborate with your team."
            actionText="Create Workspace"
            onAction={() => setShowModal(true)}
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {workspaces.map((ws) => (
              <div
                key={ws._id}
                onClick={() => navigate(`/workspaces/${ws._id}`)}
                className="group card-simple card-simple-hover p-6 md:p-7 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="surface-subtle flex h-11 w-11 items-center justify-center rounded-2xl text-amber-500 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      <Building2 size={19} />
                    </div>
                    <span className="surface-subtle text-[11px] uppercase tracking-[0.12em] font-semibold px-3 py-1 rounded-full text-amber-500">
                      {ws.owner?._id ? ws.owner.name || 'Owner' : 'Workspace'}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-main">{ws.name}</h3>
                  <p className="mt-2 text-sm text-muted line-clamp-2 leading-relaxed">
                    {ws.description || 'No description provided.'}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-main)] flex items-center justify-between text-xs text-muted">
                  <span className="flex items-center gap-1.5">
                    <Users size={13} className="text-amber-500" />
                    {ws.members?.length || 1} members
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-orange-500">
                    Open <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="card-simple w-full max-w-md p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-main mb-1">Create Workspace</h3>
            <p className="text-xs text-muted mb-4">Set up a workspace for team collaboration.</p>

            <form onSubmit={handleCreateWorkspace} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Workspace Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Engineering Team"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-simple w-full px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Optional details about this workspace"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="input-simple w-full px-3.5 py-2 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-secondary px-4 py-2 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || !name.trim()}
                  className="btn-primary px-4 py-2 text-sm"
                >
                  {submitting ? 'Creating...' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
