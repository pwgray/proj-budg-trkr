import React, { useState, useMemo } from 'react';
import { PlusCircle, DollarSign, Clock, TrendingUp, Package, AlertCircle } from 'lucide-react';

const App = () => {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Customer Portal Redesign',
      budget: 250000,
      features: [
        {
          id: 1,
          name: 'User Authentication',
          epicId: 'EPIC-101',
          status: 'released',
          releaseDate: '2024-10-15',
          issues: [
            { id: 1, title: 'OAuth Integration', type: 'story', hoursSpent: 32, developer: 'Alice', rate: 125 },
            { id: 2, title: 'Session Management', type: 'task', hoursSpent: 16, developer: 'Bob', rate: 100 }
          ]
        },
        {
          id: 2,
          name: 'Dashboard Analytics',
          epicId: 'EPIC-102',
          status: 'in-progress',
          issues: [
            { id: 3, title: 'Data Collection API', type: 'story', hoursSpent: 24, developer: 'Alice', rate: 125 },
            { id: 4, title: 'Chart Components', type: 'task', hoursSpent: 18, developer: 'Charlie', rate: 110 },
            { id: 5, title: 'Performance Spike', type: 'spike', hoursSpent: 8, developer: 'Bob', rate: 100 }
          ]
        }
      ],
      releases: [
        { id: 1, name: 'v1.0', date: '2024-10-15', featureIds: [1] }
      ]
    }
  ]);

  const [developers] = useState([
    { name: 'Alice', rate: 125 },
    { name: 'Bob', rate: 100 },
    { name: 'Charlie', rate: 110 },
    { name: 'David', rate: 95 }
  ]);

  const [activeView, setActiveView] = useState('overview');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [showAddProject, setShowAddProject] = useState(false);
  const [showAddFeature, setShowAddFeature] = useState(false);

  // Form states
  const [newProject, setNewProject] = useState({ name: '', budget: '' });
  const [newFeature, setNewFeature] = useState({ name: '', epicId: '', status: 'planning' });

  const calculateFeatureCost = (feature: { issues: any[]; }) => {
    return feature.issues.reduce((sum: number, issue: { hoursSpent: number; rate: number; }) => sum + (issue.hoursSpent * issue.rate), 0);
  };

  interface Feature {
    issues: { hoursSpent: number; rate: number }[];
    status: string;
    // add other properties if used elsewhere
  }

  interface Project {
    features: Feature[];
    budget: number;
  }

  const calculateProjectMetrics = (project: Project) => {
    const totalSpent = project.features.reduce((sum, feature) => sum + calculateFeatureCost(feature), 0);
    const totalHours = project.features.reduce(
      (sum, feature) =>
        sum + feature.issues.reduce((h, issue) => h + issue.hoursSpent, 0),
      0
    );
    const releasedFeatures = project.features.filter(f => f.status === 'released').length;
    const budgetUsed = (totalSpent / project.budget) * 100;

    return { totalSpent, totalHours, releasedFeatures, budgetUsed };
  };

  const handleAddProject = () => {
    if (newProject.name && newProject.budget) {
      setProjects([...projects, {
        id: Date.now(),
        name: newProject.name,
        budget: parseFloat(newProject.budget),
        features: [],
        releases: []
      }]);
      setNewProject({ name: '', budget: '' });
      setShowAddProject(false);
    }
  };

  const handleAddFeature = () => {
    if (
      newFeature.name &&
      newFeature.epicId &&
      selectedProject &&
      "id" in selectedProject
    ) {
      const updatedProjects = projects.map((p: any) =>
        p && "id" in p && p.id === selectedProject.id
          ? {
              ...p,
              features: [
                ...p.features,
                {
                  id: Date.now(),
                name: newFeature.name,
                epicId: newFeature.epicId,
                status: newFeature.status,
                issues: []
              }]
            }
          : p
      );
      setProjects(updatedProjects);
      // Fix: updatedProjects.find(p => p.id === selectedProject.id) may not always return a defined Project,
      // and p may be 'any', so let's make sure types match and handle case when nothing is found.
      const newlySelected = updatedProjects.find(
        (p: typeof selectedProject) => p && "id" in p && p.id === selectedProject.id
      );
      setSelectedProject(newlySelected || null);
      setNewFeature({ name: '', epicId: '', status: 'planning' });
      setShowAddFeature(false);
    }
  };

  const OverviewCards = () => {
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
              <p className="text-xs text-gray-500">{((totalSpent/totalBudget)*100).toFixed(1)}% used</p>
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

  interface ProjectCardProps {
    project: any;
  }

  const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    const metrics = calculateProjectMetrics(project);
    const budgetColor = metrics.budgetUsed > 90 ? 'text-red-600' : metrics.budgetUsed > 75 ? 'text-yellow-600' : 'text-green-600';

    return (
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
           onClick={() => { setSelectedProject(project); setActiveView('details'); }}>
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
              className={`h-2 rounded-full ${metrics.budgetUsed > 90 ? 'bg-red-500' : metrics.budgetUsed > 75 ? 'bg-yellow-500' : 'bg-green-500'}`}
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

  const ProjectDetails = () => {
    if (!selectedProject) return null;
    const metrics = calculateProjectMetrics(selectedProject);

    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{(selectedProject as any).name}</h2>
              <p className="text-gray-500 mt-1">Budget: ${(selectedProject as any).budget.toLocaleString()}</p>
            </div>
            <button
              onClick={() => setShowAddFeature(true)}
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
                {metrics.releasedFeatures} / {(selectedProject as any).features?.length ?? 0}
              </p>
              <p className="text-xs text-gray-500 mt-1">released</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Features</h3>
          <div className="space-y-4">
            {(selectedProject as any)?.features?.map((feature: any) => {
              const featureCost = calculateFeatureCost(feature);
              const featureHours = feature.issues.reduce((sum: number, issue: any) => sum + issue.hoursSpent, 0);

              return (
                <div key={feature.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-800">{feature.name}</h4>
                      <p className="text-sm text-gray-500">{feature.epicId}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      feature.status === 'released' ? 'bg-green-100 text-green-800' :
                      feature.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {feature.status}
                    </span>
                  </div>

                  <div className="flex gap-6 text-sm mb-3">
                    <span className="text-gray-600">Cost: <span className="font-semibold">${featureCost.toLocaleString()}</span></span>
                    <span className="text-gray-600">Hours: <span className="font-semibold">{featureHours}</span></span>
                    <span className="text-gray-600">Issues: <span className="font-semibold">{feature.issues.length}</span></span>
                  </div>

                  {feature.releaseDate && (
                    <p className="text-xs text-gray-500">Released: {feature.releaseDate}</p>
                  )}

                  <div className="mt-3 space-y-2">
                    {feature.issues.map((issue: any) => {
                      const hoursSpent = typeof issue.hoursSpent === 'number' ? issue.hoursSpent : 0;
                      const rate = typeof issue.rate === 'number' ? issue.rate : 0;
                      return (
                        <div key={issue.id} className="bg-gray-50 p-2 rounded text-sm flex justify-between items-center">
                          <div>
                            <span className="font-medium">{issue.title}</span>
                            <span className="text-gray-500 ml-2">({issue.type})</span>
                          </div>
                          <div className="text-right">
                            <p className="text-gray-600">{issue.developer} - {hoursSpent}h</p>
                            <p className="text-xs text-gray-500">${(hoursSpent * rate).toLocaleString()}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">Project Budget Tracker</h1>
          <p className="text-blue-100 mt-1">Manage projects, features, and budgets</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => { setActiveView('overview'); setSelectedProject(null); }}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeView === 'overview' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Overview
          </button>
          {selectedProject && (
            <button
              onClick={() => setActiveView('details')}
              className={`px-4 py-2 rounded-lg font-semibold ${
                activeView === 'details' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {selectedProject.name}
            </button>
          )}
          <button
            onClick={() => setShowAddProject(true)}
            className="ml-auto flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            <PlusCircle size={20} />
            New Project
          </button>
        </div>

        {activeView === 'overview' && (
          <>
            <OverviewCards />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}

        {activeView === 'details' && <ProjectDetails />}

        {showAddProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-bold mb-4">Add New Project</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
                  <input
                    type="text"
                    value={newProject.name}
                    onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter project name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Budget</label>
                  <input
                    type="number"
                    value={newProject.budget}
                    onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter budget amount"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddProject}
                    className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                  >
                    Add Project
                  </button>
                  <button
                    onClick={() => { setShowAddProject(false); setNewProject({ name: '', budget: '' }); }}
                    className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {showAddFeature && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-bold mb-4">Add New Feature</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Feature Name</label>
                  <input
                    type="text"
                    value={newFeature.name}
                    onChange={(e) => setNewFeature({ ...newFeature, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter feature name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Epic ID</label>
                  <input
                    type="text"
                    value={newFeature.epicId}
                    onChange={(e) => setNewFeature({ ...newFeature, epicId: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., EPIC-103"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={newFeature.status}
                    onChange={(e) => setNewFeature({ ...newFeature, status: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="planning">Planning</option>
                    <option value="in-progress">In Progress</option>
                    <option value="released">Released</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddFeature}
                    className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                  >
                    Add Feature
                  </button>
                  <button
                    onClick={() => { setShowAddFeature(false); setNewFeature({ name: '', epicId: '', status: 'planning' }); }}
                    className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;