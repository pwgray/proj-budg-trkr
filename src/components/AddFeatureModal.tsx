import React, { useState } from 'react';

interface AddFeatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, epicId: string, status: string) => void;
}

const AddFeatureModal: React.FC<AddFeatureModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [epicId, setEpicId] = useState('');
  const [status, setStatus] = useState<'planning' | 'in-progress' | 'released'>('planning');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (name && epicId) {
      onAdd(name, epicId, status);
      setName('');
      setEpicId('');
      setStatus('planning');
    }
  };

  const handleClose = () => {
    setName('');
    setEpicId('');
    setStatus('planning');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h3 className="text-xl font-bold mb-4">Add New Feature</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Feature Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Enter feature name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Epic ID</label>
            <input
              type="text"
              value={epicId}
              onChange={(e) => setEpicId(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., EPIC-103"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'planning' | 'in-progress' | 'released')}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="planning">Planning</option>
              <option value="in-progress">In Progress</option>
              <option value="released">Released</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Add Feature
            </button>
            <button
              onClick={handleClose}
              className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFeatureModal;

