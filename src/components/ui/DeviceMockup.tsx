import type { Project } from "@/content/projects";

/**
 * Abstract UI compositions inside desktop + phone frames.
 * Used for demonstration projects instead of fake screenshots.
 */
export function DeviceMockup({ project, compact = false }: { project: Project; compact?: boolean }) {
  const { from, to, accent } = project.palette;
  const bars = [38, 62, 48, 80, 56, 92, 70, 84];
  return (
    <div
      className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.75rem]"
      style={{ background: `linear-gradient(140deg, ${from}, ${to})` }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{ background: `radial-gradient(circle at 80% 10%, ${accent}33, transparent 55%)` }}
      />
      {/* Desktop */}
      <div className="absolute top-[12%] left-[7%] w-[74%] overflow-hidden rounded-xl border border-white/10 bg-[#122906]/90 shadow-2xl shadow-black/50 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="ml-3 h-2.5 w-1/3 rounded-full bg-white/10" />
        </div>
        <div className="flex gap-3 p-3">
          <div className="hidden w-1/5 flex-col gap-2 sm:flex">
            <span className="h-2 w-3/4 rounded-full" style={{ background: accent }} />
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="h-2 w-full rounded-full bg-white/10" />
            ))}
          </div>
          <div className="flex-1 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                  <span className="block h-1.5 w-1/2 rounded-full bg-white/20" />
                  <span className="mt-2 block h-3 w-2/3 rounded-full" style={{ background: i === 0 ? accent : "rgba(255,255,255,.35)" }} />
                </div>
              ))}
            </div>
            {!compact && (
              <div className="flex h-20 items-end gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] p-2 md:h-28">
                {bars.map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t-sm"
                    style={{ height: `${h}%`, background: i === 5 ? accent : "rgba(248,249,250,.18)" }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Phone */}
      <div className="absolute right-[6%] bottom-[8%] w-[22%] overflow-hidden rounded-[1.1rem] border border-white/15 bg-[#122906] p-1.5 shadow-2xl shadow-black/60 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-4">
        <div className="space-y-1.5 rounded-[0.8rem] bg-white/[0.04] p-2">
          <span className="mx-auto mb-2 block h-1 w-1/3 rounded-full bg-white/20" />
          <span className="block aspect-square w-full rounded-lg" style={{ background: `linear-gradient(135deg, ${accent}, ${from})` }} />
          <span className="block h-1.5 w-3/4 rounded-full bg-white/25" />
          <span className="block h-1.5 w-1/2 rounded-full bg-white/15" />
          <span className="block h-4 w-full rounded-md" style={{ background: accent }} />
        </div>
      </div>
    </div>
  );
}
