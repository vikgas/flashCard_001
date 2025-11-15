import React from 'react';
import { DIFFICULTIES, TOPIC_SUGGESTIONS } from '../constants';
import type { Difficulty } from '../types';

interface SettingsSelectorProps {
  difficulty: string;
  setDifficulty: (difficulty: string) => void;
  topic: string;
  setTopic: (topic: string) => void;
}

const SettingsSelector: React.FC<SettingsSelectorProps> = ({ difficulty, setDifficulty, topic, setTopic }) => {
  return (
    <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 p-4 bg-slate-200 dark:bg-slate-800/50 rounded-xl shadow-inner">
      <div className="w-full md:w-1/2">
        <label htmlFor="difficulty-select" className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
          Nehézségi szint
        </label>
        <select
          id="difficulty-select"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm p-2 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
        >
          {DIFFICULTIES.map((d: Difficulty) => (
            <option key={d.level} value={d.description}>
              {d.name}
            </option>
          ))}
        </select>
      </div>
      <div className="w-full md:w-1/2">
        <label htmlFor="topic-input" className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
          Téma (opcionális)
        </label>
        <input
          id="topic-input"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="pl. Utazás, étterem..."
          list="topic-suggestions"
          className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm p-2 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
        />
        <datalist id="topic-suggestions">
            {TOPIC_SUGGESTIONS.map((suggestion) => (
                <option key={suggestion} value={suggestion} />
            ))}
        </datalist>
      </div>
    </div>
  );
};

export default SettingsSelector;
