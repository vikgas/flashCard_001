import React, { useState, useEffect, useMemo } from 'react';
import type { MultipleChoiceCardData } from '../types';

interface MultipleChoiceCardProps {
  cardData: MultipleChoiceCardData;
  onComplete: (isCorrect: boolean) => void;
}

const MultipleChoiceCard: React.FC<MultipleChoiceCardProps> = ({ cardData, onComplete }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<string[]>([]);

  // Fisher-Yates shuffle algoritmus a tökéletes véletlenszerűségért
  const shuffledOptions = useMemo(() => {
    const options = [...cardData.options];
    for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
    }
    return options;
  }, [cardData]);

  useEffect(() => {
    setSelected(null);
    setSubmitted(false);
    setEliminatedOptions([]);
  }, [cardData]);

  const isCorrect = selected === cardData.correctAnswer;

  const handleSelect = (option: string) => {
    if (eliminatedOptions.includes(option)) return;
    if (submitted && isCorrect) return;

    if (submitted && !isCorrect) {
      if (selected && !eliminatedOptions.includes(selected)) {
        setEliminatedOptions(prev => [...prev, selected]);
      }
      setSelected(option);
      setSubmitted(false);
      return;
    }

    setSelected(option);
  };
  
  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
  };

  const handleRetry = () => {
    if (selected && !eliminatedOptions.includes(selected)) {
      setEliminatedOptions(prev => [...prev, selected]);
    }
    setSelected(null);
    setSubmitted(false);
  };

  const handleNext = () => {
    if (isCorrect) {
      onComplete(true);
    }
  };

  const getOptionStyle = (option: string) => {
    const base = "w-full p-4 rounded-xl text-left transition-all duration-200 border-2 text-lg font-medium relative overflow-hidden group";
    const isEliminated = eliminatedOptions.includes(option);

    if (isEliminated) {
      return `${base} bg-rose-50/30 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/30 text-rose-400 dark:text-rose-500/60 opacity-50 cursor-not-allowed line-through`;
    }

    if (submitted) {
      if (isCorrect) {
        if (option === cardData.correctAnswer) {
          return `${base} bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500 text-emerald-700 dark:text-emerald-400 font-bold shadow-sm`;
        }
        return `${base} bg-slate-50 dark:bg-slate-800 border-transparent opacity-40 cursor-default`;
      } else {
        if (option === selected) {
          return `${base} bg-rose-50 dark:bg-rose-900/20 border-rose-500 text-rose-700 dark:text-rose-400 shadow-sm animate-pulse`;
        }
      }
    }

    if (option === selected) {
      return `${base} bg-indigo-50 dark:bg-indigo-900/20 border-indigo-500 text-indigo-700 dark:text-indigo-400 shadow-md transform scale-[1.01]`;
    }

    return `${base} bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 cursor-pointer`;
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700">
      <div className="p-8 pb-6 bg-gradient-to-br from-indigo-50 to-white dark:from-slate-800 dark:to-slate-800 border-b border-slate-100 dark:border-slate-700">
        <h3 className="text-sm font-bold text-indigo-500 dark:text-indigo-400 uppercase tracking-wider mb-3">Fordítsd le ezt:</h3>
        <p className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 leading-tight">
          {cardData.question}
        </p>
      </div>

      <div className="p-8 space-y-4">
        {shuffledOptions.map((option, idx) => {
          const isEliminated = eliminatedOptions.includes(option);
          const isCurrentWrong = submitted && !isCorrect && option === selected;
          const isCurrentCorrect = submitted && isCorrect && option === cardData.correctAnswer;

          return (
            <button
              key={idx}
              onClick={() => handleSelect(option)}
              disabled={isEliminated || (submitted && isCorrect)}
              className={getOptionStyle(option)}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {isCurrentCorrect && (
                  <svg className="w-6 h-6 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {(isCurrentWrong || isEliminated) && (
                  <svg className="w-6 h-6 text-rose-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="px-8 pb-8">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={!selected}
            className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Ellenőrzés
          </button>
        ) : isCorrect ? (
          <button
            onClick={handleNext}
            className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 dark:shadow-none hover:bg-emerald-600 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span>Tovább</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        ) : (
          <button
            onClick={handleRetry}
            className="w-full py-4 bg-rose-600 text-white font-bold rounded-xl shadow-lg shadow-rose-200 dark:shadow-none hover:bg-rose-700 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Nem talált – Próbáld újra!</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default MultipleChoiceCard;