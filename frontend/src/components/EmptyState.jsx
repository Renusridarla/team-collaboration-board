export default function EmptyState({ title, description, action, actionText, onAction }) {
  return (
    <div className="card-simple border-dashed p-10 text-center">
      <h3 className="text-lg font-bold tracking-tight text-main">{title}</h3>
      <p className="mt-1.5 text-sm text-muted">{description}</p>
      {action ? (
        <div className="mt-5">{action}</div>
      ) : actionText && onAction ? (
        <div className="mt-5">
          <button onClick={onAction} className="btn-primary px-5 py-2.5 text-sm cursor-pointer">
            {actionText}
          </button>
        </div>
      ) : null}
    </div>
  );
}
