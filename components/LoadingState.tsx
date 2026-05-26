export function LoadingState({ label = "Generating your study loop..." }: { label?: string }) {
  return (
    <div className="glass flex items-center gap-4 rounded-lg p-5 text-mint">
      <div className="size-5 animate-spin rounded-full border-2 border-neon border-t-transparent" />
      <p className="font-semibold">{label}</p>
    </div>
  );
}
