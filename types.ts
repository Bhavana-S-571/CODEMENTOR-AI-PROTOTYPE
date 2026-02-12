
export type Language = 'java' | 'python';
export type Task = 'explain' | 'debug' | 'optimize' | 'convert';

export interface AnalysisParams {
  code: string;
  language: Language;
  task: Task;
  targetLanguage?: Language;
}
