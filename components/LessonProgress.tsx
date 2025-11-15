import React from 'react';
import type { LessonState } from '../types';

interface LessonProgressProps {
  current: number;
  total: number;
  mode: LessonState;
}

const LessonProgress: React.FC<LessonProgressProps> = ({ current, total, mode }) => {
  const progressPercentage = (current / total) * 100;

  const title = mode === 'reviewing' 
    ? `Hibás válaszok átnézése (${total} db)` 
    : 'Lecke folyamatban';

  return (
    <div className="w-full p-4 bg-slate-200 dark:bg-slate-800/50 rounded-xl shadow-inner mb-4">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">{title}</h3>
        <span className="text-sm font-mono text-slate-500 dark:text-slate-400">{current} / {total}</span>
      </div>
      <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-full h-2.5">
        <div 
          className="bg-sky-500 h-2.5 rounded-full transition-all duration-300 ease-out" 
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default LessonProgress;