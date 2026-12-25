
import React, { useState, useEffect } from 'react';
import MultipleChoiceCard from './components/MultipleChoiceCard';
import MatchingCard from './components/MatchingCard';
import LessonProgress from './components/LessonProgress';
import { PRESET_LESSONS, PresetLesson } from './data/presetLessons';
import { DIFFICULTIES } from './constants';
import type { LessonTask, MatchingPair } from './types';

const App: React.FC = () => {
  const [activeLesson, setActiveLesson] = useState<PresetLesson | null>(null);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  
  // Menü állapotok
  const [difficulty, setDifficulty] = useState(DIFFICULTIES[0].description);
  const [taskCount, setTaskCount] = useState(10);
  const [isInverted, setIsInverted] = useState(false);

  // Állapot a kijelölt leckékhez
  const [checkedLessons, setCheckedLessons] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('linguaflash-checked-lessons');
    return saved ? new Set(JSON.parse(saved)) : new Set<string>();
  });

  // Mentés a helyi tárolóba
  useEffect(() => {
    localStorage.setItem('linguaflash-checked-lessons', JSON.stringify(Array.from(checkedLessons)));
  }, [checkedLessons]);

  const toggleLessonCheck = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const newChecked = new Set(checkedLessons);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedLessons(newChecked);
  };

  // KIJELÖLÉS MEGFORDÍTÁSA FUNKCIÓ
  const invertSelection = () => {
    const allIds = PRESET_LESSONS.map(l => l.id);
    const newChecked = new Set<string>();
    allIds.forEach(id => {
      if (!checkedLessons.has(id)) {
        newChecked.add(id);
      }
    });
    setCheckedLessons(newChecked);
  };

  const startLesson = (lesson: PresetLesson) => {
    setActiveLesson(lesson);
    setCurrentTaskIndex(0);
    setCompleted(false);
  };

  // KEVERT LECKE INDÍTÁSA
  const startMixedLesson = () => {
    const selectedIds = Array.from(checkedLessons);
    if (selectedIds.length === 0) {
      alert("Szia Viktor! Kérlek, előbb jelölj ki legalább egy témakört a csempéken!");
      return;
    }

    const allAvailableTasks: LessonTask[] = PRESET_LESSONS
      .filter(lesson => checkedLessons.has(lesson.id))
      .flatMap(lesson => lesson.tasks);

    if (allAvailableTasks.length === 0) {
      alert("Sajnos a kijelölt leckék nem tartalmaznak feladatokat.");
      return;
    }

    const shuffled = [...allAvailableTasks].sort(() => Math.random() - 0.5);
    const finalTasks = shuffled.slice(0, taskCount);

    const mixedLesson: PresetLesson = {
      id: 'mixed-' + Date.now(),
      title: 'Kevert Lecke',
      topic: 'Válogatott feladatok',
      level: DIFFICULTIES.find(d => d.description === difficulty)?.level || 'Mixed',
      tasks: finalTasks
    };

    setActiveLesson(mixedLesson);
    setCurrentTaskIndex(0);
    setCompleted(false);
  };

  // FELADAT INVERTÁLÁSI LOGIKA
  const getInvertedTask = (task: LessonTask): LessonTask => {
    if (!isInverted) return task;

    if (task.type === 'matching') {
      return {
        ...task,
        data: {
          pairs: task.data.pairs.map(pair => ({
            known: pair.target,
            target: pair.known
          }))
        }
      };
    } else if (task.type === 'multipleChoice') {
      return {
        ...task,
        data: {
          ...task.data,
          question: task.data.correctAnswer,
          correctAnswer: task.data.question,
          options: [task.data.question, "Helytelen válasz A", "Helytelen válasz B"]
        }
      };
    }
    return task;
  };

  const handleTaskComplete = (isCorrect: boolean) => {
    if (!activeLesson) return;
    if (currentTaskIndex < activeLesson.tasks.length - 1) {
      setCurrentTaskIndex(prev => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const quitLesson = () => {
    setActiveLesson(null);
    setCurrentTaskIndex(0);
    setCompleted(false);
  };

  // --- RENDER: LESSON RUNNER ---
  if (activeLesson) {
    const rawTask = activeLesson.tasks[currentTaskIndex];
    const currentTask = getInvertedTask(rawTask);
    
    if (completed) {
      return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-2xl text-center max-w-lg w-full border border-slate-200 dark:border-slate-700">
             <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
             </div>
             <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">Szép volt, Viktor!</h2>
             <p className="text-slate-500 dark:text-slate-400 mb-8">Sikeresen teljesítetted a leckét.</p>
             <button 
               onClick={quitLesson}
               className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
             >
               Vissza a főmenübe
             </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col p-4">
        <header className="max-w-3xl mx-auto w-full py-6 flex items-center justify-between">
            <button onClick={quitLesson} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-sm flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                Kilépés
            </button>
            <div className="flex flex-col items-center">
                <h1 className="text-lg font-bold text-slate-700 dark:text-slate-200 truncate max-w-[200px]">{activeLesson.title}</h1>
                {isInverted && <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Inverz Mód Aktív</span>}
            </div>
            <div className="w-16"></div>
        </header>

        <main className="flex-1 w-full max-w-3xl mx-auto flex flex-col justify-center">
            <LessonProgress current={currentTaskIndex + 1} total={activeLesson.tasks.length} mode="inProgress" />
            
            <div className="mt-8">
                {currentTask.type === 'multipleChoice' ? (
                    <MultipleChoiceCard 
                        key={currentTaskIndex + (isInverted ? '-inv' : '')}
                        cardData={currentTask.data} 
                        onComplete={handleTaskComplete} 
                    />
                ) : (
                    <MatchingCard 
                        key={currentTaskIndex + (isInverted ? '-inv' : '')}
                        setData={currentTask.data.pairs} 
                        onComplete={handleTaskComplete} 
                    />
                )}
            </div>
        </main>
      </div>
    );
  }

  // --- RENDER: LESSON LIST ---
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans">
      
      {/* FELSŐ MENÜSOR */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-4 md:gap-6 flex-1">
            {/* 1. Nehézségi szint */}
            <div className="hidden sm:flex items-center gap-2">
              <label className="hidden md:block text-[10px] font-black text-slate-400 uppercase tracking-widest">Szint</label>
              <div className="relative">
                <select 
                  className="appearance-none bg-slate-100 dark:bg-slate-700 border-none rounded-xl py-2 pl-4 pr-10 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  {DIFFICULTIES.map(d => (
                    <option key={d.level} value={d.description}>{d.level}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 2. Feladatok száma */}
            <div className="flex items-center gap-2">
              <label className="hidden md:block text-[10px] font-black text-slate-400 uppercase tracking-widest">Db</label>
              <select 
                className="appearance-none bg-slate-100 dark:bg-slate-700 border-none rounded-xl py-2 px-4 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                value={taskCount}
                onChange={(e) => setTaskCount(parseInt(e.target.value))}
              >
                {[5, 10, 20, 50, 100].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            {/* 3. TANULÁSI IRÁNY VÁLTÁSA */}
            <button 
              onClick={() => setIsInverted(!isInverted)}
              className={`p-2.5 rounded-xl transition-all flex items-center gap-2 font-bold text-xs uppercase tracking-widest border-2 ${
                isInverted 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                  : 'bg-white dark:bg-slate-700 border-slate-100 dark:border-slate-600 text-slate-500 dark:text-slate-300 hover:border-indigo-300'
              }`}
              title="Irány váltása"
            >
              <svg className={`w-5 h-5 ${isInverted ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>
          </div>

          <div className="flex-shrink-0 flex items-center gap-3">
            {/* 4. KIJELÖLÉS MEGFORDÍTÁSA GOMB */}
            <button 
              onClick={invertSelection}
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 font-bold text-xs uppercase tracking-widest hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
              title="Kijelölések megfordítása"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span>Kijelölés inverz</span>
            </button>

            <button 
              onClick={startMixedLesson}
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white px-5 md:px-8 py-2.5 rounded-xl font-black text-xs md:text-sm transition-all shadow-lg shadow-indigo-200 dark:shadow-none active:scale-95 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              <span className="hidden xs:inline">Indítás</span>
            </button>
          </div>
          
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-6 md:p-12">
        <header className="text-center mb-16 pt-8">
            <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 mb-6 tracking-tighter">
                LinguaFlash
            </h1>
            <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">
              Szia Viktor! {isInverted ? 'Most fordított irányban gyakorolhatsz!' : 'Válaszd ki a témaköröket!'}
            </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRESET_LESSONS.map((lesson) => {
                const isChecked = checkedLessons.has(lesson.id);
                return (
                    <div
                        key={lesson.id}
                        onClick={() => startLesson(lesson)}
                        className={`group cursor-pointer bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl border-2 transition-all duration-500 text-left relative overflow-hidden ${
                          isChecked 
                            ? 'border-emerald-400 bg-emerald-50/10' 
                            : 'border-slate-100 dark:border-slate-700 hover:border-indigo-400'
                        }`}
                    >
                        {/* Checkbox UI */}
                        <button 
                          onClick={(e) => toggleLessonCheck(e, lesson.id)}
                          className={`absolute top-6 right-6 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-20 ${
                            isChecked 
                              ? 'bg-emerald-500 border-emerald-500 text-white scale-110' 
                              : 'bg-white/90 dark:bg-slate-700 border-slate-200 dark:border-slate-500 group-hover:border-indigo-400'
                          }`}
                        >
                          {isChecked && (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </button>
                        
                        <div className="relative z-10">
                            <span className={`inline-block px-4 py-1.5 text-[10px] font-black rounded-full mb-6 uppercase tracking-[0.2em] transition-colors ${
                              isChecked 
                                ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400' 
                                : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300'
                            }`}>
                                {lesson.level}
                            </span>
                            <h3 className={`text-2xl font-black mb-2 transition-colors ${
                              isChecked 
                                ? 'text-emerald-700 dark:text-emerald-300' 
                                : 'text-slate-800 dark:text-white group-hover:text-indigo-600'
                            }`}>
                                {lesson.title}
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">
                                {lesson.topic} • {lesson.tasks.length} feladat
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
      </div>
    </div>
  );
};

export default App;
