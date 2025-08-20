import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, Square, Download, Settings } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const animationTemplates = {
  slideIn: {
    duration: 0.5,
    variants: {
      enter: { x: 100, opacity: 0 },
      center: { x: 0, opacity: 1 },
      exit: { x: -100, opacity: 0 }
    }
  },
  fadeIn: {
    duration: 0.8,
    variants: {
      enter: { opacity: 0, scale: 0.8 },
      center: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 1.1 }
    }
  },
  bounce: {
    duration: 0.6,
    variants: {
      enter: { y: 50, opacity: 0, scale: 0.8 },
      center: { y: 0, opacity: 1, scale: 1 },
      exit: { y: -50, opacity: 0, scale: 0.8 }
    }
  },
  zoom: {
    duration: 0.7,
    variants: {
      enter: { scale: 0, opacity: 0, rotate: -180 },
      center: { scale: 1, opacity: 1, rotate: 0 },
      exit: { scale: 0, opacity: 0, rotate: 180 }
    }
  }
}

export function AnimationPreview({ 
  drawings = [], 
  animationSettings = { template: 'slideIn', speed: 1, loop: true },
  onSettingsChange
}) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showSettings, setShowSettings] = useState(false)
  const intervalRef = useRef(null)

  const template = animationTemplates[animationSettings.template] || animationTemplates.slideIn
  const frameDuration = (template.duration / animationSettings.speed) * 1000

  useEffect(() => {
    if (isPlaying && drawings.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex(prev => {
          const next = prev + 1
          if (next >= drawings.length) {
            if (animationSettings.loop) {
              return 0
            } else {
              setIsPlaying(false)
              return prev
            }
          }
          return next
        })
      }, frameDuration)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isPlaying, drawings.length, frameDuration, animationSettings.loop])

  const handlePlay = () => setIsPlaying(true)
  const handlePause = () => setIsPlaying(false)
  const handleStop = () => {
    setIsPlaying(false)
    setCurrentIndex(0)
  }

  const handleExport = async () => {
    // Simplified export - in real implementation would generate actual video/GIF
    const link = document.createElement('a')
    link.href = drawings[0]?.storageURL || ''
    link.download = 'animation-preview.png'
    link.click()
  }

  if (drawings.length === 0) {
    return (
      <div className="bg-surface rounded-lg p-8 text-center">
        <p className="text-gray-500">Add drawings to preview animation</p>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg overflow-hidden shadow-card">
      <div className="h-64 bg-gray-100 relative overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={drawings[currentIndex]?.storageURL}
            alt={drawings[currentIndex]?.fileName}
            className="max-w-full max-h-full object-contain"
            variants={template.variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: template.duration / animationSettings.speed }}
          />
        </AnimatePresence>
        
        <div className="absolute bottom-4 left-4 text-sm bg-black/70 text-white px-2 py-1 rounded">
          {currentIndex + 1} / {drawings.length}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {!isPlaying ? (
              <button onClick={handlePlay} className="btn-primary">
                <Play className="h-4 w-4" />
              </button>
            ) : (
              <button onClick={handlePause} className="btn-secondary">
                <Pause className="h-4 w-4" />
              </button>
            )}
            
            <button onClick={handleStop} className="btn-secondary">
              <Square className="h-4 w-4" />
            </button>

            <button 
              onClick={() => setShowSettings(!showSettings)}
              className={`btn-secondary ${showSettings ? 'bg-primary text-white' : ''}`}
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>

          <button onClick={handleExport} className="btn-primary flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>

        {showSettings && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-md">
            <div>
              <label className="block text-sm font-medium mb-2">Animation Template</label>
              <select
                value={animationSettings.template}
                onChange={(e) => onSettingsChange({ 
                  ...animationSettings, 
                  template: e.target.value 
                })}
                className="input"
              >
                <option value="slideIn">Slide In</option>
                <option value="fadeIn">Fade In</option>
                <option value="bounce">Bounce</option>
                <option value="zoom">Zoom</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Speed: {animationSettings.speed}x
              </label>
              <input
                type="range"
                min="0.25"
                max="3"
                step="0.25"
                value={animationSettings.speed}
                onChange={(e) => onSettingsChange({ 
                  ...animationSettings, 
                  speed: parseFloat(e.target.value) 
                })}
                className="w-full"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={animationSettings.loop}
                onChange={(e) => onSettingsChange({ 
                  ...animationSettings, 
                  loop: e.target.checked 
                })}
                id="loop-checkbox"
              />
              <label htmlFor="loop-checkbox" className="text-sm">Loop animation</label>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}