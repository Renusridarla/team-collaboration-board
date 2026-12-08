import { Link } from 'react-router-dom';
import { Users, Calendar } from 'lucide-react';

export default function ProjectCard({ project, onEdit, onDelete }) {
  const formattedDate = project?.createdAt ? new Date(project.createdAt).toLocaleDateString() : 'Recently';

  return (
    <div className="card-simple card-simple-hover p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-muted">{project?.workspaceName || 'Workspace'}</p>
            <h3 className="mt-0.5 text-base font-semibold text-main truncate">
              {project?.projectName || 'Untitled Project'}
            </h3>
          </div>
          <span className="surface-subtle rounded-md px-2.5 py-0.5 text-xs font-medium text-muted shrink-0">
            {project?.status || 'Active'}
          </span>
        </div>

        <p className="mt-2.5 text-sm text-muted line-clamp-2">
          {project?.description || 'No description provided yet.'}
        </p>

        <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Users size={13} />
            {project?.members?.length || 0} members
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={13} />
            {formattedDate}
          </span>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-[var(--border-main)] flex items-center justify-between gap-2">
        <Link
          to={`/projects/${project?._id}`}
          className="text-xs font-semibold text-indigo-500 hover:text-indigo-400"
        >
          View details
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(project)}
            className="btn-secondary px-2.5 py-1 text-xs"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(project)}
            className="btn-secondary px-2.5 py-1 text-xs hover:text-rose-500"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
