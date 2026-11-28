export type LevelId = 'A1' | 'A2' | 'B1';

export type SampleType =
  | 'Alltag'
  | 'Dialog'
  | 'Kontrast'
  | 'Beruf & Studium'
  | 'Reise & Freizeit';

export type ExerciseType =
  | 'mcq'
  | 'fill'
  | 'reorder'
  | 'error_fix'
  | 'transform'
  | 'contrast';

export type Difficulty = 'basis' | 'sicher' | 'profi';

export interface SubtopicMeta {
  id: string;
  title: string;
}

export interface TopicSummary {
  id: string;
  level: LevelId;
  order: number;
  title: string;
  deTitle: string;
  subtitle: string;
  subtopics: SubtopicMeta[];
  exampleCount: number;
  exerciseCount: number;
  sampleCounts: Record<SampleType, number>;
  exerciseCounts: Record<ExerciseType, number>;
}

export interface ChecklistItem {
  id: string;
  level: LevelId;
  title: string;
  topicId: string;
  subtopicFilter?: string;
}

export interface LearningStep {
  step: number;
  title: string;
  summary: string;
  topicIds: string[];
  checklistIds: string[];
}

export interface LearningPhase {
  id: string;
  phaseNumber: number;
  level: LevelId;
  title: string;
  subtitle: string;
  steps: LearningStep[];
}

export interface Manifest {
  generatedAt: string;
  levels: {
    id: LevelId;
    title: string;
    badge: string;
    description: string;
  }[];
  totalExamples: number;
  totalExercises: number;
  topics: TopicSummary[];
  checklist: ChecklistItem[];
  learningPhases: LearningPhase[];
  sampleTypes: SampleType[];
  exerciseTypes: ExerciseType[];
}

export interface GrammarTable {
  id: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ExampleSentence {
  id: string;
  subtopicId: string;
  type: SampleType;
  de: string;
  en: string;
  highlight: string;
  note: string;
  dialogPair?: {
    speakerA: string;
    speakerB: string;
    enA: string;
    enB: string;
  };
  contrastPair?: {
    otherDe: string;
    otherEn: string;
    why: string;
  };
}

interface BaseExercise {
  id: string;
  subtopicId: string;
  type: ExerciseType;
  difficulty: Difficulty;
  prompt: string;
  explanation: string;
}

export interface McqExercise extends BaseExercise {
  type: 'mcq';
  sentence: string;
  options: string[];
  answerIndex: number;
}

export interface FillExercise extends BaseExercise {
  type: 'fill';
  before: string;
  after: string;
  acceptedAnswers: string[];
  hint: string;
}

export interface ReorderExercise extends BaseExercise {
  type: 'reorder';
  en: string;
  tokens: string[];
  correctOrder: string[];
}

export interface ErrorFixExercise extends BaseExercise {
  type: 'error_fix';
  sentenceWithError: string;
  wrongSegment: string;
  options: string[];
  answerIndex: number;
  correctedSentence: string;
}

export interface TransformExercise extends BaseExercise {
  type: 'transform';
  sourceSentence: string;
  instruction: string;
  acceptedAnswers: string[];
  hint: string;
}

export interface ContrastExercise extends BaseExercise {
  type: 'contrast';
  sentence: string;
  pair: [string, string];
  answerIndex: 0 | 1;
}

export type Exercise =
  | McqExercise
  | FillExercise
  | ReorderExercise
  | ErrorFixExercise
  | TransformExercise
  | ContrastExercise;

export interface TopicData extends TopicSummary {
  summary: string;
  keyRules: {
    title: string;
    formula: string;
    explanation: string;
  }[];
  tables: GrammarTable[];
  pitfalls: {
    wrong: string;
    right: string;
    why: string;
  }[];
  subtopicDetails: Record<
    string,
    {
      explanation: string;
      formula: string;
    }
  >;
  examples: ExampleSentence[];
  exercises: Exercise[];
}

export interface ExerciseRecord {
  correct: number;
  wrong: number;
  lastCorrect: boolean;
  topicId: string;
}

export interface UserProgress {
  completedChecklistIds: string[];
  exerciseHistory: Record<string, ExerciseRecord>;
  mistakeQueue: Record<string, string[]>;
  bookmarkedExamples: string[];
  lastVisitedTopicId?: string;
}
