
import React, { useState } from 'react';

interface LessonConfiguratorProps {
  onStart: (taskCount: number) => void;
  buttonLabel?: string;
}

const LessonConfigurator: React.FC<LessonConfiguratorProps> = ({ onStart, buttonLabel }) => {
  const [taskCount, setTaskCount] = useState<number>(10);

  return (
    <div className="w-full max-w-xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 p-8 space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">Lecke összeállítása</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Állítsd be a feladatok mennyiségét</p>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-xl">
        <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-bold text-slate-500 uppercase">Kártyák száma</span>
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{taskCount}</span>
        </div>
        <input
          type="range"
          min="5"
          max="100"
          step="5"
          value={taskCount}
          onChange={(e) => setTaskCount(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-2">
            <span>5</span>
            <span>50</span>
            <span>100</span>
        </div>
      </div>

      <button
        onClick={() => onStart(taskCount)}
        className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transform active:scale-95 transition-all"
      >
        {buttonLabel || 'Lecke Generálása'}
      </button>
    </div>
  );
};

export default LessonConfigurator;
