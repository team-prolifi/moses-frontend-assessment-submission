'use client'

import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { EntitlementMode } from '@/types/entitlement.types'
import { Info } from 'lucide-react'

interface EntitlementSummaryDisplayProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  config: any
  onEdit: () => void
}

export default function EntitlementSummaryDisplay({ config, onEdit }: EntitlementSummaryDisplayProps) {
  const renderFixedModeSummary = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Entitlement Mode</span>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Fixed</Badge>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Included Entitlement</span>
        <span className="text-sm font-medium">{config.includedEntitlementDisplay || '30 GB/Month'}</span>
      </div>

      {config.canExpire && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Entitlement Validity</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">
              {config.validityDisplay || 'Unlimited'}
            </span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}
    </div>
  )

  const renderVariableModeSummary = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Entitlement Mode</span>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Variable</Badge>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Included Entitlement</span>
        <span className="text-sm font-medium">{config.includedEntitlementDisplay || '30 GB/Month'}</span>
      </div>

      <div className="space-y-2">
        <span className="text-sm text-gray-600">Purchasable additional Entitlement</span>
        
        {/* Range Display */}
        {config.additionalRangeMin && config.additionalRangeMax && (
          <div className="text-sm font-medium">
            +{config.additionalRangeMin} - {config.additionalRangeMax}B
          </div>
        )}

        {/* Quantity Options Display */}
        {config.additionalOptionsDisplay && config.additionalOptionsDisplay.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {config.additionalOptionsDisplay.map((option: string, index: number) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 bg-gray-100 rounded-full text-xs font-medium"
              >
                {option}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Purchase Pricing scheme for additional entitlement</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{config.pricingSchemeDisplay || 'Pricing Scheme Name'}</span>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {config.canExpire && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Entitlement Validity</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">
              {config.validityDisplay || 'Customer Subscription Period'}
            </span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}
    </div>
  )

  const renderPayAsYouGoSummary = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Entitlement Mode</span>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Pay as you go</Badge>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {config.payWithCredit ? (
        <>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Purchase Pricing scheme</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{config.creditSchemeDisplay || 'Prepaid Credit Name'}</span>
              <Info className="h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Prepaid Credit Name</span>
            <span className="text-sm font-medium">
              {config.creditUnits || 'X'} GB = {config.usageUnits || 'Y'} Credit Units
            </span>
          </div>
        </>
      ) : (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Purchase Pricing scheme</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{config.pricingSchemeDisplay || 'Pricing Scheme Name'}</span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Billing Frequency</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">
            {config.billingFrequencyDisplay || 'Weekly'}
          </span>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Progressive Billing Milestones */}
      {config.milestones && config.milestones.length > 0 && (
        <div className="space-y-2">
          <span className="text-sm text-gray-600">Consumption Milestones for billing</span>
          <div className="flex flex-wrap gap-2">
            {config.milestones.map((milestone: number, index: number) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 bg-gray-100 rounded-full text-xs font-medium"
              >
                +{milestone} Reports
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Minimum Committed Quantity */}
      {config.hasMinCommitted && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Minimum committed Quantity</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{config.minCommittedQty || '0'} Reports</span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}

      {/* Maximum Allowable Quantity */}
      {config.hasMaxAllowable && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Maximum Allowable Purchase Quantity</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{config.maxAllowableQty || 'Unlimited'}</span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}
    </div>
  )

  return (
    <div className="space-y-4">
      {/* Summary Display based on mode */}
      {config.entitlementMode === EntitlementMode.FIXED && renderFixedModeSummary()}
      {config.entitlementMode === EntitlementMode.VARIABLE && renderVariableModeSummary()}
      {config.entitlementMode === EntitlementMode.PAY_AS_YOU_GO && renderPayAsYouGoSummary()}

      {/* Edit Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={onEdit}
        className="w-full"
      >
        Edit Entitlements
      </Button>
    </div>
  )
}