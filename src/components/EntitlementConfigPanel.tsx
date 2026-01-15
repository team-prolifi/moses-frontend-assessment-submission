/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { Feature, FeatureType } from '@/types/entitlement.types'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Settings, Plus, Info, Database } from 'lucide-react'
import { useState } from 'react'
import SetEntitlementsModal from './SetEntitlementsModal'
import EntitlementSummaryDisplay from './EntitlementSummaryDisplay'
import SetExtensionRuleModal from './SetExtensionRuleModal'
import ExtensionRuleSummaryDisplay from './ExtensionRuleSummaryDisplay'
import { PRICING_SCHEMES } from '@/data/dummy-data'

interface EntitlementConfigPanelProps {
  feature: Feature | null
  onConfigured?: (featureId: string) => void
}

const getFeatureTypeName = (type: FeatureType): string => {
  switch (type) {
    case FeatureType.BOOLEAN:
      return 'Boolean'
    case FeatureType.METERED_ALLOWANCE:
      return 'Metered Allowance'
    case FeatureType.METERED_CONSUMPTION:
      return 'Metered Consumption'
    case FeatureType.PREPAID_CREDIT:
      return 'Pre-paid Credit'
    default:
      return type
  }
}

export default function EntitlementConfigPanel({ feature, onConfigured }: EntitlementConfigPanelProps) {
  const [showEntitlements, setShowEntitlements] = useState(true)
  const [showExhaustion, setShowExhaustion] = useState(true)
  const [showEntitlementsModal, setShowEntitlementsModal] = useState(false)
  const [showExtensionModal, setShowExtensionModal] = useState(false)
  const [entitlementConfig, setEntitlementConfig] = useState<any>(null)
  const [extensionConfig, setExtensionConfig] = useState<any>(null)
  const [currentFeatureId, setCurrentFeatureId] = useState<string | null>(null)

  // Reset config when feature changes
  if (feature && feature.id !== currentFeatureId) {
    setCurrentFeatureId(feature.id)
    setEntitlementConfig(null)
    setExtensionConfig(null)
  }

  const handleSaveEntitlements = (data: any) => {
    // Prepare display-friendly data
    const displayData = {
      ...data,
      // Format display values
      includedEntitlementDisplay: formatEntitlementDisplay(data, feature),
      pricingSchemeDisplay: data.pricingScheme 
        ? PRICING_SCHEMES.find(p => p.id === data.pricingScheme)?.name 
        : 'Pricing Scheme Name',
      validityDisplay: formatValidityDisplay(data),
      billingFrequencyDisplay: formatBillingFrequency(data.billingFrequency),
      additionalOptionsDisplay: formatAdditionalOptions(data, feature),
      creditSchemeDisplay: 'Prepaid Credit Name', // Would lookup from CREDITS
    }
    
    setEntitlementConfig(displayData)
    console.log('Saved entitlement config:', displayData)
    
    // Notify parent that this feature is configured
    if (feature && onConfigured) {
      onConfigured(feature.id)
    }
  }

  const handleSaveExtension = (data: any) => {
    // Prepare display-friendly data
    const displayData = {
      ...data,
      pricingSchemeDisplay: data.pricingScheme 
        ? PRICING_SCHEMES.find(p => p.id === data.pricingScheme)?.name 
        : 'Pricing Scheme Name',
      addonPricingDisplay: data.addonPricing
        ? PRICING_SCHEMES.find(p => p.id === data.addonPricing)?.name
        : 'Pricing Scheme Name',
      autoExtendQuantityDisplay: formatAutoExtendQuantity(data, feature),
      extensionOptionsDisplay: formatExtensionOptions(data, feature),
      billingTimingDisplay: formatBillingTiming(data.billingTiming),
      validityDisplay: formatValidityDisplay(data),
      billingFrequencyDisplay: formatBillingFrequency(data.billingFrequency),
    }
    
    setExtensionConfig(displayData)
    console.log('Saved extension config:', displayData)
  }

  const formatAutoExtendQuantity = (data: any, feature: Feature | null) => {
    if (!feature || !data.autoExtendQuantity) return ''
    
    if (feature.packaging?.quantityBlocks) {
      const block = feature.packaging.quantityBlocks.find(b => b.id === data.autoExtendQuantity)
      return block ? block.label : ''
    }
    
    return data.autoExtendQuantity
  }

  const formatExtensionOptions = (data: any, feature: Feature | null) => {
    if (!feature || !data.extensionOptions) return []
    
    if (feature.packaging?.quantityBlocks) {
      return data.extensionOptions.map((optId: string) => {
        const block = feature.packaging?.quantityBlocks?.find(b => b.id === optId)
        return block ? `+${block.label}` : optId
      })
    }
    
    return []
  }

  const formatBillingTiming = (timing: string) => {
    const map: Record<string, string> = {
      before_extension: 'Before Entitlement extension',
      during_extension: 'During Entitlement extension',
      after_extension: 'After Entitlement extension',
    }
    return map[timing] || 'Before Entitlement extension'
  }

  const formatEntitlementDisplay = (data: any, feature: Feature | null) => {
    if (!feature) return ''
    
    if (data.selectedQuantity && feature.packaging?.quantityBlocks) {
      const block = feature.packaging.quantityBlocks.find(b => b.id === data.selectedQuantity)
      return block ? block.label : ''
    }
    
    if (data.rangeValue) {
      return `${data.rangeValue} ${feature.packaging?.valueRange?.unit || ''}`
    }
    
    if (data.includedQuantity && feature.packaging?.quantityBlocks) {
      const block = feature.packaging.quantityBlocks.find(b => b.id === data.includedQuantity)
      return block ? block.label : ''
    }
    
    if (data.includedQuantity) {
      return `${data.includedQuantity} ${feature.packaging?.valueRange?.unit || ''}`
    }
    
    return '30 GB/Month'
  }

  const formatValidityDisplay = (data: any) => {
    if (!data.canExpire) return 'Unlimited'
    
    if (data.validityType === 'subscription') {
      return 'Customer Subscription Period'
    }
    
    if (data.validityType === 'specify' && data.validityPeriodValue) {
      const unitMap: Record<string, string> = {
        days: 'Day(s)',
        weeks: 'Week(s)', 
        months: 'Month(s)',
        years: 'Year(s)'
      }
      return `${data.validityPeriodValue} ${unitMap[data.validityPeriodUnit] || 'Week(s)'}`
    }
    
    return 'Unlimited'
  }

  const formatBillingFrequency = (frequency: string) => {
    const map: Record<string, string> = {
      progressive: 'Progressive',
      recurring: 'Weekly',
      'progressive-recurring': 'Progressive-Recurring',
      'next-cycle': 'Next Billing Cycle'
    }
    return map[frequency] || 'Weekly'
  }

  const formatAdditionalOptions = (data: any, feature: Feature | null) => {
    if (!feature || !data.additionalOptions) return []
    
    if (feature.packaging?.quantityBlocks) {
      return data.additionalOptions.map((optId: string) => {
        const block = feature.packaging?.quantityBlocks?.find(b => b.id === optId)
        return block ? `+${block.label}` : optId
      })
    }
    
    return []
  }

  if (!feature) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-100 mt-96 w-2xl mx-auto rounded-2xl">
        <div className="text-center text-gray-500 max-w-md p-6">
          <p className="text-sm">
            Select a feature to view and configure access settings for subscribers to this plan
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="flex-1 flex flex-col bg-gray-50 h-full">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between mb-0">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
              {feature.name} Entitlement Settings
            </h2>
            <p className="text-sm text-gray-600 mb-0">
            Set how much of this feature will be available to subscribers of this plan in [Country name]
          </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={'outline'} className='py-2 rounded-full bg-gray-200'>
                <Database className="h-4 w-4 mr-2" />
                {getFeatureTypeName(feature.type)}
                <Info className="h-6 w-6 text-gray-400 ml-2" />
              </Badge>
            </div>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Entitlements Section */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Entitlements</h3>
              <button
                onClick={() => setShowEntitlements(!showEntitlements)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <Settings className="h-4 w-4 text-orange-500" />
              </button>
            </div>

            {showEntitlements ? (
              <div className="p-6">
                {!entitlementConfig ? (
                  /* Empty State */
                  <div className="text-center py-8">
                    <p className="text-gray-500 mb-4">Set entitlements for this feature</p>
                    <Button
                      variant="ghost"
                      className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                      onClick={() => setShowEntitlementsModal(true)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Set Entitlements
                    </Button>
                  </div>
                ) : (
                  /* Configured State - Show Summary */
                  <EntitlementSummaryDisplay
                    config={entitlementConfig}
                    onEdit={() => setShowEntitlementsModal(true)}
                  />
                )}
              </div>
            ) : (
              <div className="p-4 text-sm text-gray-500">
                Click settings icon to expand
              </div>
            )}
          </div>

          {/* Entitlement Exhaustion Rule Section */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Entitlement Exhaustion Rule</h3>
              <button
                onClick={() => setShowExhaustion(!showExhaustion)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <Settings className="h-4 w-4 text-orange-500" />
              </button>
            </div>

            {showExhaustion ? (
              <div className="p-6">
                {!extensionConfig ? (
                  /* Empty State */
                  <div className="bg-gray-50 rounded-lg p-6 text-center">
                    <p className="text-gray-500 text-sm mb-4">
                      Set subscriber options when allocated entitlement usage is exhausted for [Recurring Period] Subscribers
                    </p>
                    <Button
                      variant="ghost"
                      className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                      disabled={!entitlementConfig}
                      onClick={() => setShowExtensionModal(true)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Set Entitlements Exhaustion Rule
                    </Button>
                  </div>
                ) : (
                  /* Configured State - Show Summary */
                  <ExtensionRuleSummaryDisplay
                    config={extensionConfig}
                    onEdit={() => setShowExtensionModal(true)}
                  />
                )}
              </div>
            ) : (
              <div className="p-4 text-sm text-gray-500">
                Click settings icon to expand
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Entitlements Modal */}
      <SetEntitlementsModal
        open={showEntitlementsModal}
        onClose={() => setShowEntitlementsModal(false)}
        feature={feature}
        onSave={handleSaveEntitlements}
      />

      {/* Extension Rule Modal */}
      <SetExtensionRuleModal
        open={showExtensionModal}
        onClose={() => setShowExtensionModal(false)}
        feature={feature}
        entitlementConfig={entitlementConfig}
        onSave={handleSaveExtension}
      />
    </>
  )
}

