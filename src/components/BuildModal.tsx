import React, { useState } from 'react';
import { XIcon, PlayIcon } from 'lucide-react';
import axios from 'axios';
interface BuildModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  onBuildStarted: () => void;
}
export function BuildModal({
  isOpen,
  onClose,
  projectId,
  onBuildStarted
}: BuildModalProps) {
  const [branch, setBranch] = useState('main');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!isOpen) return null;
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!branch.trim()) {
      setError('Branch name is required');
      return;
    }
    try {
      setIsSubmitting(true);
      setError(null);
      // Replace this URL with your actual API endpoint
      await axios.post(`http://localhost:8080/projects/${projectId}/run`, {
        branch: branch.trim()
      });
      onBuildStarted();
      setBranch('main');
      onClose();
    } catch (err) {
      setError('Failed to start build. Please try again.');
      console.error('Error starting build:', err);
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleClose = () => {
    if (!isSubmitting) {
      setBranch('main');
      setError(null);
      onClose();
    }
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={handleClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Start New Build
          </h2>
          <button onClick={handleClose} disabled={isSubmitting} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors disabled:opacity-50">
            <XIcon className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <label htmlFor="branch" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Branch Name
            </label>
            <input type="text" id="branch" value={branch} onChange={e => setBranch(e.target.value)} disabled={isSubmitting} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white disabled:opacity-50" placeholder="leave empty for 'main'" />
          </div>
          {error && <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>}
          <div className="flex gap-3">
            <button type="button" onClick={handleClose} disabled={isSubmitting} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
              {isSubmitting ? <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Starting...</span>
                </> : <>
                  <PlayIcon className="w-4 h-4" />
                  <span>Start Build</span>
                </>}
            </button>
          </div>
        </form>
      </div>
    </div>;
}