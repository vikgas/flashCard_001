import React, { useState, useEffect, useMemo } from 'react';
import type { MatchingPair } from '../types';

interface MatchingCardProps {
  setData: MatchingPair[];
  onComplete: (isCorrect: boolean) => void;
}

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const MatchingCard: React.FC<MatchingCardProps> = ({ setData, onComplete }) => {
  const [selectedKnownIndex, setSelectedKnownIndex] = useState<number | null>(null);
  const [matches, setMatches] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [isChecked, setIsChecked] = useState(false);

  const shuffledTargets = useMemo(() => {
    return shuffleArray(setData.map(p => p.target));
  }, [setData]);

  useEffect(() => {
    setSelectedKnownIndex(null);
    setMatches({});
    setResults({});
    setIsChecked(false);
    setIsCorrect(false);
  }, [setData]);

  const handleKnownClick = (index: number) => {
    if(isChecked) return;
    if (Object.keys(matches).map(Number).includes(index)) return;
    setSelectedKnownIndex(index);
  };

  const handleTargetClick = (index: number) => {
    if(isChecked) return;
    if (selectedKnownIndex === null || Object.values(matches).includes(index)) return;
    setMatches(prev => ({ ...prev, [selectedKnownIndex]: index }));
    setSelectedKnownIndex(null);
  };

  const checkAnswers = () => {
    const newResults: Record<number, boolean> = {};
    let allCorrect = true;
    for (const knownIdxStr in matches) {
      const knownIdx = parseInt(knownIdxStr, 10);
      const targetIdx = matches[knownIdx];
      const correct = setData[knownIdx].target === shuffledTargets[targetIdx];
      newResults[knownIdx] = correct;
      if (!correct) allCorrect = false;
    }
    setResults(newResults);
    setIsCorrect(allCorrect);
    setIsChecked(true);
  };
  
  const getSentenceClass = (type: 'known' | 'target', index: number) => {
    let baseClass = 'p-3 border rounded-lg cursor-pointer transition-all duration-200';
    if(isChecked){
      baseClass += ' cursor-default';
      if(type === 'known'){
        const isCorrect = results[index];
        if(isCorrect === true) return `${baseClass} bg-green-100 dark:bg-green-900/50 border-green-400 dark:border-green-600`;
        if(isCorrect === false) return `${baseClass} bg-red-100 dark:bg-red-900/50 border-red-400 dark:border-red-600`;
      } else {
         const isMatched = Object.values(matches).includes(index);
         if(isMatched) return `${baseClass} bg-slate-200 dark:bg-slate-700 border-slate-400 dark:border-slate-500`;
         return `${baseClass} bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 opacity-60`;
      }
    }

    if (type === 'known') {
      if(Object.keys(matches).map(Number).includes(index)) return `${baseClass} bg-sky-200 dark:bg-sky-800/50 border-sky-400 dark:border-sky-500 cursor-default`;
      if(selectedKnownIndex === index) return `${baseClass} ring-2 ring-sky-500 bg-white dark:bg-slate-700`;
    }
    
    if (type === 'target') {
      if(Object.values(matches).includes(index)) return `${baseClass} bg-slate-300 dark:bg-slate-600 border-slate-400 dark:border-slate-500 cursor-default opacity-50`;
      if(selectedKnownIndex !== null) return `${baseClass} hover:bg-sky-100 dark:hover:bg-sky-900`;
    }
    
    return `${baseClass} bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600/50`;
  };

  const allMatched = Object.keys(matches).length === setData.length;

  return (
    <div className="w-full p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
       <p className="text-center text-slate-600 dark:text-slate-400 mb-4">Párosítsd a mondatokat a helyes fordításukkal!</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        <div className="space-y-3">
          {setData.map((pair, index) => (
            <div key={index} onClick={() => handleKnownClick(index)} className={getSentenceClass('known', index)}>
              {pair.known}
            </div>
          ))}
        </div>
        <div className="space-y-3">
          {shuffledTargets.map((target, index) => (
            <div key={index} onClick={() => handleTargetClick(index)} className={getSentenceClass('target', index)}>
              {target}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 text-center">
        {isChecked ? (
          <button
            onClick={() => onComplete(isCorrect)}
            className="px-8 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-colors shadow-md"
          >
            Tovább
          </button>
        ) : (
          <button
            onClick={checkAnswers}
            disabled={!allMatched}
            className="px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors shadow-md disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed"
          >
            Válaszok ellenőrzése
          </button>
        )}
      </div>
    </div>
  );
};

export default MatchingCard;