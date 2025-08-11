export interface Language {
  id: string;
  name: string;
}

export interface RefactorResult {
  refactored_code: string;
  explanation: string;
  improvements: string[];
  language: string;
}

export interface RefactorRequest {
  code: string;
  language: string;
  refactoring_type?: string;
  additional_context?: string;
}
