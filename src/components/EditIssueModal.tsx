import { useEffect, useState } from 'react';
import { Issue } from '../types';

interface EditIssueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (issueId: number, title: string, type: string, hoursSpent: number, developer: string, rate: number) => void;
  issue: Issue | null;
}

const EditIssueModal: React.FC<EditIssueModalProps> = ({ isOpen, onClose, onSave, issue }) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('story');
  const [hoursSpent, setHoursSpent] = useState('');
  const [developer, setDeveloper] = useState('');
  const [rate, setRate] = useState('');

  useEffect(() => {
    if (issue) {
      setTitle(issue.title);
      setType(issue.type);
      setHoursSpent(issue.hoursSpent.toString());
      setDeveloper(issue.developer);
      setRate(issue.rate.toString());
    }
  }, [issue]);

  if (!isOpen || !issue) return null;

  const handleSubmit = () => {
    if (title && hoursSpent && developer && rate) {
      onSave(issue.id, title, type, parseFloat(hoursSpent), developer, parseFloat(rate));
      onClose();
    }
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h3 className="text-xl font-bold mb-4">Edit Issue</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Enter issue title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="story">Story</option>
              <option value="task">Task</option>
              <option value="spike">Spike</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hours Spent</label>
              <input
                type="number"
                value={hoursSpent}
                onChange={(e) => setHoursSpent(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rate ($/hr)</label>
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="0"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Developer</label>
            <input
              type="text"
              value={developer}
              onChange={(e) => setDeveloper(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Enter developer name"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Save Changes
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

export default EditIssueModal;

