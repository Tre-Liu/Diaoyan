export interface Program {
  id: string;
  title: string;
  school: string;
  affiliatedSchool?: string;
  year: string;
  major: string;
  tags: string[];
  description?: string;
  objectives?: string;
  coreCourses?: string[];
  practicalLinks?: string;
  pdfUrl?: string;
}

export interface ComparisonField {
  label: string;
  ourValue: string;
  targetValue: string;
}

export interface ComparisonSection {
  title: string;
  fields: ComparisonField[];
}

export interface ResearchAnalysis {
  summary: string;
  structuredComparison: ComparisonSection[];
  expertInsights: {
    point: string;
    analysis: string;
  }[];
}
