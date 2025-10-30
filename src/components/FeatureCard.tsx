import React from 'react';
import { Trash2, Edit as EditIcon, Plus, X } from 'lucide-react';
import { Feature, Issue } from '../types';
import { calculateFeatureCost } from '../utils/calculations';

interface FeatureCardProps {
  feature: Feature;
  onRemove?: (featureId: number) => void;
  onEdit?: (feature: Feature) => void;
  onAddIssue?: (featureId: number) => void;
  onEditIssue?: (featureId: number, issue: Issue) => void;
  onDeleteIssue?: (featureId: number, issueId: number) => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, onRemove, onEdit, onAddIssue, onEditIssue, onDeleteIssue }) => {
  const featureCost = calculateFeatureCost(feature);
  const featureHours = feature.issues.reduce((sum, issue) => sum + issue.hoursSpent, 0);

  const statusStyles = {
    'released': 'bg-green-100 text-green-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    'planning': 'bg-gray-100 text-gray-800'
  };

  return (
    <div className="border rounded-lg p-4 hover:bg-gray-50">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-semibold text-gray-800">{feature.name}</h4>
          <p className="text-sm text-gray-500">{feature.epicId}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[feature.status]}`}>
            {feature.status}
          </span>
          {onEdit && (
            <button
              onClick={() => onEdit(feature)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit feature"
            >
              <EditIcon size={16} />
            </button>
          )}
          {onRemove && (
            <button
              onClick={() => onRemove(feature.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Remove feature"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-6 text-sm mb-3">
        <span className="text-gray-600">Cost: <span className="font-semibold">${featureCost.toLocaleString()}</span></span>
        <span className="text-gray-600">Hours: <span className="font-semibold">{featureHours}</span></span>
        <span className="text-gray-600">Issues: <span className="font-semibold">{feature.issues.length}</span></span>
      </div>

      {feature.releaseDate && (
        <p className="text-xs text-gray-500">Released: {feature.releaseDate}</p>
      )}

      <div className="mt-3">
        <div className="flex justify-between items-center mb-2">
          <h5 className="text-sm font-semibold text-gray-700">Issues</h5>
          {onAddIssue && (
            <button
              onClick={() => onAddIssue(feature.id)}
              className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700"
              title="Add issue"
            >
              <Plus size={12} />
              Add Issue
            </button>
          )}
        </div>
        <div className="space-y-2">
          {feature.issues.map((issue) => {
            const hoursSpent = typeof issue.hoursSpent === 'number' ? issue.hoursSpent : 0;
            const rate = typeof issue.rate === 'number' ? issue.rate : 0;
            return (
              <div key={issue.id} className="bg-gray-50 p-2 rounded text-sm flex justify-between items-center">
                <div>
                  <span className="font-medium">{issue.title}</span>
                  <span className="text-gray-500 ml-2">({issue.type})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <p className="text-gray-600">{issue.developer} - {hoursSpent}h</p>
                    <p className="text-xs text-gray-500">${(hoursSpent * rate).toLocaleString()}</p>
                  </div>
                  {onEditIssue && (
                    <button
                      onClick={() => onEditIssue(feature.id, issue)}
                      className="p-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
                      title="Edit issue"
                    >
                      <EditIcon size={14} />
                    </button>
                  )}
                  {onDeleteIssue && (
                    <button
                      onClick={() => onDeleteIssue(feature.id, issue.id)}
                      className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                      title="Delete issue"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;

