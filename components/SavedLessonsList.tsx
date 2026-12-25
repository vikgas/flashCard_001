import React, { useState, useEffect, useRef } from 'react';
import type { SavedLessonMeta } from '../types';
import { getSavedLessons, deleteLesson, getLanguageNameByCode, getDifficultyNameByDescription, downloadLesson, importLesson } from '../services/lessonManager';

interface SavedLessonsListProps {
  onLoad: (filename: string) => void;
  onDelete: (filename: string) => void;
  onBack: () => void;
}

const SavedLessonsList: React.FC<SavedLessonsListProps> = ({ onLoad, onDelete, onBack }) => {
  const [lessons, setLessons] = useState<SavedLessonMeta[]>([]);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLessons(getSavedLessons());
  }, []);

  const handleDelete = (e: React.MouseEvent, filename: string) => {
      e.stopPropagation();
      if(window.confirm("Biztosan törlöd?")){
          deleteLesson(filename);
          setLessons(prev => prev.filter(l => l.filename !== filename));
          onDelete(filename);
      }
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if(!file) return;
      try {
          await importLesson(file);
          setLessons(getSavedLessons());
          setError(null);
      } catch(err) {
          setError("Hiba az importálás során.");
      }
  }

  return (
    <div className="w-full max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700">
      <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50 dark:bg-slate-900/50">
        <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Leckekönyvtár</h2>
            <p className="text-sm text-slate-500">Mentett és importált feladatok</p>
        </div>
        <div className="flex gap-2">
            <button onClick={() => fileRef.current?.click()} className="px-4 py-2 bg-emerald-600 text-white text-sm font-bold rounded-lg hover:bg-emerald-700 transition">Importálás</button>
            <input type="file" hidden ref={fileRef} onChange={handleImport} accept=".json" />
            <button onClick={onBack} className="px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-sm font-bold rounded-lg hover:bg-slate-50 transition">Vissza</button>
        </div>
      </div>

      {error && <div className="p-4 bg-red-100 text-red-700 text-sm text-center">{error}</div>}

      <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
        {lessons.length === 0 ? (
            <div className="p-12 text-center text-slate-400">Nincs mentett lecke.</div>
        ) : (
            lessons.map(lesson => (
                <div key={lesson.filename} onClick={() => onLoad(lesson.filename)} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer transition-colors group flex justify-between items-center">
                    <div>
                        <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">{lesson.topic}</div>
                        <div className="text-xs text-slate-500 flex gap-2">
                            <span className="bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded">{getLanguageNameByCode(lesson.knownLanguage)} → {getLanguageNameByCode(lesson.targetLanguage)}</span>
                            <span className="bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded">{lesson.taskCount} kártya</span>
                            <span>{new Date(lesson.date).toLocaleDateString()}</span>
                        </div>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={(e) => { e.stopPropagation(); downloadLesson(lesson.filename); }} className="p-2 text-slate-400 hover:text-indigo-500" title="Letöltés">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                         </button>
                         <button onClick={(e) => handleDelete(e, lesson.filename)} className="p-2 text-slate-400 hover:text-red-500" title="Törlés">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                         </button>
                    </div>
                </div>
            ))
        )}
      </div>
    </div>
  );
};

export default SavedLessonsList;