import React, { useEffect, useState } from 'react'
import {
    ChevronDownIcon,
    ChevronRightIcon,
    GitBranchIcon,
    ClockIcon,
    UserIcon,
    CheckCircleIcon,
    PlayIcon,
    XCircleIcon,
} from 'lucide-react'
import { Build } from './BuildList'
import axios from 'axios'
import { DeployModal } from './DeployModal'
interface BuildItemProps {
    build: Build
    projectId: string
}
export function BuildItem({ build: initialBuild, projectId }: BuildItemProps) {
    const [isExpanded, setIsExpanded] = useState(false)
    const [build, setBuild] = useState(initialBuild)
    const [isDeployModalOpen, setIsDeployModalOpen] = useState(false)
    const [isDeploying, setIsDeploying] = useState(false)
    useEffect(() => {
        // Only poll if build is pending or running
        if (build.status !== 'pending' && build.status !== 'running') {
            return
        }
        const pollBuildStatus = async () => {
            try {
                const response = await axios.get<Build>(
                    `http://localhost:8080/projects/${projectId}/builds/${build.id}`,
                )
                setBuild(response.data)
            } catch (error) {
                console.error('Error polling build status:', error)
            }
        }
        // Poll immediately
        pollBuildStatus()
        // Then poll every 5 seconds
        const intervalId = setInterval(pollBuildStatus, 5000)
        // Cleanup interval on unmount or when status changes
        return () => clearInterval(intervalId)
    }, [build.status, build.id, projectId])
    const getStatusColor = (status: Build['status']) => {
        switch (status) {
            case 'success':
                return 'bg-green-500'
            case 'failure':
                return 'bg-red-500'
            case 'running':
                return 'bg-blue-500 animate-pulse'
            case 'pending':
                return 'bg-yellow-500'
            default:
                return 'bg-gray-500'
        }
    }
    const getStatusText = (status: Build['status']) => {
        switch (status) {
            case 'success':
                return 'Success'
            case 'failure':
                return 'Failed'
            case 'running':
                return 'Running'
            case 'pending':
                return 'Pending'
            default:
                return 'Unknown'
        }
    }
    const handleDeployStarted = () => {
        setBuild({
            ...build,
            deploymentStatus: 'running',
        })
    }
    const handleDeploy = async () => {
        if (build.status !== 'success') return
        try {
            setIsDeploying(true)
            setBuild({
                ...build,
                deploymentStatus: 'running',
            })
            await axios.post(
                `http://localhost:8080/projects/${projectId}/builds/${build.id}/deploy`,
            )
            setBuild({
                ...build,
                deploymentStatus: 'success',
            })
        } catch (error) {
            console.error('Error deploying build:', error)
            setBuild({
                ...build,
                deploymentStatus: 'failure',
            })
        } finally {
            setIsDeploying(false)
        }
    }
    const getStepIcon = (stepStatus: string) => {
        switch (stepStatus) {
            case 'success':
                return <CheckCircleIcon className="w-5 h-5 text-green-500" />
            case 'failure':
                return <XCircleIcon className="w-5 h-5 text-red-500" />
            case 'running':
                return (
                    <div className="w-5 h-5 rounded-full bg-blue-500 animate-pulse" />
                )
            default:
                return (
                    <div className="w-5 h-5 rounded-full bg-gray-300 dark:bg-gray-600" />
                )
        }
    }
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div
                className="p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                        <div className="text-gray-400 dark:text-gray-500">
                            {isExpanded ? (
                                <ChevronDownIcon className="w-5 h-5" />
                            ) : (
                                <ChevronRightIcon className="w-5 h-5" />
                            )}
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                    {build.name}
                                </h3>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {build.timestamp}
                </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                <div className="flex items-center gap-1">
                                    <GitBranchIcon className="w-4 h-4" />
                                    <span>{build.branch}</span>
                                </div>
                                <span className="text-gray-400 dark:text-gray-600">•</span>
                                <span className="font-mono text-xs">
                  {build.commit.substring(0, 7)}
                </span>
                                <span className="text-gray-400 dark:text-gray-600">•</span>
                                <div className="flex items-center gap-1">
                                    <UserIcon className="w-4 h-4" />
                                    <span>{build.author}</span>
                                </div>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                                {build.message}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 ml-4">
                        <div className="text-right">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                                {getStatusText(build.status)}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 justify-end">
                                <ClockIcon className="w-3 h-3" />
                                {build.duration}
                            </div>
                        </div>
                        <div
                            className={`w-4 h-4 rounded-full ${getStatusColor(build.status)}`}
                        />
                    </div>
                </div>
            </div>
            {isExpanded && (
                <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-6">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                        Pipeline Steps
                    </h4>
                    <div className="space-y-4">
                        {/* Build Step */}
                        <div className="flex items-center gap-4">
                            {getStepIcon(build.status)}
                            <div className="flex-1">
                                <div className="font-medium text-gray-900 dark:text-white">
                                    Build
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                    {build.status === 'success' && 'Build completed successfully'}
                                    {build.status === 'failure' && 'Build failed'}
                                    {build.status === 'running' && 'Building...'}
                                    {build.status === 'pending' && 'Waiting to build'}
                                </div>
                            </div>
                        </div>
                        {/* Deploy Step */}
                        <div className="flex items-center gap-4">
                            {build.deploymentStatus === 'running' ? (
                                <div className="w-5 h-5 rounded-full bg-blue-500 animate-pulse" />
                            ) : build.deploymentStatus === 'success' ? (
                                <CheckCircleIcon className="w-5 h-5 text-green-500" />
                            ) : build.deploymentStatus === 'failure' ? (
                                <XCircleIcon className="w-5 h-5 text-red-500" />
                            ) : (
                                <div className="w-5 h-5 rounded-full bg-gray-300 dark:bg-gray-600" />
                            )}
                            <div className="flex-1">
                                <div className="font-medium text-gray-900 dark:text-white">
                                    Deploy
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                    {build.deploymentStatus === 'success' &&
                                        'Deployed successfully'}
                                    {build.deploymentStatus === 'failure' && 'Deployment failed'}
                                    {build.deploymentStatus === 'running' && 'Deploying...'}
                                    {(!build.deploymentStatus ||
                                            build.deploymentStatus === 'not_started') &&
                                        'Ready to deploy'}
                                </div>
                            </div>
                            {build.status === 'success' &&
                                (!build.deploymentStatus ||
                                    build.deploymentStatus === 'not_started' ||
                                    build.deploymentStatus === 'failure') && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            setIsDeployModalOpen(true)
                                        }}
                                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        <PlayIcon className="w-4 h-4" />
                                        <span>Deploy</span>
                                    </button>
                                )}
                        </div>
                    </div>
                </div>
            )}
            <DeployModal
                isOpen={isDeployModalOpen}
                onClose={() => setIsDeployModalOpen(false)}
                projectId={projectId}
                buildId={build.id}
                onDeployStarted={handleDeployStarted}
            />
        </div>
    )
}
