/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { Feature, PackagingMode, FeatureType } from '@/types/entitlement.types'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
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

interface FixedModeFormProps {
  feature: Feature
  data: any
  onChange: (data: any) => void
}

export default function FixedModeForm({ feature, data, onChange }: FixedModeFormProps) {
  const packagingMode = feature.packaging?.mode || PackagingMode.NONE
  const canExpire = canFeatureExpire(feature.type, packagingMode, EntitlementMode.FIXED)

  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-6">
      {/* Set Entitlement */}
      <div className="space-y-2">
        <Label htmlFor="set-entitlement">Set Entitlement</Label>
        <p className="text-xs text-gray-500">
          Specify how much of this feature that customers subscribed to this plan will get
        </p>

        {/* Quantity Blocks */}
        {packagingMode === PackagingMode.QUANTITY && feature.packaging?.quantityBlocks && (
          <Select
            value={data.selectedQuantity || ''}
            onValueChange={(value) => updateField('selectedQuantity', value)}
          >
            <SelectTrigger id="set-entitlement">
              <SelectValue placeholder="Select quantity" />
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

        {/* Range Input */}
        {packagingMode === PackagingMode.RANGE && feature.packaging?.valueRange && (
          <div className="space-y-2">
            <Input
              type="number"
              placeholder="Enter quantity"
              value={data.rangeValue || ''}
              onChange={(e) => updateField('rangeValue', e.target.value)}
              min={feature.packaging.valueRange.min}
              max={feature.packaging.valueRange.max}
              step={feature.packaging.valueRange.step || 1}
            />
            <p className="text-xs text-gray-500">
              Available Range: {feature.packaging.valueRange.min} - {feature.packaging.valueRange.max} {feature.packaging.valueRange.unit}
            </p>
          </div>
        )}

        {/* Boolean - No quantity needed */}
        {feature.type === FeatureType.BOOLEAN && (
          <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600">
            This is a boolean feature. Subscribers will have access when purchased.
          </div>
        )}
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