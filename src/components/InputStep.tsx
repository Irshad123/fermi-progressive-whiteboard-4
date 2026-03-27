import { FormEvent, useMemo, useState } from 'react';

interface InputStepProps {
  prompt: string;
  errorMessage: string;
  hint?: string;
  onValidate: (value: string) => boolean;
  onCorrect: (value: string) => void;
}

export function InputStep({ prompt, errorMessage, hint, onValidate, onCorrect }: InputStepProps) {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [shake, setShake] = useState(false);
  const placeholder = useMemo(() => `e.g. ${72 + Math.floor(Math.random() * 10)}`, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (onValidate(value)) {
      setStatus('success');
      onCorrect(value);
      return;
    }

    setStatus('error');
    setShake(true);
    window.setTimeout(() => setShake(false), 380);
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
      <label htmlFor="guided-input" className="text-xl font-semibold text-slate-900">
        {prompt}
      </label>
      <input
        id="guided-input"
        autoFocus
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          if (status !== 'idle') setStatus('idle');
        }}
        placeholder={placeholder}
        className={`mt-4 min-h-14 w-full rounded-xl border-2 px-4 text-lg outline-none transition-all duration-200 ${
          status === 'error'
            ? 'border-rose-400 shake'
            : status === 'success'
              ? 'border-emerald-400'
              : 'border-indigo-500 focus:scale-[1.02] focus:shadow-[0_0_0_4px_rgba(99,102,241,0.15)]'
        }`}
      />
      <button className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 font-medium text-white hover:bg-indigo-700">Check</button>
      {status === 'error' && (
        <p className={`mt-3 text-sm text-rose-600 ${shake ? 'shake' : ''}`}>
          {errorMessage} {hint ? <span className="text-slate-500">{hint}</span> : null}
        </p>
      )}
      {status === 'success' && <p className="mt-3 text-sm text-emerald-600">That’s correct</p>}
    </form>
  );
}
