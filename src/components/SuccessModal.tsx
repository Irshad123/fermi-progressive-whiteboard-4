import { motion } from 'framer-motion';

export function SuccessModal() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-2 w-2 rounded-full bg-emerald-300/80"
            initial={{ x: '50vw', y: '30vh', opacity: 1 }}
            animate={{ x: `${8 + ((i * 31) % 80)}vw`, y: `${65 + ((i * 23) % 30)}vh`, opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeOut', delay: i * 0.02 }}
          />
        ))}
      </div>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative w-full max-w-md rounded-2xl border border-emerald-100 bg-white p-8 text-center shadow-[0_0_60px_rgba(16,185,129,0.25)]"
      >
        <p className="text-4xl">✔</p>
        <h3 className="mt-2 text-2xl font-semibold text-slate-900">Correct!</h3>
        <p className="mt-2 text-slate-600">Average speed = 66.67 km/h</p>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: -6, opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.8, repeat: Infinity, repeatType: 'mirror' }}
          className="mt-4 text-sm font-semibold text-emerald-600"
        >
          +50 XP
        </motion.p>
      </motion.div>
    </div>
  );
}
