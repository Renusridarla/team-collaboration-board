import { useEffect, useState, useRef } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function SearchBar({ placeholder = 'Search projects, tasks...' }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const ref = useRef();

  useEffect(() => {
    if (!query.trim()) {
      setResults(null);
      return;
    }
    const id = setTimeout(async () => {
      try {
        const res = await api.get(`/search?q=${encodeURIComponent(query)}`);
        setResults(res.data);
        setOpen(true);
      } catch (e) {
        setResults(null);
      }
    }, 300);
    return () => clearTimeout(id);
  }, [query]);

  useEffect(() => {
    const handle = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('click', handle);
    return () => document.removeEventListener('click', handle);
  }, []);

  const openResult = (type, id) => {
    setOpen(false);
    if (type === 'task') navigate(`/tasks/${id}`);
    if (type === 'project') navigate(`/projects/${id}`);
    if (type === 'comment') {
      navigate('/tasks');
    }
  };

  return (
    <div ref={ref} className="relative">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => query && setOpen(true)}
        placeholder={placeholder}
        className="input-simple px-3 py-1.5 text-sm w-60"
      />

      {open && results && (
        <div className="card-simple absolute right-0 z-50 mt-2 w-80 p-3 shadow-lg">
          <div className="space-y-2">
            {results.projects?.length > 0 && (
              <div>
                <div className="text-xs text-muted font-medium mb-1">Projects</div>
                {results.projects.slice(0, 5).map((p) => (
                  <div
                    key={p._id}
                    onClick={() => openResult('project', p._id)}
                    className="cursor-pointer rounded px-2 py-1 text-sm text-main hover:bg-[var(--bg-subtle)]"
                  >
                    {p.projectName}
                  </div>
                ))}
              </div>
            )}

            {results.tasks?.length > 0 && (
              <div>
                <div className="text-xs text-muted font-medium mb-1">Tasks</div>
                {results.tasks.slice(0, 5).map((t) => (
                  <div
                    key={t._id}
                    onClick={() => openResult('task', t._id)}
                    className="cursor-pointer rounded px-2 py-1 text-sm text-main hover:bg-[var(--bg-subtle)]"
                  >
                    {t.title}
                  </div>
                ))}
              </div>
            )}

            {results.comments?.length > 0 && (
              <div>
                <div className="text-xs text-muted font-medium mb-1">Comments</div>
                {results.comments.slice(0, 5).map((c) => (
                  <div key={c._id} className="px-2 py-1 text-sm text-muted">
                    {c.comment.slice(0, 80)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
