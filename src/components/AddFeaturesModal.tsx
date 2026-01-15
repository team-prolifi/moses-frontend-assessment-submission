'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog'
import { Button } from './ui/button'
import { Checkbox } from './ui/checkbox'
import { Feature } from '@/types/entitlement.types'
import { FEATURES } from '@/data/dummy-data'
import { X } from 'lucide-react'
import { FeatureBadge } from './FeatureBadge'

interface AddFeaturesModalProps {
  open: boolean
  onClose: () => void
  onAdd: (features: Feature[]) => void
  existingFeatureIds: string[]
}

export default function AddFeaturesModal({
  open,
  onClose,
  onAdd,
  existingFeatureIds,
}: AddFeaturesModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  // Filter out already added features
  const availableFeatures = FEATURES.filter(
    f => !existingFeatureIds.includes(f.id)
  )

  const handleToggle = (featureId: string) => {
    setSelectedIds(prev =>
      prev.includes(featureId)
        ? prev.filter(id => id !== featureId)
        : [...prev, featureId]
    )
  }

  const handleAdd = () => {
    const selectedFeatures = FEATURES.filter(f => selectedIds.includes(f.id))
    onAdd(selectedFeatures)
    setSelectedIds([])
  }

  const handleCancel = () => {
    setSelectedIds([])
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">
            Select Features to add to this Plan
          </DialogTitle>
          <button
            onClick={handleCancel}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </DialogHeader>

        <div className="py-4">
          {/* Filter Section - Placeholder */}
          <div className="mb-4">
            <label className="text-sm text-gray-600 mb-2 block">
              Filter by Product Groups
            </label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm">
              <option>Select product group</option>
            </select>
          </div>

          {/* Features List getFeatureBadgeVariant(feature.type) */}
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {availableFeatures.length === 0 ? (
              <p className="text-center text-gray-500 text-sm py-8">
                All features have been added to this plan
              </p>
            ) : (
              availableFeatures.map((feature) => (
                <label
                  key={feature.id}
                  className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                >
                  <Checkbox
                    checked={selectedIds.includes(feature.id)}
                    onCheckedChange={() => handleToggle(feature.id)}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {feature.name}
                    </p>
                  </div>
                  <FeatureBadge type={feature.type} />
                </label>
              ))
            )}
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            onClick={handleAdd}
            disabled={selectedIds.length === 0}
          >
            Add to Package
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}