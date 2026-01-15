/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog'
import { Button } from './ui/button'
import { Label } from './ui/label'
import { Badge } from './ui/badge'
import { Feature, EntitlementMode } from '@/types/entitlement.types'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'
import { 
  getAllowedEntitlementModes, 
  ENTITLEMENT_MODE_LABELS,
  PACKAGING_MODE_LABELS 
} from '@/lib/decision-matrix'
import FixedModeForm from './forms/FixedModeForm'
import VariableModeForm from './forms/VariableModeForm'
import PayAsYouGoForm from './forms/PayAsYouGoForm'

interface SetEntitlementsModalProps {
  open: boolean
  onClose: () => void
  feature: Feature | null
  onSave: (data: any) => void
}

const getPackagingLabel = (feature: Feature): string => {
  if (!feature.packaging) return 'None'
  return PACKAGING_MODE_LABELS[feature.packaging.mode]
}

export default function SetEntitlementsModal({
  open,
  onClose,
  feature,
  onSave,
}: SetEntitlementsModalProps) {
  const [entitlementMode, setEntitlementMode] = useState<EntitlementMode | null>(null)
  const [formData, setFormData] = useState<any>({})

  if (!feature) return null

  const allowedModes = getAllowedEntitlementModes(
    feature.type,
    feature.packaging?.mode || null
  )

  const handleSave = () => {
    onSave({
      featureId: feature.id,
      entitlementMode,
      ...formData,
    })
    onClose()
  }

  const handleCancel = () => {
    setEntitlementMode(null)
    setFormData({})
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            Set Entitlements for {feature.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Entitlement Type Badge getFeatureBadgeVariant(feature.type) */}
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Entitlement Type</span>
              <Badge variant={`outline`} className='py-1'>
                {getPackagingLabel(feature)}
              </Badge>
            </div>
          </div>

          {/* Entitlement Mode Selector */}
          <div className="space-y-2">
            <Label htmlFor="entitlement-mode">Entitlement Mode</Label>
            <Select
              value={entitlementMode || ''}
              onValueChange={(value) => setEntitlementMode(value as EntitlementMode)}
            >
              <SelectTrigger id="entitlement-mode">
                <SelectValue placeholder="Select mode" />
              </SelectTrigger>
              <SelectContent>
                {allowedModes.map((mode) => (
                  <SelectItem key={mode} value={mode}>
                    {ENTITLEMENT_MODE_LABELS[mode]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {entitlementMode && (
              <p className="text-xs text-gray-500">
                {entitlementMode === EntitlementMode.FIXED && 
                  'With fixed entitlements, subscribers to this plan will get the exact entitlements you assign when they purchase this plan'}
                {entitlementMode === EntitlementMode.VARIABLE &&
                  'Variable entitlements enables your customer to self-select how much of this feature they want to purchase as part of this plan'}
                {entitlementMode === EntitlementMode.PAY_AS_YOU_GO &&
                  'With Pay-for-what-you-use entitlements, subscribers can use as many units of this feature as they require and get invoiced for their usage at the end of the period'}
              </p>
            )}
          </div>

          {/* Mode-Specific Forms */}
          {entitlementMode === EntitlementMode.FIXED && (
            <FixedModeForm
              feature={feature}
              data={formData}
              onChange={setFormData}
            />
          )}

          {entitlementMode === EntitlementMode.VARIABLE && (
            <VariableModeForm
              feature={feature}
              data={formData}
              onChange={setFormData}
            />
          )}

          {entitlementMode === EntitlementMode.PAY_AS_YOU_GO && (
            <PayAsYouGoForm
              feature={feature}
              data={formData}
              onChange={setFormData}
            />
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!entitlementMode}>
            Save Entitlements
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}