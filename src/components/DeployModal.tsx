import React, { useState } from 'react'
import { XIcon, RocketIcon } from 'lucide-react'
import axios from 'axios'
interface DeployModalProps {
    isOpen: boolean
    onClose: () => void
    projectId: string
    buildId: string
    onDeployStarted: () => void
}
export function DeployModal({
                                isOpen,
                                onClose,
                                projectId,
                                buildId,
                                onDeployStarted,
                            }: DeployModalProps) {
    const [region, setRegion] = useState('')
    const [environment, setEnvironment] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    if (!isOpen) return null
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!region.trim() || !environment.trim()) {
            setError('Both region and environment are required')
            return
        }
        try {
            setIsSubmitting(true)
            setError(null)
            await axios.post(
                `http://localhost:8080/deploy`,
                {
                    region: region.trim(),
                    environment: environment.trim(),
                    externalId: buildId
                },
            )
            onDeployStarted()
            setRegion('')
            setEnvironment('')
            onClose()
        } catch (err) {
            setError('Failed to start deployment. Please try again.')
            console.error('Error starting deployment:', err)
        } finally {
            setIsSubmitting(false)
        }
    }
    const handleClose = () => {
        if (!isSubmitting) {
            setRegion('')
            setEnvironment('')
            setError(null)
            onClose()
        }
    }
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="absolute inset-0 bg-black bg-opacity-50"
                onClick={handleClose}
            />
            <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 w-full max-w-md mx-4">
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Deploy Build
                    </h2>
                    <button
                        onClick={handleClose}
                        disabled={isSubmitting}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors disabled:opacity-50"
                    >
                        <XIcon className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6">
                    <div className="mb-4">
                        <label
                            htmlFor="region"
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                        >
                            Region
                        </label>
                        <input
                            type="text"
                            id="region"
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
                            disabled={isSubmitting}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white disabled:opacity-50"
                            placeholder="e.g., us-east-1"
                        />
                    </div>
                    <div className="mb-6">
                        <label
                            htmlFor="environment"
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                        >
                            Environment
                        </label>
                        <input
                            type="text"
                            id="environment"
                            value={environment}
                            onChange={(e) => setEnvironment(e.target.value)}
                            disabled={isSubmitting}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white disabled:opacity-50"
                            placeholder="e.g., production"
                        />
                    </div>
                    {error && (
                        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
                            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                        </div>
                    )}
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={isSubmitting}
                            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
                        >
                            Close
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                    <span>Deploying...</span>
                                </>
                            ) : (
                                <>
                                    <RocketIcon className="w-4 h-4" />
                                    <span>Start Deploy</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
