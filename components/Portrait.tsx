export function Portrait({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`premium-border glass-panel relative overflow-hidden rounded-[2rem] ${compact ? "h-72" : "h-[32rem]"}`} aria-label="Professional portrait illustration of Israel Jan Otieno">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(0,212,255,0.28),transparent_35%),linear-gradient(180deg,rgba(15,23,42,0)_0%,rgba(5,8,22,0.95)_100%)]" />
      <div className="absolute left-1/2 top-16 h-36 w-36 -translate-x-1/2 rounded-full bg-gradient-to-br from-primary/90 to-secondary/80 shadow-[0_0_70px_rgba(0,212,255,0.35)]" />
      <div className="absolute left-1/2 top-24 h-24 w-24 -translate-x-1/2 rounded-full bg-[#111827]" />
      <div className="absolute left-1/2 top-48 h-80 w-72 -translate-x-1/2 rounded-t-[7rem] bg-gradient-to-b from-slate-800 to-slate-950 shadow-2xl" />
      <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/10 bg-slate-950/60 p-5 backdrop-blur-xl">
        <p className="font-display text-xl font-semibold text-white">Israel Jan. Otieno</p>
        <p className="mt-1 text-sm text-muted">Systems & Automation Specialist</p>
      </div>
    </div>
  );
}
