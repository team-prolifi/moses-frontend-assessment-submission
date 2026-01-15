/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { Feature } from '@/types/entitlement.types'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Switch } from '../ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { CREDITS } from '@/data/dummy-data'

interface AutoExtendFormProps {
  feature: Feature
  data: any
  onChange: (data: any) => void
}

export default function AutoExtendForm({ feature, data, onChange }: AutoExtendFormProps) {
  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-6">
      {/* Set Entitlement quantity to Auto-extend */}
      <div className="space-y-2">
        <Label>Set Entitlement quantity to Auto-extend to subscriber</Label>
        <p className="text-xs text-gray-500">
          Specify quantity to auto-extend to subscriber when allocated entitlement is exhausted
        </p>
        <Select
          value={data.autoExtendQuantity || ''}
          onValueChange={(value) => updateField('autoExtendQuantity', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select quantity" />
          </SelectTrigger>
          <SelectContent>
            {feature.packaging?.quantityBlocks?.map((block) => (
              <SelectItem key={block.id} value={block.id}>
                {block.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {feature.packaging?.valueRange && (
          <p className="text-xs text-gray-500">
            Available Range: {feature.packaging.valueRange.min} - {feature.packaging.valueRange.max} {feature.packaging.valueRange.unit}
          </p>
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

      {/* Credit Configuration */}
      {data.payWithCredit && (
        <div className="ml-4 space-y-4 p-4 bg-gray-50 rounded-lg">
          {/* Select Credit */}
          <div className="space-y-2">
            <Label>Select Pre-Paid Credit Scheme</Label>
            <p className="text-xs text-gray-500">
              Select what pre-paid credit to drawdown on as payment for feature usage
            </p>
            <Select
              value={data.creditScheme || ''}
              onValueChange={(value) => updateField('creditScheme', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select credit" />
              </SelectTrigger>
              <SelectContent>
                {CREDITS.map((credit) => (
                  <SelectItem key={credit.id} value={credit.id}>
                    {credit.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Credit Drawdown Rate */}
          <div className="space-y-2">
            <Label>Specify Credit drawdown for feature usage</Label>
            <p className="text-xs text-gray-500">
              How much of the prepaid credit is drawdown on as payment for feature usage
            </p>
            <div className="space-y-2">
              <div>
                <Label className="text-xs">Drawdown</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    placeholder="X"
                    className="w-24"
                    value={data.creditUnits || ''}
                    onChange={(e) => updateField('creditUnits', e.target.value)}
                  />
                  <span className="text-sm">Credits</span>
                </div>
              </div>
              <div>
                <Label className="text-xs">For this amount of usage</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    placeholder="Y"
                    className="w-24"
                    value={data.usageUnits || ''}
                    onChange={(e) => updateField('usageUnits', e.target.value)}
                  />
                  <span className="text-sm">{feature.packaging?.valueRange?.unit || 'Reports'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
                placeholder="2000"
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