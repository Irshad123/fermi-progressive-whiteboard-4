import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useMemo, useState } from 'react';
import { FinalStep } from './components/FinalStep';
import { InputStep } from './components/InputStep';
import { MCQStep } from './components/MCQStep';
import { QuestionCard } from './components/QuestionCard';
import { SolutionTimeline } from './components/SolutionTimeline';
import { SuccessModal } from './components/SuccessModal';
import { useSolverStore } from './store/useSolverStore';

const transition = { duration: 0.45, ease: 'easeInOut' as const };

function App() {
  const {
    currentStep,
    subStep,
    stepsHistory,
    setSelectedConcept,
    setCar1Answer,
    setCar2Answer,
    pushHistory,
    advanceToStep2,
    advanceToSubStep2,
    advanceToFinal,
    setShowSuccess,
    showSuccess,
  } = useSolverStore();

  const [hold, setHold] = useState(false);

  const smoothAdvance = useCallback((next: () => void) => {
    setHold(true);
    window.setTimeout(() => {
      next();
      setHold(false);
    }, 760);
  }, []);

  const currentContent = useMemo(() => {
    if (currentStep === 1) {
      return (
        <MCQStep
          prompt="What should you calculate?"
          options={[
            { value: 'total-distance', label: 'Total distance', correct: true },
            { value: 'avg-speeds', label: 'Average of speeds' },
          ]}
          errorHint="We need total distance to calculate average speed"
          onCorrect={() => {
            setSelectedConcept('Total distance');
            pushHistory('Approach selected: Total distance');
            smoothAdvance(advanceToStep2);
          }}
        />
      );
    }

    if (currentStep === 2 && subStep === 1) {
      return (
        <MCQStep
          prompt="What is the distance travelled by car 1?"
          options={[
            { value: '120', label: '120 km', correct: true },
            { value: '100', label: '100 km' },
            { value: '140', label: '140 km' },
          ]}
          errorHint="Distance = speed × time"
          onCorrect={() => {
            setCar1Answer('120 km');
            pushHistory('Car 1 distance = 120 km');
            smoothAdvance(advanceToSubStep2);
          }}
        />
      );
    }

    if (currentStep === 2 && subStep === 2) {
      return (
        <InputStep
          prompt="Type your answer"
          errorMessage="Check your calculation"
          onValidate={(value) => /^\s*80(\s*km)?\s*$/i.test(value)}
          onCorrect={(value) => {
            setCar2Answer(value);
            pushHistory('Car 2 distance = 80 km');
            smoothAdvance(advanceToFinal);
          }}
        />
      );
    }

    return <FinalStep onCorrect={() => setShowSuccess(true)} />;
  }, [
    advanceToFinal,
    advanceToStep2,
    advanceToSubStep2,
    currentStep,
    pushHistory,
    setCar1Answer,
    setCar2Answer,
    setSelectedConcept,
    setShowSuccess,
    smoothAdvance,
    subStep,
  ]);

  const key = `${currentStep}-${subStep}`;

  return (
    <main className="min-h-screen bg-white px-4 py-6 text-slate-900">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
        <QuestionCard />
        <SolutionTimeline entries={stepsHistory} />

        <div className="min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: hold ? 0.85 : 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={transition}
            >
              {currentContent}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      {showSuccess && <SuccessModal />}
    </main>
  );
}

export default App;
