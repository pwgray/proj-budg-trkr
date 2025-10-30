import { Project, Feature, ProjectMetrics } from '../types';

export const calculateFeatureCost = (feature: Feature): number => {
  return feature.issues.reduce((sum, issue) => sum + (issue.hoursSpent * issue.rate), 0);
};

export const calculateProjectMetrics = (project: Project): ProjectMetrics => {
  const totalSpent = project.features.reduce((sum, feature) => sum + calculateFeatureCost(feature), 0);
  const totalHours = project.features.reduce(
    (sum, feature) => sum + feature.issues.reduce((h, issue) => h + issue.hoursSpent, 0),
    0
  );
  const releasedFeatures = project.features.filter(f => f.status === 'released').length;
  const budgetUsed = project.budget > 0 ? (totalSpent / project.budget) * 100 : 0;

  return { totalSpent, totalHours, releasedFeatures, budgetUsed };
};

