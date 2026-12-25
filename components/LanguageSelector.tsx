import React from 'react';
import type { Language } from '../types';
import { LANGUAGES } from '../constants';

interface LanguageSelectorProps {
  knownLanguage: string;
  setKnownLanguage: (lang: string) => void;
  targetLanguage: string;
  setTargetLanguage: (lang: string) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ knownLanguage, setKnownLanguage, targetLanguage, setTargetLanguage }) => {
  const handleSwap = () => {
    const temp = knownLanguage;
    setKnownLanguage(targetLanguage);
    setTargetLanguage(temp);
  };

  const SelectBox = ({ label, value, onChange }: { label: string, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) => (
    <div className="flex-1 min-w-[140px]">
      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          className="w-full appearance-none bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-sm font-medium"
        >
          {LANGUAGES.map((lang: Language) => (
            <option key={lang.code} value={lang.code}>{lang.name}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
      <SelectBox label="Ismert nyelv" value={knownLanguage} onChange={(e) => setKnownLanguage(e.target.value)} />
      
      <button 
        onClick={handleSwap}
        className="mt-6 sm:mt-0 p-3 rounded-full bg-slate-50 dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:scale-110 transition-all duration-200 shadow-sm border border-slate-200 dark:border-slate-600"
        aria-label="Csere"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      </button>

      <SelectBox label="Célnyelv" value={targetLanguage} onChange={(e) => setTargetLanguage(e.target.value)} />
    </div>
  );
};

export default LanguageSelector;