import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { useToast } from '../components/Toast';
import api from '../services/api';
import { Users, Mail, Check, X, UserPlus, Building2 } from 'lucide-react';

export default function TeamPage() {
  const [users, setUsers] = useState([]);
  const [workspaces, setWorkspaces] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedWorkspace, setSelectedWorkspace] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviting, setInviting] = useState(false);
  const toast = useToast();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersRes, wsRes, invRes] = await Promise.allSettled([
        api.get('/auth/users'),
        api.get('/workspaces'),
        api.get('/invitations'),
      ]);

      if (usersRes.status === 'fulfilled') setUsers(usersRes.value.data || []);
      if (wsRes.status === 'fulfilled') {
        const ws = wsRes.value.data || [];
        setWorkspaces(ws);
        if (ws.length > 0 && !selectedWorkspace) {
          setSelectedWorkspace(ws[0]._id);
        }
      }
      if (invRes.status === 'fulfilled') setInvitations(invRes.value.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSendInvite = async (e) => {
    e.preventDefault();
    if (!selectedWorkspace || !inviteEmail.trim()) return;

    try {
      setInviting(true);
      const res = await api.post(`/workspaces/${selectedWorkspace}/invite`, { email: inviteEmail.trim() });
      toast.success(res.data?.message || 'Member added to workspace successfully!');
      setInviteEmail('');
      fetchData();
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to send invite';
      toast.error(errorMsg);
    } finally {
      setInviting(false);
    }
  };

  const handleRespondInvitation = async (invitationId, action) => {
    try {
      await api.post(`/invitations/${invitationId}/respond`, { action });
      toast.success(`Invitation ${action}ed successfully`);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to respond to invitation');
    }
  };

  return (
    <DashboardLayout title="Team & Invitations">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-main">Team Collaboration</h2>
            <p className="text-sm text-muted">View team members and pending workspace invitations.</p>
          </div>
        </div>

        {loading ? (
          <div className="flex py-16 justify-center">
            <LoadingSpinner />
          </div>
        ) : (
          <>
            {/* Invite Form Card */}
            <div className="card-simple p-5">
              <h3 className="text-base font-semibold text-main mb-1 flex items-center gap-2">
                <UserPlus size={17} className="text-muted" /> Invite Team Member
              </h3>
              <p className="text-xs text-muted mb-4">Add a registered user to your workspace by email.</p>

              <form onSubmit={handleSendInvite} className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Target Workspace</label>
                  <select
                    value={selectedWorkspace}
                    onChange={(e) => setSelectedWorkspace(e.target.value)}
                    className="input-simple w-full px-3.5 py-2 text-sm"
                  >
                    {workspaces.map((ws) => (
                      <option key={ws._id} value={ws._id}>
                        {ws.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted mb-1">User Email</label>
                  <input
                    type="email"
                    required
                    placeholder="teammate@example.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="input-simple w-full px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={inviting || !selectedWorkspace || !inviteEmail.trim()}
                    className="btn-primary w-full px-4 py-2 text-sm"
                  >
                    {inviting ? 'Inviting...' : 'Add Member'}
                  </button>
                </div>
              </form>
            </div>

            {/* Pending Invitations Section */}
            {invitations.length > 0 && (
              <div>
                <h3 className="text-base font-semibold text-main mb-3 flex items-center gap-2">
                  <Mail size={17} className="text-muted" /> Pending Invitations ({invitations.length})
                </h3>

                <div className="space-y-3">
                  {invitations.map((inv) => (
                    <div
                      key={inv._id}
                      className="card-simple flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="surface-subtle flex h-9 w-9 items-center justify-center rounded-lg text-main">
                          <Building2 size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-main">
                            Workspace: {inv.workspaceId?.name || 'Workspace'}
                          </p>
                          <p className="text-xs text-muted">
                            Invited by <strong className="text-main">{inv.inviter?.name}</strong> ({inv.inviter?.email})
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRespondInvitation(inv._id, 'accept')}
                          className="btn-primary flex items-center gap-1.5 px-3.5 py-1.5 text-xs"
                        >
                          <Check size={14} /> Accept
                        </button>
                        <button
                          onClick={() => handleRespondInvitation(inv._id, 'reject')}
                          className="btn-secondary flex items-center gap-1.5 px-3.5 py-1.5 text-xs"
                        >
                          <X size={14} /> Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Team Members Directory */}
            <div>
              <h3 className="text-base font-semibold text-main mb-3 flex items-center gap-2">
                <Users size={17} className="text-muted" /> Team Directory ({users.length})
              </h3>

              <div className="card-simple divide-y divide-[var(--border-main)] overflow-hidden">
                {users.length === 0 ? (
                  <div className="p-6 text-center text-sm text-muted">No registered users found.</div>
                ) : (
                  users.map((u) => (
                    <div key={u._id} className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        <div className="surface-subtle flex h-9 w-9 items-center justify-center rounded-full font-semibold text-sm text-main">
                          {u.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-main">{u.name}</p>
                          <p className="text-xs text-muted">{u.email}</p>
                        </div>
                      </div>

                      <span className="surface-subtle text-xs px-2.5 py-0.5 rounded-md text-muted">
                        {u.role || 'Team Member'}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
