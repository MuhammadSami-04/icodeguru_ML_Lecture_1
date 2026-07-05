export type PageId =
  | 'home'
  | 'intro'
  | 'ai-ml-dl'
  | 'types-ml'
  | 'supervised'
  | 'unsupervised'
  | 'comparison'
  | 'applications'
  | 'quiz'
  | 'summary'
  | 'references';

export interface NavItem {
  id: PageId;
  label: string;
  icon: string; // Lucide icon name
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option (0-3)
  explanation: string;
}

export interface UserProgress {
  completedPages: PageId[];
  quizCompleted: boolean;
  quizScore: number;
  quizAttempts: number;
  certificateEarned: boolean;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ComparisonFeature {
  feature: string;
  ai: string;
  ml: string;
  dl: string;
}

export interface ApplicationCard {
  id: string;
  title: string;
  category: string;
  iconName: string;
  company: string;
  summary: string;
  explanation: string;
  howItWorks: string[];
  realExample: string;
}
