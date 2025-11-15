import React, { useState, useEffect } from 'react';
import type { MultipleChoiceCardData } from '../types';

interface MultipleChoiceCardProps {
  cardData: MultipleChoiceCardData;
  onComplete: (isCorrect: boolean) => void;
}

const MultipleChoiceCard: React.FC<MultipleChoiceCardProps> = ({ cardData, onComplete }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [cardData]);

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);
  };
  
  const handleNextClick = () => {
      onComplete(selectedAnswer === cardData.correctAnswer);
  }

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-white dark:bg-slate-700 hover:bg-sky-100 dark:hover:bg-sky-900 border-slate-300 dark:border-slate-600';
    }
    if (option === cardData.correctAnswer) {
      return 'bg-green-200 dark:bg-green-800/50 border-green-400 dark:border-green-600 ring-2 ring-green-500';
    }
    if (option === selectedAnswer) {
      return 'bg-red-200 dark:bg-red-800/50 border-red-400 dark:border-red-600';
    }
    return 'bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 opacity-60';
  };

  return (
    <div className="w-full p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg transition-all duration-300">
      <div className="mb-6 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Fordítsd le a mondatot:</p>
        <p className="text-xl md:text-2xl font-semibold text-slate-800 dark:text-slate-100">{cardData.question}</p>
      </div>
      <div className="space-y-3">
        {cardData.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerClick(option)}
            disabled={isAnswered}
            className={`w-full text-left p-4 rounded-lg border transition-all duration-200 text-lg ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
      {isAnswered && (
        <div className="mt-6 text-center">
          <button
            onClick={handleNextClick}
            className="px-8 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 dark:focus:ring-offset-slate-900"
          >
            Tovább
          </button>
        </div>
      )}
    </div>
  );
};

export default MultipleChoiceCard;