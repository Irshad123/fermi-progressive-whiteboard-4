export function QuestionCard() {
  return (
    <div className="sticky top-0 z-20 rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-soft backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-500">Problem</p>
      <h1 className="mt-2 text-lg font-semibold text-slate-900">
        A car travels at 60 km/h for 2 hours and then 80 km/h for 1 hour. What is the average speed?
      </h1>
    </div>
  );
}
