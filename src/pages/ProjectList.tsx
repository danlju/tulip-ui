import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FolderIcon, GitBranchIcon, ClockIcon, GithubIcon } from 'lucide-react';
import axios from 'axios';
import { DarkModeToggle } from '../components/DarkModeToggle';
interface Project {
  id: string;
  name: string;
  description: string;
  githubName: string;
  branch: string;
  lastBuild: string;
  status: 'success' | 'failure' | 'running' | 'pending';
  buildsCount: number;
}
export function ProjectList() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        // Replace this URL with your actual API endpoint
        const response = await axios.get<Project[]>('http://localhost:8080/projects');
        setProjects(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to load projects. Please try again later.');
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);
  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'success':
        return 'bg-green-500';
      case 'failure':
        return 'bg-red-500';
      case 'running':
        return 'bg-blue-500 animate-pulse';
      case 'pending':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };
  const getStatusText = (status: Project['status']) => {
    switch (status) {
      case 'success':
        return 'Success';
      case 'failure':
        return 'Failed';
      case 'running':
        return 'Running';
      case 'pending':
        return 'Pending';
      default:
        return 'Unknown';
    }
  };
  if (loading) {
    return <div className="w-full min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">
            Loading projects...
          </p>
        </div>
      </div>;
  }
  if (error) {
    return <div className="w-full min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-red-200 dark:border-red-800 p-6 max-w-md">
          <h3 className="text-red-600 dark:text-red-400 font-semibold mb-2">
            Error
          </h3>
          <p className="text-gray-700 dark:text-gray-300">{error}</p>
        </div>
      </div>;
  }
  return <div className="w-full min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Projects
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Select a project to view its build history
            </p>
          </div>
          <DarkModeToggle />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map(project => <div key={project.id} onClick={() => navigate(`/project/${project.githubName}`)} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 cursor-pointer hover:shadow-md hover:border-gray-300 dark:hover:border-gray-600 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                    <FolderIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                      {project.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {project.description}
                    </p>
                  </div>
                </div>
                <div className={`w-3 h-3 rounded-full ${getStatusColor(project.status)}`} />
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <GithubIcon className="w-4 h-4" />
                    <span className="font-mono text-xs">
                      {project.githubName}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitBranchIcon className="w-4 h-4" />
                    <span>{project.branch}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ClockIcon className="w-4 h-4" />
                    <span>{project.lastBuild}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 dark:text-gray-500">
                    Last build
                  </div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {getStatusText(project.status)}
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium text-gray-900 dark:text-white">
                    {project.buildsCount}
                  </span>{' '}
                  total builds
                </div>
              </div>
            </div>)}
        </div>
      </div>
    </div>;
}