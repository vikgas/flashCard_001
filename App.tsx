import React, { useState, useEffect, useCallback, useRef } from 'react';
import LanguageSelector from './components/LanguageSelector';
import SettingsSelector from './components/SettingsSelector';
import MultipleChoiceCard from './components/MultipleChoiceCard';
import MatchingCard from './components/MatchingCard';
import LoadingSpinner from './components/LoadingSpinner';
import LessonConfigurator from './components/LessonConfigurator';
import LessonProgress from './components/LessonProgress';
import { generateMultipleChoiceCard, generateMatchingSet, generateLesson } from './services/geminiService';
import type { AppMode, LearningMethod, LessonState, LessonTask, MultipleChoiceCardData, MatchingPair } from './types';
import { DIFFICULTIES } from './constants';

const App: React.FC = () => {
  // Common settings
  const [knownLanguage, setKnownLanguage] = useState<string>('hu');
  const [targetLanguage, setTargetLanguage] = useState<string>('en');
  const [difficulty, setDifficulty] = useState<string>(DIFFICULTIES[1].description);
  const [topic, setTopic] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const isLoadingRef = useRef(false);
  
  // App mode
  const [appMode, setAppMode] = useState<AppMode>('practice');

  // Practice mode state
  const [currentPracticeMethod, setCurrentPracticeMethod] = useState<LearningMethod>('multipleChoice');
  const [multipleChoiceData, setMultipleChoiceData] = useState<MultipleChoiceCardData | null>(null);
  const [matchingData, setMatchingData] = useState<MatchingPair[] | null>(null);

  // Lesson mode state
  const [lessonState, setLessonState] = useState<LessonState>('configuring');
  const [lessonTasks, setLessonTasks] = useState<LessonTask[]>([]);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [reviewIndices, setReviewIndices] = useState<number[]>([]);
  const [currentReviewTaskIndex, setCurrentReviewTaskIndex] = useState(0);
  const [incorrectlyAnsweredIndices, setIncorrectlyAnsweredIndices] = useState<Set<number>>(new Set());

  // --- Practice Mode Logic ---
  const loadMultipleChoice = useCallback(async () => {
    if (isLoadingRef.current) return;
    isLoadingRef.current = true;
    setIsLoading(true);
    setError(null);
    try {
      const data = await generateMultipleChoiceCard(knownLanguage, targetLanguage, difficulty, topic);
      setMultipleChoiceData(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ismeretlen hiba történt.');
      setMultipleChoiceData(null);
    } finally {
      isLoadingRef.current = false;
      setIsLoading(false);
    }
  }, [knownLanguage, targetLanguage, difficulty, topic]);

  const loadMatchingSet = useCallback(async () => {
    if (isLoadingRef.current) return;
    isLoadingRef.current = true;
    setIsLoading(true);
    setError(null);
    try {
      const data = await generateMatchingSet(knownLanguage, targetLanguage, difficulty, topic);
      setMatchingData(data.pairs);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ismeretlen hiba történt.');
      setMatchingData(null);
    } finally {
      isLoadingRef.current = false;
      setIsLoading(false);
    }
  }, [knownLanguage, targetLanguage, difficulty, topic]);

  useEffect(() => {
    if (appMode === 'practice') {
      const debounceTimer = setTimeout(() => {
        if (currentPracticeMethod === 'multipleChoice') {
          loadMultipleChoice();
        } else {
          loadMatchingSet();
        }
      }, 500);
      
      return () => clearTimeout(debounceTimer);
    }
  }, [appMode, currentPracticeMethod, loadMultipleChoice, loadMatchingSet]);


  // --- Lesson Mode Logic ---
  const handleStartLesson = useCallback(async (taskCount: number) => {
    setLessonState('generating');
    setError(null);
    try {
        const tasks = await generateLesson(taskCount, knownLanguage, targetLanguage, difficulty, topic);
        setLessonTasks(tasks);
        setCurrentTaskIndex(0);
        setIncorrectlyAnsweredIndices(new Set());
        setReviewIndices([]);
        setCurrentReviewTaskIndex(0);
        setLessonState('inProgress');
    } catch (e) {
        setError(e instanceof Error ? e.message : 'Ismeretlen hiba történt.');
        setLessonState('configuring');
    }
  }, [knownLanguage, targetLanguage, difficulty, topic]);

  const handleTaskComplete = (isCorrect: boolean) => {
    if (!isCorrect) {
        if (lessonState === 'inProgress') {
            incorrectlyAnsweredIndices.add(currentTaskIndex);
        }
        if (lessonState === 'reviewing') {
            incorrectlyAnsweredIndices.add(reviewIndices[currentReviewTaskIndex]);
        }
        setIncorrectlyAnsweredIndices(new Set(incorrectlyAnsweredIndices));
    }

    if (lessonState === 'inProgress') {
        if (currentTaskIndex < lessonTasks.length - 1) {
            setCurrentTaskIndex(currentTaskIndex + 1);
        } else {
            // End of the main round, check for incorrect answers
            if (incorrectlyAnsweredIndices.size > 0) {
                setReviewIndices(Array.from(incorrectlyAnsweredIndices));
                setIncorrectlyAnsweredIndices(new Set());
                setCurrentReviewTaskIndex(0);
                setLessonState('reviewing');
            } else {
                setLessonState('completed');
            }
        }
    } else if (lessonState === 'reviewing') {
        if (currentReviewTaskIndex < reviewIndices.length - 1) {
            setCurrentReviewTaskIndex(currentReviewTaskIndex + 1);
        } else {
            // End of a review round
             if (incorrectlyAnsweredIndices.size > 0) {
                setReviewIndices(Array.from(incorrectlyAnsweredIndices));
                setIncorrectlyAnsweredIndices(new Set());
                setCurrentReviewTaskIndex(0);
                // Stays in 'reviewing' state
            } else {
                setLessonState('completed');
            }
        }
    }
  };

  const handleResetLesson = () => {
    setLessonState('configuring');
    setLessonTasks([]);
  }

  // --- RENDER LOGIC ---

  const AppModeButton: React.FC<{ mode: AppMode; label: string }> = ({ mode, label }) => (
    <button
      onClick={() => {
          setAppMode(mode);
          setError(null);
      }}
      className={`w-full py-3 px-4 text-center font-semibold rounded-lg transition-colors duration-200 ${
        appMode === mode
          ? 'bg-sky-600 text-white shadow-md'
          : 'bg-white dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
      }`}
    >
      {label}
    </button>
  );

  const renderPracticeContent = () => {
    if (isLoading) return <LoadingSpinner />;
    if (error) return <div className="text-center p-8 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg">{error}</div>;

    const PracticeMethodButton: React.FC<{ method: LearningMethod; label: string }> = ({ method, label }) => (
      <button
        onClick={() => setCurrentPracticeMethod(method)}
        className={`w-full py-3 px-4 text-center font-semibold rounded-lg transition-colors duration-200 ${
          currentPracticeMethod === method
            ? 'bg-sky-600 text-white shadow-md'
            : 'bg-white dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
        }`}
      >
        {label}
      </button>
    );

    return <>
        <div className="grid grid-cols-2 gap-4">
          <PracticeMethodButton method="multipleChoice" label="Feleletválasztós" />
          <PracticeMethodButton method="matching" label="Párosítós" />
        </div>
        <main className="min-h-[300px] flex items-center justify-center">
            {currentPracticeMethod === 'multipleChoice' && multipleChoiceData && 
                <MultipleChoiceCard cardData={multipleChoiceData} onComplete={loadMultipleChoice} />}
            {currentPracticeMethod === 'matching' && matchingData && 
                <MatchingCard setData={matchingData} onComplete={loadMatchingSet} />}
        </main>
    </>;
  };
  
  const renderLessonContent = () => {
      switch(lessonState) {
          case 'configuring':
            return <LessonConfigurator onStart={handleStartLesson} />;
          case 'generating':
            return <div className="text-center p-8 space-y-4">
                <LoadingSpinner />
                <p>Kis türelmet, a személyre szabott lecke összeállítása folyamatban van...</p>
            </div>;
          case 'inProgress':
          case 'reviewing':
            const isReview = lessonState === 'reviewing';
            const taskIdx = isReview ? reviewIndices[currentReviewTaskIndex] : currentTaskIndex;
            const currentTask = lessonTasks[taskIdx];
            const progressCurrent = isReview ? currentReviewTaskIndex + 1 : currentTaskIndex + 1;
            const progressTotal = isReview ? reviewIndices.length : lessonTasks.length;

            return <>
                <LessonProgress current={progressCurrent} total={progressTotal} mode={lessonState} />
                <div className="min-h-[300px] flex items-center justify-center">
                {currentTask.type === 'multipleChoice' && 
                    <MultipleChoiceCard cardData={currentTask.data} onComplete={handleTaskComplete} />}
                {currentTask.type === 'matching' && 
                    <MatchingCard setData={currentTask.data.pairs} onComplete={handleTaskComplete} />}
                </div>
            </>;
          case 'completed':
              return <div className="text-center p-8 space-y-4 bg-green-50 dark:bg-green-900/50 rounded-lg">
                  <h2 className="text-2xl font-bold text-green-700 dark:text-green-300">Gratulálok!</h2>
                  <p>Sikeresen teljesítetted a leckét. Minden kérdésre helyesen válaszoltál.</p>
                  <button 
                    onClick={handleResetLesson}
                    className="px-6 py-2 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-colors shadow-md"
                  >
                    Új lecke indítása
                  </button>
              </div>;
      }
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl mx-auto space-y-6">
        <header className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-sky-700 dark:text-sky-400">Nyelvi Villámkártyák</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Gyakorolj a Gemini AI segítségével!</p>
        </header>
        
        <div className="grid grid-cols-2 gap-4">
            <AppModeButton mode="practice" label="Gyakorlás" />
            <AppModeButton mode="lesson" label="Lecke" />
        </div>
        
        {appMode === 'practice' && (
            <>
                <LanguageSelector 
                    knownLanguage={knownLanguage} setKnownLanguage={setKnownLanguage}
                    targetLanguage={targetLanguage} setTargetLanguage={setTargetLanguage}
                />
                <SettingsSelector 
                    difficulty={difficulty} setDifficulty={setDifficulty}
                    topic={topic} setTopic={setTopic}
                />
            </>
        )}
        
        {appMode === 'lesson' && lessonState === 'configuring' && (
             <>
                <LanguageSelector 
                    knownLanguage={knownLanguage} setKnownLanguage={setKnownLanguage}
                    targetLanguage={targetLanguage} setTargetLanguage={setTargetLanguage}
                />
                <SettingsSelector 
                    difficulty={difficulty} setDifficulty={setDifficulty}
                    topic={topic} setTopic={setTopic}
                />
            </>
        )}
        
        {error && appMode === 'lesson' && lessonState === 'configuring' && (
            <div className="text-center p-4 my-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg">{error}</div>
        )}

        {appMode === 'practice' ? renderPracticeContent() : renderLessonContent()}

        <footer className="text-center text-xs text-slate-400 dark:text-slate-500 pt-4">
            Viktor Sz. kérésére készítve
        </footer>
      </div>
    </div>
  );
};

export default App;