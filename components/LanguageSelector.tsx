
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
  const handleSwapLanguages = () => {
    const temp = knownLanguage;
    setKnownLanguage(targetLanguage);
    setTargetLanguage(temp);
  };

  const renderSelect = (id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void) => (
    <div className="flex-1">
      <label htmlFor={id} className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{label}</label>
      <select
        id={id}
        value={value}
        onChange={onChange}
        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm p-2 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
      >
        {LANGUAGES.map((lang: Language) => (
          <option key={lang.code} value={lang.code}>{lang.name}</option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="flex items-end space-x-2 md:space-x-4 p-4 bg-slate-200 dark:bg-slate-800/50 rounded-xl shadow-inner">
      {renderSelect('known-lang', 'Ismert nyelv', knownLanguage, e => setKnownLanguage(e.target.value))}
      
      <button 
        onClick={handleSwapLanguages}
        className="p-2 h-10 w-10 flex-shrink-0 bg-slate-300 hover:bg-sky-500 dark:bg-slate-700 dark:hover:bg-sky-600 text-slate-600 hover:text-white dark:text-slate-300 rounded-full transition-colors duration-200"
        aria-label="Nyelvek cseréje"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      </button>

      {renderSelect('target-lang', 'Célnyelv', targetLanguage, e => setTargetLanguage(e.target.value))}
    </div>
  );
};

export default LanguageSelector;
