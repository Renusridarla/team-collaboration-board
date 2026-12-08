export default function Activity({ item }) {
  return (
    <div className="py-3 border-b border-[var(--border-main)] last:border-b-0">
      <div className="text-xs text-muted">
        {item.userId?.name || 'User'} · {new Date(item.createdAt).toLocaleString()}
      </div>
      <div className="mt-1 text-sm text-main">
        {item.description || `${item.action} ${item.entityType || ''}`}
      </div>
    </div>
  );
}
