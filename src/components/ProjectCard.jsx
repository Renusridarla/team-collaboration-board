import { Link } from 'react-router-dom';
import TiltCard from './TiltCard';
import { FolderKanban, Users, Calendar, ArrowRight } from 'lucide-react';

export default function ProjectCard({ project, onEdit, onDelete }) {
  const formattedDate = project?.createdAt ? new Date(project.createdAt).toLocaleDateString() : 'Recently';

  return (
    <TiltCard className="glass-card-purple group p-5 flex flex-col justify-between rounded-2xl relative overflow-hidden">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/30 to-indigo-600/20 border border-purple-500/40 text-purple-300 shadow-md shadow-purple-950/40">
              <FolderKanban size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-purple-400/90">{project?.workspaceName || 'Workspace'}</p>
              <h3 className="text-base font-bold text-white tracking-tight group-hover:text-purple-200 transition-colors">
                {project?.projectName || 'Untitled Project'}
              </h3>
            </div>
          </div>
          <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-0.5 text-xs font-semibold text-purple-300">
            {project?.status || 'Active'}
          </span>
        </div>

        <p className="mt-2 text-xs text-purple-200/70 line-clamp-2">
          {project?.description || 'No description provided yet.'}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs text-purple-300/80">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-900/40 bg-purple-950/40 px-2.5 py-1">
            <Users size={13} className="text-purple-400" />
            {project?.members?.length || 0} members
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-900/40 bg-purple-950/40 px-2.5 py-1">
            <Calendar size={13} className="text-purple-400" />
            {formattedDate}
          </span>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-purple-900/40 flex items-center justify-between">
        <Link
          to={`/projects/${project?._id}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-purple-400 hover:text-white transition-colors"
        >
          View Details <ArrowRight size={13} />
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(project)}
            className="rounded-lg border border-purple-800/60 bg-purple-950/60 px-3 py-1 text-xs font-semibold text-purple-200 btn-interaction hover:bg-purple-900/80 hover:text-white"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(project)}
            className="rounded-lg border border-rose-900/40 bg-rose-950/20 px-3 py-1 text-xs font-semibold text-rose-300/80 btn-interaction hover:text-rose-200 hover:bg-rose-900/40"
          >
            Delete
          </button>
        </div>
      </div>
    </TiltCard>
  );
}
