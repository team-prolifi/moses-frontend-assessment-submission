/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { Feature, PackagingMode } from '@/types/entitlement.types'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Switch } from '../ui/switch'
import { Checkbox } from '../ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { PRICING_SCHEMES } from '@/data/dummy-data'

interface UserExtendFormProps {
  feature: Feature
  data: any
  onChange: (data: any) => void
}

const PERIOD_UNITS = [
  { value: 'days', label: 'Day(s)' },
  { value: 'weeks', label: 'Week(s)' },
  { value: 'months', label: 'Month(s)' },
  { value: 'years', label: 'Year(s)' },
]

const BILLING_OPTIONS = [
  { value: 'before_extension', label: 'Before Entitlement extension' },
  { value: 'during_extension', label: 'During Entitlement extension' },
  { value: 'after_extension', label: 'After Entitlement extension' },
]

export default function UserExtendForm({ feature, data, onChange }: UserExtendFormProps) {
  const packagingMode = feature.packaging?.mode || PackagingMode.NONE
  const selectedOptions = data.extensionOptions || []

  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value })
  }

  const toggleOption = (optionId: string) => {
    const current = selectedOptions.includes(optionId)
    if (current) {
      updateField('extensionOptions', selectedOptions.filter((id: string) => id !== optionId))
    } else {
      updateField('extensionOptions', [...selectedOptions, optionId])
    }
  }

  return (
    <div className="space-y-6">
      {/* Purchasable Additional Entitlement Options */}
      <div className="space-y-2">
        <Label>Purchasable Additional Entitlement Options</Label>
        <p className="text-xs text-gray-500">
          Specify which entitlements that customers subscribing to this plan can self-select
        </p>

        {packagingMode === PackagingMode.QUANTITY && feature.packaging?.quantityBlocks && (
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
        )}

        {packagingMode === PackagingMode.RANGE && feature.packaging?.valueRange && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs text-gray-600">Min</Label>
              <Input
                type="number"
                placeholder="10"
                value={data.extensionRangeMin || ''}
                onChange={(e) => updateField('extensionRangeMin', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-xs text-gray-600">Max</Label>
              <Input
                type="number"
                placeholder="50"
                value={data.extensionRangeMax || ''}
                onChange={(e) => updateField('extensionRangeMax', e.target.value)}
              />
            </div>
          </div>
        )}
      </div>

      {/* Pay with Pre-paid Credit */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label>Pay with Pre-paid Credit</Label>
        </div>
        <Switch
          checked={data.payWithCredit ?? false}
          onCheckedChange={(checked) => updateField('payWithCredit', checked)}
        />
      </div>

      {/* Select Pricing Scheme */}
      {!data.payWithCredit && (
        <div className="space-y-2">
          <Label>Select Pricing Scheme</Label>
          <p className="text-xs text-gray-500">
            Select pricing scheme for this feature to use in charging the customer
          </p>
          <Select
            value={data.pricingScheme || ''}
            onValueChange={(value) => updateField('pricingScheme', value)}
          >
            <SelectTrigger>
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
      )}

      {/* When to bill user */}
      <div className="space-y-2">
        <Label>When to bill user</Label>
        <p className="text-xs text-gray-500">
          When do we want user pay for the renewed/purchased entitlement
        </p>
        <Select
          value={data.billingTiming || 'before_extension'}
          onValueChange={(value) => updateField('billingTiming', value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {BILLING_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Entitlements can expire */}
      <div className="space-y-4 border-t border-gray-200 pt-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>Entitlements can expire</Label>
          </div>
          <Switch
            checked={data.canExpire ?? false}
            onCheckedChange={(checked) => updateField('canExpire', checked)}
          />
        </div>

        {data.canExpire && (
          <div className="ml-4 space-y-3">
            <Label>Set Entitlement Validity</Label>
            <p className="text-xs text-gray-500">
              Specify how long this entitlement will be valid for, before it expires
            </p>
            
            <Select
              value={data.validityType || 'specify'}
              onValueChange={(value) => updateField('validityType', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="specify">Specify Period</SelectItem>
                <SelectItem value="subscription">Customer Subscription Period</SelectItem>
              </SelectContent>
            </Select>

            {data.validityType === 'specify' && (
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  min="1"
                  placeholder="3"
                  value={data.validityPeriodValue || ''}
                  onChange={(e) => updateField('validityPeriodValue', e.target.value)}
                />
                <Select
                  value={data.validityPeriodUnit || 'weeks'}
                  onValueChange={(value) => updateField('validityPeriodUnit', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PERIOD_UNITS.map((unit) => (
                      <SelectItem key={unit.value} value={unit.value}>
                        {unit.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Maximum allowable total quantity */}
      <div className="space-y-2 border-t border-gray-200 pt-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>Maximum allowable total quantity</Label>
            <p className="text-xs text-gray-500">
              Total (cumulative) entitlement quantity for this feature that subscribed customers can get in subscription period
            </p>
          </div>
          <Switch
            checked={data.hasMaxAllowable ?? false}
            onCheckedChange={(checked) => updateField('hasMaxAllowable', checked)}
          />
        </div>

        {data.hasMaxAllowable && (
          <div className="ml-4">
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="0"
                className="max-w-37.5"
                value={data.maxAllowableQty || ''}
                onChange={(e) => updateField('maxAllowableQty', e.target.value)}
              />
              <span className="text-sm">
                {feature.packaging?.valueRange?.unit || 'Reports'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}