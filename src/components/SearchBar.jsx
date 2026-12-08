import { useEffect, useState, useRef } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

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
      <div className="relative">
        <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setOpen(true)}
          placeholder={placeholder}
          className="w-full xl:w-52 rounded-full border border-[var(--border-main)] bg-[var(--bg-subtle)] pl-9 pr-3.5 py-1.5 text-xs text-main placeholder:text-muted focus:border-amber-500 focus:outline-none transition-colors"
        />
      </div>

      {open && results && (
        <div className="card-simple absolute right-0 z-50 mt-2 w-80 p-3.5 shadow-xl">
          <div className="space-y-2.5">
            {results.projects?.length > 0 && (
              <div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-muted font-medium mb-1">Projects</div>
                {results.projects.slice(0, 5).map((p) => (
                  <div
                    key={p._id}
                    onClick={() => openResult('project', p._id)}
                    className="cursor-pointer rounded-xl px-2.5 py-1.5 text-sm text-main hover:bg-[var(--bg-subtle)]"
                  >
                    {p.projectName}
                  </div>
                ))}
              </div>
            )}

            {results.tasks?.length > 0 && (
              <div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-muted font-medium mb-1">Tasks</div>
                {results.tasks.slice(0, 5).map((t) => (
                  <div
                    key={t._id}
                    onClick={() => openResult('task', t._id)}
                    className="cursor-pointer rounded-xl px-2.5 py-1.5 text-sm text-main hover:bg-[var(--bg-subtle)]"
                  >
                    {t.title}
                  </div>
                ))}
              </div>
            )}

            {results.comments?.length > 0 && (
              <div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-muted font-medium mb-1">Comments</div>
                {results.comments.slice(0, 5).map((c) => (
                  <div key={c._id} className="px-2.5 py-1 text-sm text-muted">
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
