import React from 'react'
import { BuildItem } from './BuildItem'
export interface Build {
  id: string
  name: string
  branch: string
  commit: string
  status: 'success' | 'failure' | 'pending' | 'running'
  duration: string
  timestamp: string
  author: string
  message: string
  logs?: string
    externalId: string
  deploymentStatus?:
    | 'pending'
    | 'running'
    | 'success'
    | 'failure'
    | 'not_started'
}
interface BuildListProps {
  builds: Build[]
  projectId: string
}
export function BuildList({ builds, projectId }: BuildListProps) {
  return (
    <div className="space-y-3">
      {builds.map((build) => (
        <BuildItem key={build.id} build={build} projectId={projectId} />
      ))}
    </div>
  )
}
