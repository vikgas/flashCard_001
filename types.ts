export interface MultipleChoiceCardData {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface MatchingPair {
  known: string;
  target: string;
}

export interface MatchingSetData {
  pairs: MatchingPair[];
}

export type LearningMethod = 'multipleChoice' | 'matching' | 'mixed';

export interface Language {
  code: string;
  name: string;
}

export interface Difficulty {
  level: string;
  name: string;
  description: string;
}

export type AppMode = 'practice' | 'lesson' | 'review';

export type LessonState = 'choosing' | 'configuring' | 'loadingSaved' | 'generating' | 'inProgress' | 'reviewing' | 'completed';

export type LessonTask = {
  type: 'multipleChoice';
  data: MultipleChoiceCardData;
} | {
  type: 'matching';
  data: MatchingSetData;
};

export interface SavedLessonMeta {
  filename: string;
  date: string;
  topic: string;
  knownLanguage: string;
  targetLanguage: string;
  difficulty: string;
  taskCount: number;
}