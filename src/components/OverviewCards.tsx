import React from 'react';
import { DollarSign, Clock, TrendingUp, Package } from 'lucide-react';
import { Project } from '../types';
import { calculateProjectMetrics } from '../utils/calculations';

interface OverviewCardsProps {
  projects: Project[];
}

const OverviewCards: React.FC<OverviewCardsProps> = ({ projects }) => {
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
  const totalSpent = projects.reduce((sum, p) => sum + calculateProjectMetrics(p).totalSpent, 0);
  const totalFeatures = projects.reduce((sum, p) => sum + p.features.length, 0);
  const totalReleased = projects.reduce((sum, p) => sum + calculateProjectMetrics(p).releasedFeatures, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Total Budget</p>
            <p className="text-2xl font-bold text-gray-800">${totalBudget.toLocaleString()}</p>
          </div>
          <DollarSign className="text-blue-500" size={32} />
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Total Spent</p>
            <p className="text-2xl font-bold text-gray-800">${totalSpent.toLocaleString()}</p>
            <p className="text-xs text-gray-500">{totalBudget > 0 ? ((totalSpent/totalBudget)*100).toFixed(1) : 0}% used</p>
          </div>
          <TrendingUp className="text-red-500" size={32} />
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Features Released</p>
            <p className="text-2xl font-bold text-gray-800">{totalReleased} / {totalFeatures}</p>
          </div>
          <Package className="text-green-500" size={32} />
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Active Projects</p>
            <p className="text-2xl font-bold text-gray-800">{projects.length}</p>
          </div>
          <Clock className="text-purple-500" size={32} />
        </div>
      </div>
    </div>
  );
};

export default OverviewCards;

