import React from 'react';
import type { LessonState } from '../types';

interface LessonProgressProps {
  current: number;
  total: number;
  mode: LessonState;
}

const LessonProgress: React.FC<LessonProgressProps> = ({ current, total, mode }) => {
  const percentage = Math.min(100, (current / total) * 100);

  return (
    <div className="w-full max-w-2xl mx-auto mb-6">
      <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
        <span>{mode === 'reviewing' ? 'Ismétlés' : 'Haladás'}</span>
        <span>{current} / {total}</span>
      </div>
      <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-500 ease-out rounded-full ${mode === 'reviewing' ? 'bg-amber-500' : 'bg-indigo-500'}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default LessonProgress;