/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import { Feature } from '@/types/entitlement.types'
import { Label } from '../ui/label'
import { Switch } from '../ui/switch'
import { Button } from '../ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { ADDONS, PRICING_SCHEMES } from '@/data/dummy-data'
import { Plus, X, Info } from 'lucide-react'

interface BuyAddonFormProps {
  feature: Feature
  data: any
  onChange: (data: any) => void
}

interface AddonConfig {
  id: string
  addonId: string
  pricingScheme: string
}

export default function BuyAddonForm({ data, onChange }: BuyAddonFormProps) {
  const [selectedAddon, setSelectedAddon] = useState('')
  const [selectedPricing, setSelectedPricing] = useState('')

  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value })
  }

  const addonConfigs: AddonConfig[] = data.addonConfigs || []

  const handleAddAddon = () => {
    if (!selectedAddon || !selectedPricing) return

    const newConfig: AddonConfig = {
      id: `addon-${Date.now()}`,
      addonId: selectedAddon,
      pricingScheme: selectedPricing,
    }

    updateField('addonConfigs', [...addonConfigs, newConfig])
    setSelectedAddon('')
    setSelectedPricing('')
  }

  const handleRemoveAddon = (id: string) => {
    updateField('addonConfigs', addonConfigs.filter((c: AddonConfig) => c.id !== id))
  }

  const getAddonName = (addonId: string) => {
    return ADDONS.find(a => a.id === addonId)?.name || 'Add-on'
  }

  const getPricingSchemeName = (schemeId: string) => {
    return PRICING_SCHEMES.find(p => p.id === schemeId)?.name || 'Pricing Scheme'
  }

  // Filter out already added addons
  const availableAddons = ADDONS.filter(
    addon => !addonConfigs.find((c: AddonConfig) => c.addonId === addon.id)
  )

  return (
    <div className="space-y-6">
      {/* Purchasable Add-on Options */}
      <div className="space-y-3">
        <Label>Purchasable Add-on Options</Label>
        <p className="text-xs text-gray-500">
          Specify which entitlements that customers subscribing to this plan can self-select
        </p>

        {/* Add New Add-on Section */}
        <div className="space-y-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-orange-600">New Add-on</Label>
            
            <Select
              value={selectedAddon}
              onValueChange={setSelectedAddon}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Add-on" />
              </SelectTrigger>
              <SelectContent>
                {availableAddons.map((addon) => (
                  <SelectItem key={addon.id} value={addon.id}>
                    {addon.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs">Select Add-on Pricing Scheme</Label>
            <Select
              value={selectedPricing}
              onValueChange={setSelectedPricing}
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

          <Button
            type="button"
            variant="ghost"
            className="w-full text-orange-600 hover:text-orange-700 hover:bg-orange-50"
            onClick={handleAddAddon}
            disabled={!selectedAddon || !selectedPricing}
          >
            <Plus className="h-4 w-4 mr-2" />
            Save Add-on
          </Button>
        </div>

        {/* Display Added Add-ons */}
        {addonConfigs.length > 0 && (
          <div className="space-y-2">
            {addonConfigs.map((config: AddonConfig) => (
              <div
                key={config.id}
                className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium">{getAddonName(config.addonId)}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">
                      {getPricingSchemeName(config.pricingScheme)}
                    </span>
                    <Info className="h-3 w-3 text-gray-400" />
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveAddon(config.id)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X className="h-4 w-4 text-gray-400" />
                </button>
              </div>
            ))}
          </div>
        )}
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