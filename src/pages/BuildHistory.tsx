import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeftIcon, PlusIcon } from 'lucide-react'
import { BuildList, Build } from '../components/BuildList'
import { BuildModal } from '../components/BuildModal'
import { DarkModeToggle } from '../components/DarkModeToggle'
import axios from 'axios'
export function BuildHistory() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const [builds, setBuilds] = useState<Build[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [projectName, setProjectName] = useState('Project')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const fetchBuilds = async () => {
    if (!projectId) return
    try {
      setLoading(true)
      // Replace this URL with your actual API endpoint
      const response = await axios.get<{
        builds: Build[]
        projectName: string
      }>(`http://localhost:8080/projects/${projectId}`)
      setBuilds(response.data)
      //setProjectName(response.data.projectName);
      setError(null)
    } catch (err) {
      setError('Failed to load build history. Please try again later.')
      console.error('Error fetching builds:', err)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchBuilds()
  }, [projectId])
  const handleBuildStarted = () => {
    fetchBuilds()
  }
  if (loading) {
    return (
      <div className="w-full min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading builds...</p>
        </div>
      </div>
    )
  }
  if (error) {
    return (
      <div className="w-full min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-red-200 dark:border-red-800 p-6 max-w-md">
          <h3 className="text-red-600 dark:text-red-400 font-semibold mb-2">
            Error
          </h3>
          <p className="text-gray-700 dark:text-gray-300">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </div>
    )
  }
  return (
    <div className="w-full min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back to Projects</span>
          </button>
          <DarkModeToggle />
        </div>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {projectName}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">Build History</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusIcon className="w-4 h-4" />
            <span>New Build</span>
          </button>
        </div>
        {builds.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              No builds found for this project.
            </p>
          </div>
        ) : (
          <BuildList builds={builds} projectId={projectId || ''} />
        )}
      </div>
      <BuildModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projectId={projectId || ''}
        onBuildStarted={handleBuildStarted}
      />
    </div>
  )
}
