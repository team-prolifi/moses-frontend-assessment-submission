'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { ChevronRight, Check } from 'lucide-react'
import FeatureListPanel from './FeatureListPanel'
import EntitlementConfigPanel from './EntitlementConfigPanel'
import AddFeaturesModal from './AddFeaturesModal'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog'
import { Feature } from '@/types/entitlement.types'

export default function EntitlementAllocator() {
  const [selectedFeatures, setSelectedFeatures] = useState<Feature[]>([])
  const [activeFeature, setActiveFeature] = useState<Feature | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [configuredFeatures, setConfiguredFeatures] = useState<Set<string>>(new Set())

  const handleAddFeatures = (features: Feature[]) => {
    setSelectedFeatures(prev => {
      const newFeatures = features.filter(
        f => !prev.find(existing => existing.id === f.id)
      )
      const updated = [...prev, ...newFeatures]
      
      // Auto-select first feature if none selected
      if (!activeFeature && updated.length > 0) {
        setActiveFeature(updated[0])
      }
      
      return updated
    })
    setShowAddModal(false)
  }

  const handleRemoveFeature = (featureId: string) => {
    setSelectedFeatures(prev => prev.filter(f => f.id !== featureId))
    setConfiguredFeatures(prev => {
      const newSet = new Set(prev)
      newSet.delete(featureId)
      return newSet
    })
    if (activeFeature?.id === featureId) {
      setActiveFeature(null)
    }
  }

  const handleSelectFeature = (feature: Feature) => {
    setActiveFeature(feature)
  }

  const handleFeatureConfigured = (featureId: string) => {
    setConfiguredFeatures(prev => new Set([...prev, featureId]))
  }

  const handleContinue = () => {
    if (!activeFeature) return
    
    // Mark current feature as configured
    handleFeatureConfigured(activeFeature.id)
    
    // Check if all features will be configured after this
    const willBeComplete = selectedFeatures.every(f => 
      f.id === activeFeature.id || configuredFeatures.has(f.id)
    )
    
    if (willBeComplete) {
      // All features configured - show success modal!
      setShowSuccessModal(true)
      return
    }
    
    // Find next unconfigured feature
    const currentIndex = selectedFeatures.findIndex(f => f.id === activeFeature.id)
    
    // Look for next unconfigured feature
    for (let i = currentIndex + 1; i < selectedFeatures.length; i++) {
      if (!configuredFeatures.has(selectedFeatures[i].id)) {
        setActiveFeature(selectedFeatures[i])
        return
      }
    }
    
    // If no next feature found, check from beginning
    for (let i = 0; i < currentIndex; i++) {
      if (!configuredFeatures.has(selectedFeatures[i].id)) {
        setActiveFeature(selectedFeatures[i])
        return
      }
    }
  }

  const isCurrentFeatureConfigured = activeFeature 
    ? configuredFeatures.has(activeFeature.id)
    : false

  const allFeaturesConfigured = selectedFeatures.length > 0 && 
    selectedFeatures.every(f => configuredFeatures.has(f.id))

  const configProgress = selectedFeatures.length > 0
    ? `${configuredFeatures.size} of ${selectedFeatures.length} configured`
    : 'No features added'

  return (
    <div className="flex flex-col h-screen">
      <div className="flex flex-1 bg-white  overflow-hidden">
        {/* Left Sidebar - Dark */}
        <div className="w-72 bg-gray-900 text-white p-6 flex flex-col">
          <div className="mb-8">
            <p className="text-gray-400 text-sm mb-2">Plan Name</p>
            <h2 className="text-xl font-semibold">Basic Plan</h2>
          </div>

          <div className="mb-6">
            <h3 className="text-orange-500 text-lg font-semibold mb-2">
              Set up your Plan
            </h3>
            <p className="text-gray-400 text-sm">
              Please provide all the information below.
            </p>
          </div>

          {/* Progress Indicator */}
          {selectedFeatures.length > 0 && (
            <div className="mt-auto p-4 bg-gray-800 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Configuration Progress</p>
              <p className="text-white font-medium">{configProgress}</p>
              <div className="mt-2 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-orange-500 transition-all duration-300"
                  style={{ 
                    width: `${(configuredFeatures.size / selectedFeatures.length) * 100}%` 
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Middle Panel - Feature List */}
        <FeatureListPanel
          features={selectedFeatures}
          activeFeature={activeFeature}
          onSelectFeature={handleSelectFeature}
          onRemoveFeature={handleRemoveFeature}
          onAddFeatures={() => setShowAddModal(true)}
          configuredFeatures={configuredFeatures}
        />

        {/* Right Panel - Configuration with Bottom Navigation */}
        <div className="flex-1 flex flex-col">
          {/* Configuration Content */}
          <div className="flex-1 overflow-hidden">
            <EntitlementConfigPanel
              feature={activeFeature}
              onConfigured={handleFeatureConfigured}
            />
          </div>

          {/* Bottom Navigation - Inside Right Panel */}
          <div className="bg-white border-t border-gray-200 px-6 py-4 flex justify-between items-center">
            <Button variant="outline">
              Back
            </Button>
            <div className="flex items-center gap-3">
              {!allFeaturesConfigured && activeFeature && !isCurrentFeatureConfigured && (
                <span className="text-sm text-orange-600">
                  Configure {activeFeature.name} to continue
                </span>
              )}
              {allFeaturesConfigured && (
                <span className="text-sm text-green-600 font-medium">
                  ✓ All features configured!
                </span>
              )}
              <Button 
                onClick={handleContinue}
                disabled={!isCurrentFeatureConfigured || selectedFeatures.length === 0}
              >
                {allFeaturesConfigured ? 'Complete' : 'Continue'}
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Add Features Modal */}
        <AddFeaturesModal
          open={showAddModal}
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddFeatures}
          existingFeatureIds={selectedFeatures.map(f => f.id)}
        />

        {/* Success Modal */}
        <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-green-100 rounded-full">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <DialogTitle className="text-center text-xl">
                Configuration Complete!
              </DialogTitle>
            </DialogHeader>
            <div className="text-center py-4">
              <p className="text-gray-600">
                You have successfully saved the entitlement configuration for all features in your plan.
              </p>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-900">
                  {selectedFeatures.length} {selectedFeatures.length === 1 ? 'feature' : 'features'} configured
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button 
                onClick={() => setShowSuccessModal(false)}
                className="w-full"
              >
                Done
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}