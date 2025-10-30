import React from 'react';
import { PlusCircle } from 'lucide-react';
import { Project, Feature } from '../types';
import { calculateProjectMetrics } from '../utils/calculations';
import FeatureCard from './FeatureCard';

interface ProjectDetailsProps {
  project: Project;
  onAddFeature: () => void;
  onRemoveFeature?: (featureId: number) => void;
  onEditFeature?: (feature: Feature) => void;
  onAddIssue?: (featureId: number) => void;
  onEditIssue?: (featureId: number, issue: any) => void;
  onDeleteIssue?: (featureId: number, issueId: number) => void;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ 
  project, 
  onAddFeature, 
  onRemoveFeature, 
  onEditFeature,
  onAddIssue,
  onEditIssue,
  onDeleteIssue
}) => {
  const metrics = calculateProjectMetrics(project);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{project.name}</h2>
            <p className="text-gray-500 mt-1">Budget: ${project.budget.toLocaleString()}</p>
          </div>
          <button
            onClick={onAddFeature}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            <PlusCircle size={20} />
            Add Feature
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total Spent</p>
            <p className="text-2xl font-bold text-gray-800">${metrics.totalSpent.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">{metrics.budgetUsed.toFixed(1)}% of budget</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total Hours</p>
            <p className="text-2xl font-bold text-gray-800">{metrics.totalHours}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Features Status</p>
            <p className="text-2xl font-bold text-gray-800">
              {metrics.releasedFeatures} / {project.features.length}
            </p>
            <p className="text-xs text-gray-500 mt-1">released</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Features</h3>
        <div className="space-y-4">
          {project.features.map((feature) => (
            <FeatureCard 
              key={feature.id} 
              feature={feature}
              onRemove={onRemoveFeature}
              onEdit={onEditFeature}
              onAddIssue={onAddIssue}
              onEditIssue={onEditIssue}
              onDeleteIssue={onDeleteIssue}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;

