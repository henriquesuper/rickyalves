// Shown while the piano route loads. Same dark terminal language as the page itself.
export default function PianoLoading() {
  return (
    <div data-route-loading className="flex min-h-screen flex-col items-center justify-center gap-8 bg-black px-4 font-mono">
      <div className="text-sm font-bold tracking-[0.2em] text-green-500 md:text-base">
        LOADING_AUDIO_SUBROUTINE
      </div>

      {/* Keyboard placeholder */}
      <div className="flex h-40 w-full max-w-[800px] gap-1 rounded-lg border border-green-500/30 bg-black/40 p-3">
        {[...Array(14)].map((_, i) => (
          <div
            key={i}
            className="h-full flex-1 animate-pulse rounded-b-sm border border-white/10 bg-white/5"
            style={{ animationDelay: `${i * 80}ms` }}
          />
        ))}
      </div>

      <div className="animate-pulse text-xs text-green-500/50">STAND_BY...</div>
    </div>
  );
}
