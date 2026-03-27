import { memo, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface Props {
  entries: string[];
}

export const SolutionTimeline = memo(function SolutionTimeline({ entries }: Props) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [entries]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
      <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-slate-500">Solution Timeline</h2>
      <div ref={listRef} className="mt-3 max-h-36 space-y-2 overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {entries.length === 0 ? (
            <motion.p key="empty" className="text-sm text-slate-400" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              Your validated steps will appear here.
            </motion.p>
          ) : (
            entries.map((entry, index) => {
              const latest = index === entries.length - 1;
              return (
                <motion.div
                  key={entry}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className={`rounded-xl border px-3 py-2 text-sm ${
                    latest ? 'border-indigo-200 bg-indigo-50 text-indigo-800' : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {entry}
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </section>
  );
});
