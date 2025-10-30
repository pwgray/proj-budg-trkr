export interface Issue {
  id: number;
  title: string;
  type: string;
  hoursSpent: number;
  developer: string;
  rate: number;
}

export interface Feature {
  id: number;
  name: string;
  epicId: string;
  status: 'planning' | 'in-progress' | 'released';
  releaseDate?: string;
  issues: Issue[];
}

export interface Project {
  id: number;
  name: string;
  budget: number;
  features: Feature[];
  releases: Release[];
}

export interface Release {
  id: number;
  name: string;
  date: string;
  featureIds: number[];
}

export interface Developer {
  name: string;
  rate: number;
}

export interface ProjectMetrics {
  totalSpent: number;
  totalHours: number;
  releasedFeatures: number;
  budgetUsed: number;
}

