import React, { useState, useCallback } from 'react'
import { X, Plus } from 'lucide-react'

export function TagInput({ tags = [], onChange, placeholder = "Add tags...", size = 'default' }) {
  const [inputValue, setInputValue] = useState('')

  const addTag = useCallback(() => {
    if (inputValue.trim() && !tags.includes(inputValue.trim())) {
      onChange([...tags, inputValue.trim()])
      setInputValue('')
    }
  }, [inputValue, tags, onChange])

  const removeTag = useCallback((tagToRemove) => {
    onChange(tags.filter(tag => tag !== tagToRemove))
  }, [tags, onChange])

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addTag()
    }
  }

  const inputClasses = size === 'sm' 
    ? 'text-xs px-2 py-1' 
    : 'text-sm px-3 py-2'

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 mb-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded text-xs"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="hover:text-red-500"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
      
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className={`flex-1 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${inputClasses}`}
        />
        <button
          type="button"
          onClick={addTag}
          disabled={!inputValue.trim()}
          className="bg-primary text-white px-3 py-1 rounded hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}