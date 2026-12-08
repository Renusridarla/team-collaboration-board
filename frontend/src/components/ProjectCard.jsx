import { Link } from 'react-router-dom';
import { Users, Calendar, FolderKanban, ArrowRight } from 'lucide-react';

export default function ProjectCard({ project, onEdit, onDelete }) {
  const formattedDate = project?.createdAt ? new Date(project.createdAt).toLocaleDateString() : 'Recently';

  return (
    <div className="group card-simple card-simple-hover p-6 md:p-7 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="surface-subtle flex h-11 w-11 items-center justify-center rounded-2xl text-amber-500 group-hover:bg-orange-600 group-hover:text-white transition-colors shrink-0">
            <FolderKanban size={19} />
          </div>
          <span className="surface-subtle rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-500 shrink-0">
            {project?.status || 'Active'}
          </span>
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
          {project?.workspaceName || 'Workspace'}
        </p>
        <h3 className="mt-1 text-xl font-bold tracking-tight text-main truncate">
          {project?.projectName || 'Untitled Project'}
        </h3>

        <p className="mt-2.5 text-sm text-muted line-clamp-2 leading-relaxed">
          {project?.description || 'No description provided yet.'}
        </p>

        <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Users size={13} className="text-amber-500" />
            {project?.members?.length || 0} members
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={13} className="text-amber-500" />
            {formattedDate}
          </span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--border-main)] flex items-center justify-between gap-2">
        <Link
          to={`/projects/${project?._id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-500 hover:text-amber-500"
        >
          <span>View Details</span>
          <ArrowRight size={13} />
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(project)}
            className="btn-secondary px-3 py-1.5 text-xs cursor-pointer"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(project)}
            className="btn-secondary px-3 py-1.5 text-xs hover:text-rose-500 cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
