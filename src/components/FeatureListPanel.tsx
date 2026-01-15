'use client'

import { Feature, FeatureType } from '@/types/entitlement.types'
import { Button } from './ui/button'
import { Plus, MoreVertical, Database, Hourglass, Zap, CreditCard } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'

interface FeatureListPanelProps {
  features: Feature[]
  activeFeature: Feature | null
  onSelectFeature: (feature: Feature) => void
  onRemoveFeature: (featureId: string) => void
  onAddFeatures: () => void
  configuredFeatures: Set<string>
}

const getFeatureIcon = (type: FeatureType) => {
  switch (type) {
    case FeatureType.METERED_ALLOWANCE:
      return <Database className="h-4 w-4" />
    case FeatureType.METERED_CONSUMPTION:
      return <Hourglass className="h-4 w-4" />
    case FeatureType.PREPAID_CREDIT:
      return <CreditCard className="h-4 w-4" />
    case FeatureType.BOOLEAN:
      return <Zap className="h-4 w-4" />
    default:
      return <Database className="h-4 w-4" />
  }
}

export default function FeatureListPanel({
  features,
  activeFeature,
  onSelectFeature,
  onRemoveFeature,
  onAddFeatures,
  configuredFeatures,
}: FeatureListPanelProps) {
  return (
    <div className="w-96 border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Plan Features</h2>
          <Button
            variant="ghost"
            size="sm"
            className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
            onClick={onAddFeatures}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Features
          </Button>
        </div>
        <p className="text-sm text-gray-600">
          View all features under this plan and configure plan entitlement for each feature. 
          You can also add new features to this plan.
        </p>
      </div>

      {/* Add New Feature Button */}
      <div className="p-4 border-b border-gray-200">
        <Button
          variant="ghost"
          className="w-full justify-start text-orange-600 hover:text-orange-700 hover:bg-orange-50"
          onClick={onAddFeatures}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Feature
        </Button>
      </div>

      {/* Feature List */}
      <div className="flex-1 overflow-y-auto">
        {features.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <p className="text-sm">No features added yet</p>
            <p className="text-xs mt-1">Click Add Features to get started</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {features.map((feature) => (
              <div
                key={feature.id}
                className={`p-4 flex items-center justify-between cursor-pointer transition-colors ${
                  activeFeature?.id === feature.id
                    ? 'bg-orange-50 border-l-4 border-orange-500'
                    : 'hover:bg-gray-50'
                }`}
                onClick={() => onSelectFeature(feature)}
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="text-gray-600">
                    {getFeatureIcon(feature.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {feature.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Status dot - red for not configured, green for configured */}
                    <div className={`w-2 h-2 rounded-full ${
                      configuredFeatures.has(feature.id) ? 'bg-green-500' : 'bg-red-500'
                    }`} />
                    
                    {/* Three dot menu */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <button className="p-1 hover:bg-gray-200 rounded">
                          <MoreVertical className="h-4 w-4 text-gray-400" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={(e) => {
                          e.stopPropagation()
                          onSelectFeature(feature)
                        }}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={(e) => {
                            e.stopPropagation()
                            onRemoveFeature(feature.id)
                          }}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}