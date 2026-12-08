export default function EmptyState({ title, description, action, actionText, onAction }) {
  return (
    <div className="card-simple border-dashed p-10 text-center">
      <h3 className="text-base font-semibold text-main">{title}</h3>
      <p className="mt-1.5 text-sm text-muted">{description}</p>
      {action ? (
        <div className="mt-5">{action}</div>
      ) : actionText && onAction ? (
        <div className="mt-5">
          <button onClick={onAction} className="btn-primary px-4 py-2 text-sm">
            {actionText}
          </button>
        </div>
      ) : null}
    </div>
  );
}
