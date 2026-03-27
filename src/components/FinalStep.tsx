import { FormEvent, useMemo, useState } from 'react';
import { WhiteboardCanvas } from './WhiteboardCanvas';

interface FinalStepProps {
  onCorrect: () => void;
}

const acceptsFinal = (value: string) => {
  const numeric = Number.parseFloat(value.toLowerCase().replace(/km\/?h|km|h/g, '').trim());
  return Math.abs(numeric - 66.67) < 0.05 || Math.abs(numeric - 66.6) < 0.05;
};

export function FinalStep({ onCorrect }: FinalStepProps) {
  const [value, setValue] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [status, setStatus] = useState<'idle' | 'error'>('idle');
  const placeholder = useMemo(() => `e.g. ${(70 + Math.random() * 9).toFixed(1)} km/h`, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (acceptsFinal(value)) {
      onCorrect();
      return;
    }
    setStatus('error');
    setAttempts((prev) => prev + 1);
  };

  return (
    <div className="space-y-5">
      <WhiteboardCanvas />
      <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
        <label htmlFor="final" className="text-xl font-semibold text-slate-900">
          Enter final average speed
        </label>
        <input
          id="final"
          autoFocus
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (status === 'error') setStatus('idle');
          }}
          placeholder={placeholder}
          className={`mt-4 min-h-14 w-full rounded-xl border-2 px-4 text-lg outline-none transition-all ${
            status === 'error'
              ? 'border-rose-400 shake'
              : 'border-indigo-500 focus:scale-[1.02] focus:shadow-[0_0_0_4px_rgba(99,102,241,0.15)]'
          }`}
        />
        <button className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 font-medium text-white hover:bg-indigo-700">Submit</button>
        {status === 'error' && <p className="mt-3 text-sm text-rose-600">Not quite right</p>}
        {attempts >= 2 && <p className="mt-1 text-sm text-slate-500">Average speed = total distance / total time</p>}
      </form>
    </div>
  );
}
