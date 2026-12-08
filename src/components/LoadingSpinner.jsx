export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border-main)] border-t-indigo-500" />
    </div>
  );
}
