import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Project, Feature, Issue } from './types';
import Header from './components/Header';
import OverviewCards from './components/OverviewCards';
import ProjectCard from './components/ProjectCard';
import ProjectDetails from './components/ProjectDetails';
import AddProjectModal from './components/AddProjectModal';
import AddFeatureModal from './components/AddFeatureModal';
import EditFeatureModal from './components/EditFeatureModal';
import AddIssueModal from './components/AddIssueModal';
import EditIssueModal from './components/EditIssueModal';

const App = () => {
  const [projects, setProjects] = useState<Project[]>([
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
          releaseDate: undefined,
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

  const [activeView, setActiveView] = useState('overview');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAddProject, setShowAddProject] = useState(false);
  const [showAddFeature, setShowAddFeature] = useState(false);
  const [showEditFeature, setShowEditFeature] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const [showAddIssue, setShowAddIssue] = useState(false);
  const [selectedFeatureId, setSelectedFeatureId] = useState<number | null>(null);
  const [showEditIssue, setShowEditIssue] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);

  const handleAddProject = (name: string, budget: string) => {
    const newProject: Project = {
      id: Date.now(),
      name,
      budget: parseFloat(budget),
      features: [],
      releases: []
    };
    setProjects([...projects, newProject]);
  };

  const handleAddFeature = (name: string, epicId: string, status: string) => {
    if (selectedProject) {
      const newFeature = {
        id: Date.now(),
        name,
        epicId,
        status: status as 'planning' | 'in-progress' | 'released',
        releaseDate: undefined,
        issues: []
      };
      const updatedProjects = projects.map(p =>
        p.id === selectedProject.id
          ? { ...p, features: [...p.features, newFeature] }
          : p
      );
      setProjects(updatedProjects);
      const updatedSelected = updatedProjects.find(p => p.id === selectedProject.id);
      setSelectedProject(updatedSelected || null);
    }
  };

  const handleRemoveFeature = (featureId: number) => {
    if (selectedProject) {
      const updatedProjects = projects.map(p =>
        p.id === selectedProject.id
          ? { ...p, features: p.features.filter(f => f.id !== featureId) }
          : p
      );
      setProjects(updatedProjects);
      const updatedSelected = updatedProjects.find(p => p.id === selectedProject.id);
      setSelectedProject(updatedSelected || null);
    }
  };

  const handleEditFeature = (feature: Feature) => {
    setSelectedFeature(feature);
    setShowEditFeature(true);
  };

  const handleSaveFeature = (featureId: number, name: string, epicId: string, status: string) => {
    if (selectedProject) {
      const updatedProjects = projects.map(p =>
        p.id === selectedProject.id
          ? {
              ...p,
              features: p.features.map(f =>
                f.id === featureId
                  ? { ...f, name, epicId, status: status as 'planning' | 'in-progress' | 'released' }
                  : f
              )
            }
          : p
      );
      setProjects(updatedProjects);
      const updatedSelected = updatedProjects.find(p => p.id === selectedProject.id);
      setSelectedProject(updatedSelected || null);
      setShowEditFeature(false);
      setSelectedFeature(null);
    }
  };

  const handleAddIssue = (featureId: number) => {
    setSelectedFeatureId(featureId);
    setShowAddIssue(true);
  };

  const handleAddIssueSubmit = (title: string, type: string, hoursSpent: number, developer: string, rate: number) => {
    if (selectedProject && selectedFeatureId !== null) {
      const newIssue: Issue = {
        id: Date.now(),
        title,
        type,
        hoursSpent,
        developer,
        rate
      };
      const updatedProjects = projects.map(p =>
        p.id === selectedProject.id
          ? {
              ...p,
              features: p.features.map(f =>
                f.id === selectedFeatureId
                  ? { ...f, issues: [...f.issues, newIssue] }
                  : f
              )
            }
          : p
      );
      setProjects(updatedProjects);
      const updatedSelected = updatedProjects.find(p => p.id === selectedProject.id);
      setSelectedProject(updatedSelected || null);
      setShowAddIssue(false);
      setSelectedFeatureId(null);
    }
  };

  const handleEditIssue = (featureId: number, issue: Issue) => {
    setSelectedFeatureId(featureId);
    setSelectedIssue(issue);
    setShowEditIssue(true);
  };

  const handleSaveIssue = (issueId: number, title: string, type: string, hoursSpent: number, developer: string, rate: number) => {
    if (selectedProject && selectedFeatureId !== null) {
      const updatedProjects = projects.map(p =>
        p.id === selectedProject.id
          ? {
              ...p,
              features: p.features.map(f =>
                f.id === selectedFeatureId
                  ? {
                      ...f,
                      issues: f.issues.map(i =>
                        i.id === issueId
                          ? { ...i, title, type, hoursSpent, developer, rate }
                          : i
                      )
                    }
                  : f
              )
            }
          : p
      );
      setProjects(updatedProjects);
      const updatedSelected = updatedProjects.find(p => p.id === selectedProject.id);
      setSelectedProject(updatedSelected || null);
      setShowEditIssue(false);
      setSelectedIssue(null);
      setSelectedFeatureId(null);
    }
  };

  const handleDeleteIssue = (featureId: number, issueId: number) => {
    if (selectedProject) {
      const updatedProjects = projects.map(p =>
        p.id === selectedProject.id
          ? {
              ...p,
              features: p.features.map(f =>
                f.id === featureId
                  ? { ...f, issues: f.issues.filter(i => i.id !== issueId) }
                  : f
              )
            }
          : p
      );
      setProjects(updatedProjects);
      const updatedSelected = updatedProjects.find(p => p.id === selectedProject.id);
      setSelectedProject(updatedSelected || null);
    }
  };

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setActiveView('details');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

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
            <OverviewCards projects={projects} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  onSelect={handleProjectSelect}
                />
              ))}
            </div>
          </>
        )}

        {activeView === 'details' && selectedProject && (
          <ProjectDetails 
            project={selectedProject}
            onAddFeature={() => setShowAddFeature(true)}
            onRemoveFeature={handleRemoveFeature}
            onEditFeature={handleEditFeature}
            onAddIssue={handleAddIssue}
            onEditIssue={handleEditIssue}
            onDeleteIssue={handleDeleteIssue}
          />
        )}

        <AddProjectModal 
          isOpen={showAddProject}
          onClose={() => setShowAddProject(false)}
          onAdd={handleAddProject}
        />

        <AddFeatureModal 
          isOpen={showAddFeature}
          onClose={() => setShowAddFeature(false)}
          onAdd={handleAddFeature}
        />

        <EditFeatureModal 
          isOpen={showEditFeature}
          onClose={() => {
            setShowEditFeature(false);
            setSelectedFeature(null);
          }}
          onSave={handleSaveFeature}
          feature={selectedFeature}
        />

        <AddIssueModal 
          isOpen={showAddIssue}
          onClose={() => {
            setShowAddIssue(false);
            setSelectedFeatureId(null);
          }}
          onAdd={handleAddIssueSubmit}
        />

        <EditIssueModal 
          isOpen={showEditIssue}
          onClose={() => {
            setShowEditIssue(false);
            setSelectedIssue(null);
            setSelectedFeatureId(null);
          }}
          onSave={handleSaveIssue}
          issue={selectedIssue}
        />
      </div>
    </div>
  );
};

export default App;