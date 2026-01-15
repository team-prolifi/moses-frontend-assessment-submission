/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { Feature, PackagingMode } from '@/types/entitlement.types'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Checkbox } from '../ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { canFeatureExpire } from '@/lib/decision-matrix'
import { EntitlementMode } from '@/types/entitlement.types'
import ExpirationSettings from './ExpirationSettings'
import { PRICING_SCHEMES } from '@/data/dummy-data'

interface VariableModeFormProps {
  feature: Feature
  data: any
  onChange: (data: any) => void
}

export default function VariableModeForm({ feature, data, onChange }: VariableModeFormProps) {
  const packagingMode = feature.packaging?.mode || PackagingMode.NONE
  const canExpire = canFeatureExpire(feature.type, packagingMode, EntitlementMode.VARIABLE)

  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value })
  }

  const selectedOptions = data.additionalOptions || []
  
  const toggleOption = (optionId: string) => {
    const current = selectedOptions.includes(optionId)
    if (current) {
      updateField('additionalOptions', selectedOptions.filter((id: string) => id !== optionId))
    } else {
      updateField('additionalOptions', [...selectedOptions, optionId])
    }
  }

  return (
    <div className="space-y-6">
      {/* Included Entitlement */}
      <div className="space-y-2">
        <Label htmlFor="included-entitlement">Included Entitlement</Label>
        <p className="text-xs text-gray-500">
          Specify quantity of entitlement accessible to plan subscriber (as part of plan cost) before extra fees kick in
        </p>

        {packagingMode === PackagingMode.QUANTITY && feature.packaging?.quantityBlocks && (
          <Select
            value={data.includedQuantity || ''}
            onValueChange={(value) => updateField('includedQuantity', value)}
          >
            <SelectTrigger id="included-entitlement">
              <SelectValue placeholder="Select entitlement qty" />
            </SelectTrigger>
            <SelectContent>
              {feature.packaging.quantityBlocks.map((block) => (
                <SelectItem key={block.id} value={block.id}>
                  {block.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {packagingMode === PackagingMode.RANGE && feature.packaging?.valueRange && (
          <Input
            type="number"
            placeholder="Add qty"
            value={data.includedQuantity || ''}
            onChange={(e) => updateField('includedQuantity', e.target.value)}
            min={feature.packaging.valueRange.min}
            max={feature.packaging.valueRange.max}
          />
        )}
      </div>

      {/* Purchasable Additional Entitlement Options */}
      <div className="space-y-2">
        {packagingMode === PackagingMode.QUANTITY && feature.packaging?.quantityBlocks && (
          <div>
            <Label>Purchasable Additional Entitlement Options</Label>
            <p className="text-xs text-gray-500 mb-3">
              Specify which entitlements that customers subscribing to this plan can self-select
            </p>
            <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3">
              {feature.packaging.quantityBlocks.map((block) => (
                <label
                  key={block.id}
                  className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
                >
                  <Checkbox
                    checked={selectedOptions.includes(block.id)}
                    onCheckedChange={() => toggleOption(block.id)}
                  />
                  <span className="text-sm">+{block.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {packagingMode === PackagingMode.RANGE && feature.packaging?.valueRange && (
          <div>
            <Label>Purchasable Additional Entitlement Range</Label>
            <p className="text-xs text-gray-500 mb-3">
              Specify entitlement range that customers going for this plan can self-select
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-gray-600">Min</Label>
                <Input
                  type="number"
                  value={data.additionalRangeMin || feature.packaging.valueRange.min}
                  onChange={(e) => updateField('additionalRangeMin', e.target.value)}
                  min={feature.packaging.valueRange.min}
                />
              </div>
              <div>
                <Label className="text-xs text-gray-600">Max</Label>
                <Input
                  type="number"
                  value={data.additionalRangeMax || feature.packaging.valueRange.max}
                  onChange={(e) => updateField('additionalRangeMax', e.target.value)}
                  max={feature.packaging.valueRange.max}
                />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Available Range: {feature.packaging.valueRange.min} - {feature.packaging.valueRange.max} {feature.packaging.valueRange.unit}
            </p>
          </div>
        )}
      </div>

      {/* Select Pricing Scheme */}
      <div className="space-y-2">
        <Label htmlFor="pricing-scheme">Select Pricing Scheme for additional entitlement purchase</Label>
        <p className="text-xs text-gray-500">
          Select what pricing scheme for this feature to use in charging the customer
        </p>
        <Select
          value={data.pricingScheme || ''}
          onValueChange={(value) => updateField('pricingScheme', value)}
        >
          <SelectTrigger id="pricing-scheme">
            <SelectValue placeholder="Select pricing scheme" />
          </SelectTrigger>
          <SelectContent>
            {PRICING_SCHEMES.filter(p => p.type === 'fixed').map((scheme) => (
              <SelectItem key={scheme.id} value={scheme.id}>
                {scheme.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Expiration Settings */}
      {canExpire && (
        <ExpirationSettings
          data={data}
          onChange={onChange}
          featureType={feature.type}
        />
      )}
    </div>
  )
}