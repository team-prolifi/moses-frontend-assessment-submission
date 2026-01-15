/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { Button } from './ui/button'
import { Info } from 'lucide-react'
import { ADDONS, PRICING_SCHEMES } from '@/data/dummy-data'

interface ExtensionRuleSummaryDisplayProps {
  config: any
  onEdit: () => void
}

export default function ExtensionRuleSummaryDisplay({ config, onEdit }: ExtensionRuleSummaryDisplayProps) {
  const renderUserExtendSummary = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Exhaustion rule</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">User can extend Entitlement</span>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Extension Options */}
      {config.extensionOptionsDisplay && config.extensionOptionsDisplay.length > 0 && (
        <div className="space-y-2">
          <span className="text-sm text-gray-600">Entitlement Extension options</span>
          <div className="flex flex-wrap gap-2">
            {config.extensionOptionsDisplay.map((option: string, index: number) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 bg-gray-100 rounded-full text-xs font-medium"
              >
                {option}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Range Display */}
      {config.extensionRangeMin && config.extensionRangeMax && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Entitlement Extension options</span>
          <span className="text-sm font-medium">
            +{config.extensionRangeMin} - {config.extensionRangeMax}
          </span>
        </div>
      )}

      {/* Purchase Pricing Scheme */}
      {config.pricingSchemeDisplay && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Purchase Pricing scheme for extended entitlement</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{config.pricingSchemeDisplay}</span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}

      {/* When to Bill user */}
      {config.billingTiming && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">When to Bill user</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{config.billingTimingDisplay || 'Before Entitlement Extension'}</span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}

      {/* Entitlement Validity */}
      {config.canExpire && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Entitlement Validity</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{config.validityDisplay || '3 Weeks'}</span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}

      {/* Maximum allowable Quantity */}
      {config.hasMaxAllowable && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Maximum allowable Quantity in period</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{config.maxAllowableQty || '2000'} Reports</span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}
    </div>
  )

  const renderAutoExtendSummary = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Exhaustion rule</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Auto extend Entitlement</span>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Auto-extend quantity */}
      {config.autoExtendQuantityDisplay && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Set Entitlement quantity to Auto-extend</span>
          <span className="text-sm font-medium">{config.autoExtendQuantityDisplay}</span>
        </div>
      )}

      {/* Payment Method */}
      {config.payWithCredit && (
        <>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Purchase Pricing scheme for extended entitlement</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Prepaid Credit</span>
              <Info className="h-4 w-4 text-gray-400" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Prepaid Credit Name</span>
            <span className="text-sm font-medium">
              {config.creditUnits || 'X'} Reports = {config.usageUnits || 'Y'} Credit Units
            </span>
          </div>
        </>
      )}

      {/* Entitlement Validity */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Entitlement Validity</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Unlimited</span>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Maximum allowable Quantity */}
      {config.hasMaxAllowable && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Maximum allowable Quantity in period</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{config.maxAllowableQty || '200'} Reports</span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}
    </div>
  )

  const renderBuyAddonSummary = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Exhaustion rule</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Buy Add-on</span>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Add-on Options */}
      {config.addonConfigs && config.addonConfigs.length > 0 && (
        <div className="space-y-2">
          <span className="text-sm text-gray-600">Add-on Options</span>
          {config.addonConfigs.map((addonConfig: any, index: number) => {
            const addon = ADDONS.find(a => a.id === addonConfig.addonId)
            const pricing = PRICING_SCHEMES.find(p => p.id === addonConfig.pricingScheme)
            return (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-sm">{addon?.name || 'Add-on'}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">{pricing?.name || 'Pricing Scheme Name'}</span>
                  <Info className="h-3 w-3 text-gray-400" />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )

  const renderAutoExtendWithAddonSummary = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Exhaustion rule</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Auto-Extend with Add-on</span>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {config.selectedAddon && (
        <>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Auto-extend Add-on</span>
            <span className="text-sm font-medium">
              {ADDONS.find(a => a.id === config.selectedAddon)?.name || 'Add-on Name'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Add-on Pricing</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{config.addonPricingDisplay || 'Pricing Scheme Name'}</span>
              <Info className="h-4 w-4 text-gray-400" />
            </div>
          </div>
        </>
      )}
    </div>
  )

  const renderPayAsYouGoSummary = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Exhaustion rule</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Pay as you go</span>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Purchase Pricing */}
      {config.payWithCredit ? (
        <>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Purchase Pricing scheme for extended entitlement</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Prepaid Credit</span>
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
        <>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Purchase Pricing scheme for extended entitlement</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{config.pricingSchemeDisplay || 'Pricing Scheme Name'}</span>
              <Info className="h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Billing Frequency */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Billing Frequency</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{config.billingFrequencyDisplay || 'Progressive'}</span>
              <Info className="h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Milestones */}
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
        </>
      )}

      {/* Maximum allowable Quantity */}
      {config.hasMaxAllowable && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Maximum allowable Quantity in period</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{config.maxAllowableQty || '200'} Reports</span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}
    </div>
  )

  const renderSwitchPlanSummary = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Exhaustion rule</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Switch Plan</span>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-4">
      {/* Summary Display based on rule */}
      {config.extensionRule === 'user_extend' && renderUserExtendSummary()}
      {config.extensionRule === 'auto_extend' && renderAutoExtendSummary()}
      {config.extensionRule === 'buy_addon' && renderBuyAddonSummary()}
      {config.extensionRule === 'auto_extend_addon' && renderAutoExtendWithAddonSummary()}
      {config.extensionRule === 'pay_as_you_go' && renderPayAsYouGoSummary()}
      {config.extensionRule === 'switch_plan' && renderSwitchPlanSummary()}

      {/* Edit Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={onEdit}
        className="w-full"
      >
        Edit Extension Rule
      </Button>
    </div>
  )
}
