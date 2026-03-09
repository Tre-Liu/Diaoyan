export interface Program {
  id: string;
  title: string;
  school: string;
  affiliatedSchool?: string;
  year: string;
  major: string;
  majorCode?: string;
  tags: string[];
  duration?: {
    standard: number;
    min: number;
    max: number;
  };
  enrollment?: string;
  description?: string;
  objectives?: {
    knowledge: string[];
    ability: string[];
    quality: string[];
  };
  careerOrientation?: {
    jobGroup: string[];
    typicalTasks: {
      task: string;
      ability: string;
      course: string;
    }[];
    certificates: {
      name: string;
      type: string;
      level: string;
      issuer: string;
    }[];
  };
  curriculum?: {
    generalCourses: string[];
    coreCourses: string[];
    electiveCourses: string[];
  };
  practicalLinks?: {
    trainingProjects: string[];
    internship: string;
    graduationProject: string;
  };
  pdfUrl?: string;
  isBaseline?: boolean;
}

export interface ComparisonField {
  label: string;
  ourValue: string;
  targetValue: string;
  status?: 'better' | 'worse' | 'equal'; // Difference highlighting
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
