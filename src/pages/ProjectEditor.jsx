import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Plus, Settings, Download } from 'lucide-react'
import { useDrawingStore } from '../stores/drawingStore'
import { SortableList } from '../components/SortableList'
import { AnimationPreview } from '../components/AnimationPreview'
import { ExportSettings } from '../components/ExportSettings'

export function ProjectEditor() {
  const { id } = useParams()
  const { projects, drawings, updateProject } = useDrawingStore()
  const [showExportSettings, setShowExportSettings] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  const project = projects.find(p => p.projectId === id)
  const projectDrawings = project?.drawingOrder.map(drawingId =>
    drawings.find(d => d.drawingId === drawingId)
  ).filter(Boolean) || []

  if (!project) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Project not found</h2>
          <Link to="/dashboard" className="btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  const handleReorderDrawings = (reorderedDrawings) => {
    const newOrder = reorderedDrawings.map(d => d.drawingId)
    updateProject(project.projectId, { drawingOrder: newOrder })
  }

  const handleRemoveDrawing = (drawingId) => {
    const newOrder = project.drawingOrder.filter(id => id !== drawingId)
    updateProject(project.projectId, { drawingOrder: newOrder })
  }

  const handleAnimationSettingsChange = (newSettings) => {
    updateProject(project.projectId, { animationSettings: newSettings })
  }

  const handleExport = async (exportConfig) => {
    setIsExporting(true)
    
    // Simulate export process
    setTimeout(() => {
      console.log('Exporting with config:', exportConfig)
      // In a real app, this would trigger the actual export
      setIsExporting(false)
      setShowExportSettings(false)
    }, 2000)
  }

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <header className="bg-surface border-b p-6 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{project.projectName}</h1>
              <p className="text-gray-600">{projectDrawings.length} drawings</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowExportSettings(!showExportSettings)}
              className="btn-primary flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        <div className="h-full grid lg:grid-cols-3 gap-6 p-6">
          {/* Timeline/Sequence Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Sequence</h2>
                <button className="btn-secondary">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              
              {projectDrawings.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No drawings in this project</p>
                  <Link to="/dashboard" className="text-primary hover:underline text-sm">
                    Add drawings from library
                  </Link>
                </div>
              ) : (
                <SortableList
                  items={projectDrawings}
                  variant="projectItems"
                  onReorder={handleReorderDrawings}
                  onRemove={handleRemoveDrawing}
                />
              )}
            </div>

            {showExportSettings && (
              <ExportSettings
                variant="platformSpecific"
                onExport={handleExport}
                isExporting={isExporting}
              />
            )}
          </div>

          {/* Preview Column */}
          <div className="lg:col-span-2">
            <div className="h-full">
              <AnimationPreview
                drawings={projectDrawings}
                animationSettings={project.animationSettings}
                onSettingsChange={handleAnimationSettingsChange}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}