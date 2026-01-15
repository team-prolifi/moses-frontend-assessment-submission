/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import { Label } from '../ui/label'
import { Switch } from '../ui/switch'
import { Input } from '../ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { FeatureType } from '@/types/entitlement.types'

interface ExpirationSettingsProps {
  data: any
  onChange: (data: any) => void
  featureType: FeatureType
}

const PERIOD_UNITS = [
  { value: 'days', label: 'Day(s)' },
  { value: 'weeks', label: 'Week(s)' },
  { value: 'months', label: 'Month(s)' },
  { value: 'years', label: 'Year(s)' },
]

export default function ExpirationSettings({ data, onChange, featureType }: ExpirationSettingsProps) {
  const [validityType, setValidityType] = useState<'subscription' | 'specify'>(
    data.validityType || 'subscription'
  )

  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value })
  }

  const canExpire = data.canExpire ?? false

  return (
    <div className="space-y-4 border-t border-gray-200 pt-4">
      {/* Entitlements can expire toggle */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label>Entitlements can expire</Label>
        </div>
        <Switch
          checked={canExpire}
          onCheckedChange={(checked) => updateField('canExpire', checked)}
        />
      </div>

      {/* Validity Settings */}
      {canExpire && (
        <div className="space-y-4 ml-4">
          <div className="space-y-3">
            <Label>Set Entitlement Validity</Label>
            <p className="text-xs text-gray-500">
              Specify how long this entitlement will be valid for, before it expires
            </p>

            {/* Renewal Cycle Options */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="validity-type"
                  value="subscription"
                  checked={validityType === 'subscription'}
                  onChange={() => {
                    setValidityType('subscription')
                    updateField('validityType', 'subscription')
                  }}
                  className="w-4 h-4 text-orange-600"
                />
                <span className="text-sm">Customer Subscription Period</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="validity-type"
                  value="specify"
                  checked={validityType === 'specify'}
                  onChange={() => {
                    setValidityType('specify')
                    updateField('validityType', 'specify')
                  }}
                  className="w-4 h-4 text-orange-600"
                />
                <span className="text-sm">Specify Period</span>
              </label>
            </div>

            {/* Specify Period Fields */}
            {validityType === 'specify' && (
              <div className="ml-6 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    type="number"
                    min="1"
                    placeholder="1"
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
              </div>
            )}
          </div>

          {/* Carry-over Settings */}
          {(featureType === FeatureType.METERED_CONSUMPTION || 
            featureType === FeatureType.PREPAID_CREDIT) && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Carry-over unused credit</Label>
                  <p className="text-xs text-gray-500">
                    Specify if users can carry some of their unused usage entitlements to the next period
                  </p>
                </div>
                <Switch
                  checked={data.carryOver ?? false}
                  onCheckedChange={(checked) => updateField('carryOver', checked)}
                />
              </div>

              {data.carryOver && (
                <div className="ml-4">
                  <Input
                    type="number"
                    placeholder="50"
                    value={data.carryOverAmount || ''}
                    onChange={(e) => updateField('carryOverAmount', e.target.value)}
                    className="max-w-50"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {data.packaging?.valueRange?.unit || 'units'}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}