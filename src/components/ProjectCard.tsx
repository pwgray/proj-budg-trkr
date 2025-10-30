import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Project } from '../types';
import { calculateProjectMetrics } from '../utils/calculations';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const metrics = calculateProjectMetrics(project);
  const budgetColor = metrics.budgetUsed > 90 ? 'text-red-600' : metrics.budgetUsed > 75 ? 'text-yellow-600' : 'text-green-600';
  const progressColor = metrics.budgetUsed > 90 ? 'bg-red-500' : metrics.budgetUsed > 75 ? 'bg-yellow-500' : 'bg-green-500';

  return (
    <div 
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => onSelect(project)}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800">{project.name}</h3>
        {metrics.budgetUsed > 90 && <AlertCircle className="text-red-500" size={24} />}
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Budget:</span>
          <span className="font-semibold">${project.budget.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Spent:</span>
          <span className={`font-semibold ${budgetColor}`}>${metrics.totalSpent.toLocaleString()}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${progressColor}`}
            style={{ width: `${Math.min(metrics.budgetUsed, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-sm text-gray-500">
          <span>{metrics.budgetUsed.toFixed(1)}% used</span>
          <span>{metrics.totalHours} hours</span>
        </div>
        <div className="pt-2 border-t flex justify-between text-sm">
          <span className="text-gray-600">Features: {project.features.length}</span>
          <span className="text-green-600">Released: {metrics.releasedFeatures}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

