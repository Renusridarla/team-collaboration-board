import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useToast } from './Toast';

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const [status, setStatus] = useState(task.status || 'To Do');
  const toast = useToast();

  const handleStatusChange = async (event) => {
    const nextStatus = event.target.value;
    setStatus(nextStatus);
    try {
      await api.patch(`/tasks/${task._id}/status`, { status: nextStatus });
      toast.success(`Task status updated to ${nextStatus}`);
      if (onStatusChange) onStatusChange();
      try {
        window.dispatchEvent(new Event('tasksUpdated'));
      } catch (e) {}
    } catch (error) {
      setStatus(task.status);
      toast.error('Failed to update task status');
    }
  };

  return (
    <div className="card-simple card-simple-hover p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-muted">{task.projectId?.projectName || 'Project'}</p>
            <h3 className="mt-0.5 text-base font-semibold text-main">{task.title}</h3>
          </div>
          <span className="surface-subtle rounded-md px-2.5 py-0.5 text-xs font-medium text-muted shrink-0">
            {task.priority || 'Medium'}
          </span>
        </div>

        <p className="mt-2.5 text-sm text-muted line-clamp-2">
          {task.description || 'No description provided.'}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="surface-subtle rounded-md px-2 py-1">
            {status}
          </span>
          <span className="surface-subtle rounded-md px-2 py-1">
            {task.assignedTo?.name || 'Unassigned'}
          </span>
          <span className="surface-subtle rounded-md px-2 py-1">
            {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}
          </span>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-[var(--border-main)] flex flex-wrap items-center justify-between gap-2">
        <select
          value={status}
          onChange={handleStatusChange}
          className="input-simple px-2.5 py-1.5 text-xs"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <div className="flex items-center gap-2">
          <Link
            to={`/tasks/${task._id}`}
            className="btn-secondary px-2.5 py-1 text-xs"
          >
            View
          </Link>
          <button
            onClick={() => onEdit(task)}
            className="btn-secondary px-2.5 py-1 text-xs"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task)}
            className="btn-secondary px-2.5 py-1 text-xs hover:text-rose-500"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
