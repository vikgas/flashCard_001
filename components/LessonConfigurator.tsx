import React, { useState } from 'react';

interface LessonConfiguratorProps {
  onStart: (taskCount: number) => void;
}

const LessonConfigurator: React.FC<LessonConfiguratorProps> = ({ onStart }) => {
  const [taskCount, setTaskCount] = useState<number>(10);

  const handleStartClick = () => {
    if (taskCount > 0 && taskCount <= 50) {
      onStart(taskCount);
    }
  };

  return (
    <div className="w-full p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg space-y-4">
      <h2 className="text-xl font-bold text-center text-slate-800 dark:text-slate-200">Lecke beállításai</h2>
      <div>
        <label htmlFor="task-count" className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
          Feladatok száma (max. 50)
        </label>
        <input
          id="task-count"
          type="number"
          value={taskCount}
          onChange={(e) => setTaskCount(Math.max(1, Math.min(50, parseInt(e.target.value, 10) || 1)))}
          min="1"
          max="50"
          className="w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm p-2 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
        />
      </div>
      <button
        onClick={handleStartClick}
        className="w-full px-8 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 dark:focus:ring-offset-slate-800"
      >
        Lecke indítása
      </button>
    </div>
  );
};

export default LessonConfigurator;