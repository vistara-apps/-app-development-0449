import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Filter, Play, FolderPlus, Grid, List } from 'lucide-react'
import { useDrawingStore } from '../stores/drawingStore'
import { UploadArea } from '../components/UploadArea'
import { SortableList } from '../components/SortableList'
import { motion } from 'framer-motion'

export function Dashboard() {
  const { drawings, projects, searchDrawings, deleteDrawing, createProject } = useDrawingStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [showUpload, setShowUpload] = useState(false)
  const [viewMode, setViewMode] = useState('grid')
  const [selectedDrawings, setSelectedDrawings] = useState([])

  const filteredDrawings = searchQuery ? searchDrawings(searchQuery) : drawings

  const handleCreateProject = () => {
    if (selectedDrawings.length === 0) return
    
    const projectName = `New Project ${projects.length + 1}`
    createProject({
      userId: 'demo-user',
      projectName,
      drawingOrder: selectedDrawings,
      animationSettings: {
        template: 'slideIn',
        speed: 1,
        loop: true
      }
    })
    
    setSelectedDrawings([])
  }

  const toggleDrawingSelection = (drawingId) => {
    setSelectedDrawings(prev =>
      prev.includes(drawingId)
        ? prev.filter(id => id !== drawingId)
        : [...prev, drawingId]
    )
  }

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <header className="bg-surface border-b p-6 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowUpload(!showUpload)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Upload Drawings
            </button>
            {selectedDrawings.length > 0 && (
              <button
                onClick={handleCreateProject}
                className="btn-secondary flex items-center gap-2"
              >
                <FolderPlus className="h-4 w-4" />
                Create Project ({selectedDrawings.length})
              </button>
            )}
          </div>
        </div>

        {showUpload && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6"
          >
            <UploadArea variant="dragAndDrop" />
          </motion.div>
        )}

        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search drawings by name or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-gray-100'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-gray-100'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto p-6">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Projects Column */}
            <div className="lg:col-span-1">
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Projects</h2>
                
                {projects.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <FolderPlus className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No projects yet</p>
                    <p className="text-sm">Select drawings to create one</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {projects.map((project) => (
                      <Link
                        key={project.projectId}
                        to={`/project/${project.projectId}`}
                        className="block p-3 border border-gray-200 rounded-md hover:border-primary transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium">{project.projectName}</h3>
                            <p className="text-sm text-gray-500">
                              {project.drawingOrder.length} drawings
                            </p>
                          </div>
                          <Play className="h-4 w-4 text-primary" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Drawings Column */}
            <div className="lg:col-span-3">
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">
                    Your Drawings ({filteredDrawings.length})
                  </h2>
                  {selectedDrawings.length > 0 && (
                    <p className="text-sm text-gray-600">
                      {selectedDrawings.length} selected
                    </p>
                  )}
                </div>

                {filteredDrawings.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <div className="mb-4">
                      {searchQuery ? (
                        <>
                          <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p className="text-lg">No drawings found</p>
                          <p>Try adjusting your search terms</p>
                        </>
                      ) : (
                        <>
                          <Plus className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p className="text-lg">No drawings yet</p>
                          <p>Upload your first drawing to get started</p>
                        </>
                      )}
                    </div>
                  </div>
                ) : viewMode === 'grid' ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredDrawings.map((drawing) => (
                      <div
                        key={drawing.drawingId}
                        className={`relative group cursor-pointer border-2 rounded-md overflow-hidden transition-colors ${
                          selectedDrawings.includes(drawing.drawingId)
                            ? 'border-primary bg-primary/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => toggleDrawingSelection(drawing.drawingId)}
                      >
                        <div className="aspect-square">
                          <img
                            src={drawing.storageURL}
                            alt={drawing.fileName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="p-3">
                          <p className="font-medium truncate">{drawing.fileName}</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {drawing.tags.slice(0, 2).map((tag, index) => (
                              <span
                                key={index}
                                className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                              >
                                {tag}
                              </span>
                            ))}
                            {drawing.tags.length > 2 && (
                              <span className="text-xs text-gray-500">
                                +{drawing.tags.length - 2}
                              </span>
                            )}
                          </div>
                        </div>

                        {selectedDrawings.includes(drawing.drawingId) && (
                          <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">✓</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <SortableList
                    items={filteredDrawings}
                    variant="drawings"
                    onReorder={(reorderedItems) => {
                      // In a real app, you'd update the order in the store
                      console.log('Reordered:', reorderedItems)
                    }}
                    onRemove={deleteDrawing}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}