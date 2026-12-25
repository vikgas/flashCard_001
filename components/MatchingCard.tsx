import React, { useState, useEffect, useMemo } from 'react';
import type { MatchingPair } from '../types';

interface MatchingCardProps {
  setData: MatchingPair[];
  onComplete: (isCorrect: boolean) => void;
}

const MatchingCard: React.FC<MatchingCardProps> = ({ setData, onComplete }) => {
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matches, setMatches] = useState<Map<number, number>>(new Map());
  const [wrongAttempts, setWrongAttempts] = useState<Set<number>>(new Set());
  const [completed, setCompleted] = useState(false);
  const [checking, setChecking] = useState(false);

  // Fisher-Yates shuffle a jobb oldali elemekhez
  const rightSideItems = useMemo(() => {
    const items = [...setData].map((item, index) => ({ ...item, originalIndex: index }));
    for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }, [setData]);

  useEffect(() => {
    setMatches(new Map());
    setSelectedLeft(null);
    setCompleted(false);
    setChecking(false);
    setWrongAttempts(new Set());
  }, [setData]);

  const handleLeftClick = (index: number) => {
    if (completed || matches.has(index)) return;
    setSelectedLeft(index);
  };

  const handleRightClick = (rightIndex: number) => {
    if (completed || selectedLeft === null) return;
    
    // Check if this right item is already matched
    const isAlreadyMatched = Array.from(matches.values()).includes(rightIndex);
    if(isAlreadyMatched) return;

    setMatches(prev => {
        const newMap = new Map(prev);
        newMap.set(selectedLeft, rightIndex);
        return newMap;
    });
    setSelectedLeft(null);
  };

  const undoMatch = (leftIndex: number) => {
      if(completed) return;
      setMatches(prev => {
          const newMap = new Map(prev);
          newMap.delete(leftIndex);
          return newMap;
      });
  }

  const handleCheck = () => {
    setChecking(true);
    let allCorrect = true;
    const wrongs = new Set<number>();
    
    matches.forEach((rightIndex, leftIndex) => {
        const leftItem = setData[leftIndex];
        const rightItem = rightSideItems[rightIndex];
        
        if (leftItem.target !== rightItem.target) {
            allCorrect = false;
            wrongs.add(leftIndex);
        }
    });

    setWrongAttempts(wrongs);
    
    if (allCorrect && matches.size === setData.length) {
        setCompleted(true);
    } else {
        // Allow retry after short delay visually or just show errors
        setTimeout(() => {
            setChecking(false);
        }, 1500); 
    }
  };

  const getLeftStyle = (index: number) => {
    const isMatched = matches.has(index);
    const isSelected = selectedLeft === index;
    const isWrong = checking && wrongAttempts.has(index);
    const isCorrect = checking && isMatched && !wrongAttempts.has(index);

    let style = "p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 font-medium ";
    
    if (isCorrect) return style + "bg-emerald-100 border-emerald-500 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-600";
    if (isWrong) return style + "bg-rose-100 border-rose-500 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-600";
    if (isSelected) return style + "bg-indigo-100 border-indigo-500 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200 shadow-md transform scale-105";
    if (isMatched) return style + "bg-slate-100 border-indigo-200 text-slate-600 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-400";
    
    return style + "bg-white border-slate-200 hover:border-indigo-400 hover:shadow-md dark:bg-slate-800 dark:border-slate-600 dark:text-slate-200";
  };

  const getRightStyle = (index: number) => {
    // Find which left index points to this right index
    let leftIndex = -1;
    matches.forEach((v, k) => { if(v === index) leftIndex = k; });
    const isMatched = leftIndex !== -1;
    const isWrong = checking && isMatched && wrongAttempts.has(leftIndex);
    const isCorrect = checking && isMatched && !wrongAttempts.has(leftIndex);

    let style = "p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 font-medium ";

    if (isCorrect) return style + "bg-emerald-100 border-emerald-500 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-600";
    if (isWrong) return style + "bg-rose-100 border-rose-500 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-600";
    if (isMatched) return style + "bg-indigo-50 border-indigo-300 text-indigo-900 dark:bg-indigo-900/20 dark:border-indigo-500 dark:text-indigo-200";
    
    if (selectedLeft !== null) return style + "bg-white border-slate-200 border-dashed hover:border-indigo-400 hover:bg-indigo-50 dark:bg-slate-800 dark:border-slate-600 dark:hover:bg-slate-700 animate-pulse";
    
    return style + "bg-white border-slate-200 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-200 opacity-80";
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
       <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 text-center">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Párosítsd a kifejezéseket!</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Válassz egyet balról, majd a párját jobbról.</p>
       </div>

      <div className="grid grid-cols-2 gap-4 md:gap-8">
        <div className="space-y-3">
          {setData.map((pair, index) => (
            <div key={index} onClick={() => matches.has(index) ? undoMatch(index) : handleLeftClick(index)} className={getLeftStyle(index)}>
              {pair.known}
            </div>
          ))}
        </div>
        <div className="space-y-3">
          {rightSideItems.map((item, index) => (
            <div key={index} onClick={() => handleRightClick(index)} className={getRightStyle(index)}>
              {item.target}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center pt-4">
          {!completed ? (
              <button 
                onClick={handleCheck}
                disabled={matches.size !== setData.length || checking}
                className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                  {checking ? 'Ellenőrzés...' : 'Válaszok ellenőrzése'}
              </button>
          ) : (
             <button 
                onClick={() => onComplete(true)}
                className="px-8 py-3 bg-emerald-500 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-600 active:scale-95 transition-all flex items-center gap-2"
              >
                  <span>Tovább</span>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
          )}
      </div>
    </div>
  );
};

export default MatchingCard;