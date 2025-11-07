export type View = 'tutor' | 'papers' | 'textbooks' | 'tools';

export enum Subject {
  Mathematics = 'Mathematics',
  Physics = 'Physical Sciences',
  LifeSciences = 'Life Sciences',
  History = 'History',
  Geography = 'Geography',
  English = 'English HL',
  Accounting = 'Accounting',
  BusinessStudies = 'Business Studies',
}

export interface ResourceItem {
  id: string;
  title: string;
  subject: Subject;
  year?: number;
  url: string;
  description?: string;
}

export interface ChatMessage {
  id: string;

  role: 'user' | 'model' | 'system';
  text: string;
}
