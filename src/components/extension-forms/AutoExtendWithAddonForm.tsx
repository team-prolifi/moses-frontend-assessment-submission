/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { Feature } from '@/types/entitlement.types'
import { Label } from '../ui/label'
import { Switch } from '../ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { ADDONS, PRICING_SCHEMES } from '@/data/dummy-data'

interface AutoExtendWithAddonFormProps {
  feature: Feature
  data: any
  onChange: (data: any) => void
}

export default function AutoExtendWithAddonForm({ data, onChange }: AutoExtendWithAddonFormProps) {
  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-6">
      {/* Purchasable Add-on Options */}
      <div className="space-y-2">
        <Label>Purchasable Add-on Options</Label>
        <p className="text-xs text-gray-500">
          Specify which entitlements that customers subscribing to this plan can self-select
        </p>
        
        <Select
          value={data.selectedAddon || ''}
          onValueChange={(value) => updateField('selectedAddon', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select Add-on" />
          </SelectTrigger>
          <SelectContent>
            {ADDONS.map((addon) => (
              <SelectItem key={addon.id} value={addon.id}>
                {addon.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Select Add-on Pricing Scheme */}
      <div className="space-y-2">
        <Label>Select Add-on Pricing Scheme</Label>
        <Select
          value={data.addonPricing || ''}
          onValueChange={(value) => updateField('addonPricing', value)}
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

      {/* Retain Add-on until customer cancel */}
      <div className="flex items-center justify-between border-t border-gray-200 pt-4">
        <div className="space-y-0.5">
          <Label>Retain Add-on until customer cancel</Label>
        </div>
        <Switch
          checked={data.retainAddon ?? false}
          onCheckedChange={(checked) => updateField('retainAddon', checked)}
        />
      </div>
    </div>
  )
}