import React from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable'
import {
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Play, X } from 'lucide-react'

function SortableItem({ id, children, variant }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  if (variant === 'drawings') {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-surface rounded-md p-3 border border-gray-200 hover:border-primary transition-colors"
      >
        <div className="flex items-center gap-3">
          <button
            className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="h-4 w-4" />
          </button>
          {children}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="relative group"
      {...attributes}
      {...listeners}
    >
      {children}
      <div className="absolute top-2 left-2 bg-black/50 rounded p-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing">
        <GripVertical className="h-4 w-4 text-white" />
      </div>
    </div>
  )
}

export function SortableList({ 
  items, 
  onReorder, 
  variant = 'drawings',
  onRemove,
  onPreview 
}) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  function handleDragEnd(event) {
    const { active, over } = event

    if (active.id !== over?.id) {
      const oldIndex = items.findIndex(item => 
        (typeof item === 'object' ? item.drawingId || item.id : item) === active.id
      )
      const newIndex = items.findIndex(item => 
        (typeof item === 'object' ? item.drawingId || item.id : item) === over.id
      )

      onReorder(arrayMove(items, oldIndex, newIndex))
    }
  }

  const getItemId = (item) => {
    if (typeof item === 'object') {
      return item.drawingId || item.id
    }
    return item
  }

  const strategy = variant === 'projectItems' 
    ? horizontalListSortingStrategy 
    : verticalListSortingStrategy

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items.map(getItemId)}
        strategy={strategy}
      >
        <div className={
          variant === 'projectItems'
            ? 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4'
            : 'space-y-3'
        }>
          {items.map((item) => {
            const itemId = getItemId(item)
            
            if (variant === 'drawings') {
              return (
                <SortableItem key={itemId} id={itemId} variant={variant}>
                  <img
                    src={item.storageURL}
                    alt={item.fileName}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{item.fileName}</p>
                    <p className="text-sm text-gray-500">
                      {item.tags.join(', ') || 'No tags'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {onPreview && (
                      <button
                        onClick={() => onPreview(item)}
                        className="text-primary hover:text-primary/80"
                      >
                        <Play className="h-4 w-4" />
                      </button>
                    )}
                    {onRemove && (
                      <button
                        onClick={() => onRemove(item.drawingId)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </SortableItem>
              )
            }

            if (variant === 'projectItems') {
              return (
                <SortableItem key={itemId} id={itemId} variant={variant}>
                  <div className="relative aspect-square rounded-md overflow-hidden bg-gray-100">
                    <img
                      src={item.storageURL}
                      alt={item.fileName}
                      className="w-full h-full object-cover"
                    />
                    {onRemove && (
                      <button
                        onClick={() => onRemove(itemId)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2 truncate">
                      {item.fileName}
                    </div>
                  </div>
                </SortableItem>
              )
            }

            return null
          })}
        </div>
      </SortableContext>
    </DndContext>
  )
}