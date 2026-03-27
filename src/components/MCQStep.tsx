import { motion } from 'framer-motion';
import { useState } from 'react';

interface Option {
  value: string;
  label: string;
  correct?: boolean;
}

interface MCQStepProps {
  prompt: string;
  options: Option[];
  errorHint: string;
  onCorrect: (value: string) => void;
}

export function MCQStep({ prompt, options, errorHint, onCorrect }: MCQStepProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [shake, setShake] = useState(false);

  const handleSelect = (value: string, correct?: boolean) => {
    setSelected(value);
    if (correct) {
      setFeedback({ type: 'success', text: 'That’s correct' });
      onCorrect(value);
      return;
    }

    setFeedback({ type: 'error', text: 'This approach is not correct' });
    setShake(true);
    window.setTimeout(() => setShake(false), 380);
  };

  return (
    <div className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-soft ${shake ? 'shake' : ''}`}>
      <h3 className="text-xl font-semibold text-slate-900">{prompt}</h3>
      <div className="mt-5 space-y-3">
        {options.map((option) => {
          const isSelected = selected === option.value;
          const isError = isSelected && feedback?.type === 'error';
          const isSuccess = isSelected && feedback?.type === 'success';
          return (
            <button
              key={option.value}
              onClick={() => handleSelect(option.value, option.correct)}
              className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                isError
                  ? 'border-rose-300 bg-rose-50 text-rose-700'
                  : isSuccess
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                    : 'border-slate-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/40'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      {feedback && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-sm font-medium text-slate-700">
          {feedback.text}
          {feedback.type === 'error' && <span className="ml-2 text-slate-500">{errorHint}</span>}
        </motion.p>
      )}
    </div>
  );
}
