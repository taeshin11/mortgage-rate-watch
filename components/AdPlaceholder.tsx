export function AdPlaceholder({ label, className }: { label: string; className?: string }) {
  if (process.env.NODE_ENV !== 'development') return null;
  return (
    <div className={className}>
      <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center text-slate-400 text-sm">
        [{label}]
      </div>
    </div>
  );
}
