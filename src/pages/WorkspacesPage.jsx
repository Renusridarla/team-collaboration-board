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
            <h2 className="text-xl font-semibold text-main">Your Workspaces</h2>
            <p className="text-sm text-muted">Manage collaboration environments and team projects.</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary inline-flex items-center justify-center gap-2 px-4 py-2 text-sm"
          >
            <Plus size={16} />
            <span>Create Workspace</span>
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
                className="card-simple card-simple-hover p-5 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="surface-subtle flex h-9 w-9 items-center justify-center rounded-lg text-main">
                      <Building2 size={18} />
                    </div>
                    <span className="surface-subtle text-xs px-2.5 py-0.5 rounded-md text-muted">
                      {ws.owner?._id ? ws.owner.name || 'Owner' : 'Workspace'}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-main">{ws.name}</h3>
                  <p className="mt-1 text-sm text-muted line-clamp-2">
                    {ws.description || 'No description provided.'}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[var(--border-main)] flex items-center justify-between text-xs text-muted">
                  <span className="flex items-center gap-1.5">
                    <Users size={13} />
                    {ws.members?.length || 1} members
                  </span>
                  <span className="flex items-center gap-1 font-medium text-orange-500">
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
