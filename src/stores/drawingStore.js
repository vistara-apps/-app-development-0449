import { create } from 'zustand'

export const useDrawingStore = create((set, get) => ({
  drawings: [],
  projects: [],
  
  addDrawings: (newDrawings) => set((state) => ({
    drawings: [...state.drawings, ...newDrawings]
  })),
  
  updateDrawingTags: (drawingId, tags) => set((state) => ({
    drawings: state.drawings.map(drawing =>
      drawing.drawingId === drawingId ? { ...drawing, tags } : drawing
    )
  })),
  
  createProject: (projectData) => set((state) => ({
    projects: [...state.projects, {
      projectId: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...projectData
    }]
  })),
  
  updateProject: (projectId, updates) => set((state) => ({
    projects: state.projects.map(project =>
      project.projectId === projectId ? { ...project, ...updates } : project
    )
  })),
  
  deleteDrawing: (drawingId) => set((state) => ({
    drawings: state.drawings.filter(drawing => drawing.drawingId !== drawingId)
  })),
  
  searchDrawings: (query) => {
    const { drawings } = get()
    if (!query) return drawings
    
    return drawings.filter(drawing =>
      drawing.fileName.toLowerCase().includes(query.toLowerCase()) ||
      drawing.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    )
  }
}))