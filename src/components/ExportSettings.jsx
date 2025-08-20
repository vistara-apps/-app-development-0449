import React, { useState } from 'react'
import { Download, Video, FileImage, Smartphone, Monitor, Share2 } from 'lucide-react'

const exportFormats = {
  mp4: { name: 'MP4 Video', icon: Video, description: 'Best for most platforms' },
  gif: { name: 'GIF Animation', icon: FileImage, description: 'Universal compatibility' }
}

const aspectRatios = {
  square: { name: '1:1 Square', ratio: '1:1', description: 'Instagram posts, profile videos' },
  vertical: { name: '9:16 Vertical', ratio: '9:16', description: 'Instagram Stories, TikTok' },
  horizontal: { name: '16:9 Horizontal', ratio: '16:9', description: 'YouTube, landscape videos' }
}

const platforms = {
  instagram: { name: 'Instagram', icon: Share2, color: 'bg-pink-500' },
  tiktok: { name: 'TikTok', icon: Smartphone, color: 'bg-black' },
  twitter: { name: 'Twitter', icon: Share2, color: 'bg-blue-500' },
  youtube: { name: 'YouTube', icon: Monitor, color: 'bg-red-500' }
}

export function ExportSettings({ 
  variant = 'default',
  onExport,
  isExporting = false 
}) {
  const [exportConfig, setExportConfig] = useState({
    format: 'mp4',
    aspectRatio: 'square',
    quality: 'high',
    platform: 'instagram'
  })

  const handleExport = () => {
    onExport(exportConfig)
  }

  if (variant === 'platformSpecific') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-lg font-semibold mb-4">Export for Social Media</h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-3">Choose Platform</label>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(platforms).map(([key, platform]) => (
                <button
                  key={key}
                  onClick={() => {
                    setExportConfig(prev => ({ 
                      ...prev, 
                      platform: key,
                      aspectRatio: key === 'tiktok' ? 'vertical' : key === 'youtube' ? 'horizontal' : 'square'
                    }))
                  }}
                  className={`flex items-center gap-3 p-3 rounded-md border-2 transition-colors ${
                    exportConfig.platform === key
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`w-8 h-8 rounded ${platform.color} flex items-center justify-center`}>
                    <platform.icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium">{platform.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">Aspect Ratio</label>
            <div className="space-y-2">
              {Object.entries(aspectRatios).map(([key, ratio]) => (
                <label key={key} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="aspectRatio"
                    value={key}
                    checked={exportConfig.aspectRatio === key}
                    onChange={(e) => setExportConfig(prev => ({ 
                      ...prev, 
                      aspectRatio: e.target.value 
                    }))}
                    className="text-primary focus:ring-primary"
                  />
                  <div>
                    <div className="font-medium">{ratio.name}</div>
                    <div className="text-sm text-gray-500">{ratio.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">Export Format</label>
            <div className="space-y-2">
              {Object.entries(exportFormats).map(([key, format]) => (
                <label key={key} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="format"
                    value={key}
                    checked={exportConfig.format === key}
                    onChange={(e) => setExportConfig(prev => ({ 
                      ...prev, 
                      format: e.target.value 
                    }))}
                    className="text-primary focus:ring-primary"
                  />
                  <format.icon className="h-5 w-5 text-gray-600" />
                  <div>
                    <div className="font-medium">{format.name}</div>
                    <div className="text-sm text-gray-500">{format.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Quality</label>
            <select
              value={exportConfig.quality}
              onChange={(e) => setExportConfig(prev => ({ 
                ...prev, 
                quality: e.target.value 
              }))}
              className="input"
            >
              <option value="high">High Quality (larger file)</option>
              <option value="medium">Medium Quality (balanced)</option>
              <option value="low">Low Quality (smaller file)</option>
            </select>
          </div>

          <button
            onClick={handleExport}
            disabled={isExporting}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <Download className="h-4 w-4" />
            {isExporting ? 'Exporting...' : `Export for ${platforms[exportConfig.platform].name}`}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card">
      <h4 className="font-medium mb-3">Quick Export</h4>
      <div className="space-y-3">
        <select
          value={exportConfig.format}
          onChange={(e) => setExportConfig(prev => ({ ...prev, format: e.target.value }))}
          className="input"
        >
          <option value="mp4">MP4 Video</option>
          <option value="gif">GIF Animation</option>
        </select>
        
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          <Download className="h-4 w-4" />
          {isExporting ? 'Exporting...' : 'Export'}
        </button>
      </div>
    </div>
  )
}