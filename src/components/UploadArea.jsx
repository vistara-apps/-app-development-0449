import React, { useCallback, useState } from 'react'
import { Upload, X, Tag } from 'lucide-react'
import { useDrawingStore } from '../stores/drawingStore'
import { TagInput } from './TagInput'

export function UploadArea({ variant = 'default' }) {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [currentTags, setCurrentTags] = useState([])
  const addDrawings = useDrawingStore(state => state.addDrawings)

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = Array.from(e.dataTransfer.files).filter(file =>
      file.type.startsWith('image/')
    )
    
    processFiles(files)
  }, [])

  const handleFileInput = useCallback((e) => {
    const files = Array.from(e.target.files)
    processFiles(files)
  }, [])

  const processFiles = (files) => {
    const newFiles = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name,
      tags: [...currentTags]
    }))
    
    setUploadedFiles(prev => [...prev, ...newFiles])
  }

  const removeFile = (index) => {
    setUploadedFiles(prev => {
      const newFiles = [...prev]
      URL.revokeObjectURL(newFiles[index].preview)
      newFiles.splice(index, 1)
      return newFiles
    })
  }

  const updateFileTags = (index, tags) => {
    setUploadedFiles(prev =>
      prev.map((file, i) => i === index ? { ...file, tags } : file)
    )
  }

  const handleSave = () => {
    const drawings = uploadedFiles.map(fileData => ({
      drawingId: Date.now().toString() + Math.random(),
      userId: 'demo-user',
      fileName: fileData.name,
      tags: fileData.tags,
      storageURL: fileData.preview,
      createdAt: new Date().toISOString()
    }))
    
    addDrawings(drawings)
    setUploadedFiles([])
    setCurrentTags([])
  }

  const dragProps = {
    onDragOver: (e) => {
      e.preventDefault()
      setIsDragging(true)
    },
    onDragLeave: () => setIsDragging(false),
    onDrop: handleDrop
  }

  if (variant === 'dragAndDrop') {
    return (
      <div className="w-full">
        <div
          {...dragProps}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging
              ? 'border-primary bg-primary/5'
              : 'border-gray-300 hover:border-primary'
          }`}
        >
          <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="text-lg font-medium text-gray-900 mb-2">
            Drop your drawings here
          </p>
          <p className="text-gray-500 mb-4">
            or click to browse files
          </p>
          
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="btn-primary inline-block">
            Choose Files
          </label>
        </div>

        {uploadedFiles.length > 0 && (
          <div className="mt-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add tags to all uploaded files:
              </label>
              <TagInput
                tags={currentTags}
                onChange={setCurrentTags}
                placeholder="Add tags..."
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {uploadedFiles.map((fileData, index) => (
                <div key={index} className="relative group">
                  <img
                    src={fileData.preview}
                    alt={fileData.name}
                    className="w-full h-32 object-cover rounded-md"
                  />
                  <button
                    onClick={() => removeFile(index)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="mt-2">
                    <p className="text-sm truncate">{fileData.name}</p>
                    <TagInput
                      tags={fileData.tags}
                      onChange={(tags) => updateFileTags(index, tags)}
                      placeholder="Tags..."
                      size="sm"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button onClick={handleSave} className="btn-primary">
              Save {uploadedFiles.length} Drawing{uploadedFiles.length !== 1 ? 's' : ''}
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Quick Upload</h3>
      <div {...dragProps} className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
        <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
        <p className="text-gray-600">Drop files here or click to upload</p>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
          id="quick-upload"
        />
        <label htmlFor="quick-upload" className="btn-secondary mt-2 inline-block">
          Browse
        </label>
      </div>
    </div>
  )
}