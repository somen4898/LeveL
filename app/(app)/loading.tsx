export default function AppLoading() {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-hair-2 border-t-ember rounded-full animate-spin" />
        <span className="font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-3">
          LOADING
        </span>
      </div>
    </div>
  );
}
