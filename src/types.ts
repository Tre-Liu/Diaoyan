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

export interface ResearchAnalysis {
  summary: string;
  modules: {
    title: string;
    content: string;
  }[];
  industrySupport: string;
  positionSupport: string;
  comparison?: {
    courseDifferences: {
      course: string;
      difference: string;
      ideologyPoint: string;
    }[];
    objectiveSpecsDiff: string;
    expertInsights: {
      point: string;
      analysis: string;
    }[];
  };
}
