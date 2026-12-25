import React from 'react';
import { DIFFICULTIES, TOPIC_SUGGESTIONS } from '../constants';
import type { Difficulty } from '../types';

interface SettingsSelectorProps {
  difficulty: string;
  setDifficulty: (difficulty: string) => void;
  topic: string;
  setTopic: (topic: string) => void;
  showTopic?: boolean;
}

const SettingsSelector: React.FC<SettingsSelectorProps> = ({ difficulty, setDifficulty, topic, setTopic, showTopic = true }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 mt-4">
      <div className="flex-1">
        <label htmlFor="difficulty" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">Nehézség</label>
        <div className="relative">
            <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full appearance-none bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium"
            >
            {DIFFICULTIES.map((d: Difficulty) => (
                <option key={d.level} value={d.description}>
                {d.level} - {d.name}
                </option>
            ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
        </div>
      </div>

      {showTopic && (
        <div className="flex-1">
          <label htmlFor="topic" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">Téma (Opcionális)</label>
          <input
            id="topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="pl. Utazás, Sport..."
            list="topic-suggestions"
            className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium placeholder-slate-400"
          />
          <datalist id="topic-suggestions">
            {TOPIC_SUGGESTIONS.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </div>
      )}
    </div>
  );
};

export default SettingsSelector;