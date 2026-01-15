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
import { Feature } from '@/types/entitlement.types'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'
import UserExtendForm from './extension-forms/UserExtendForm'
import AutoExtendForm from './extension-forms/AutoExtendForm'
import BuyAddonForm from './extension-forms/BuyAddonForm'
import AutoExtendWithAddonForm from './extension-forms/AutoExtendWithAddonForm'
import PayAsYouGoExtensionForm from './extension-forms/PayAsYouGoExtensionForm'
import SwitchPlanForm from './extension-forms/SwitchPlanForm'

interface SetExtensionRuleModalProps {
  open: boolean
  onClose: () => void
  feature: Feature | null
  entitlementConfig: any
  onSave: (data: any) => void
}

enum ExtensionRule {
  USER_EXTEND = 'user_extend',
  AUTO_EXTEND = 'auto_extend',
  BUY_ADDON = 'buy_addon',
  AUTO_EXTEND_ADDON = 'auto_extend_addon',
  PAY_AS_YOU_GO = 'pay_as_you_go',
  SWITCH_PLAN = 'switch_plan',
}

const EXTENSION_RULE_LABELS: Record<ExtensionRule, string> = {
  [ExtensionRule.USER_EXTEND]: 'User can extend entitlement',
  [ExtensionRule.AUTO_EXTEND]: 'Auto extend entitlement',
  [ExtensionRule.BUY_ADDON]: 'Buy Add-on',
  [ExtensionRule.AUTO_EXTEND_ADDON]: 'Auto-Extend with Add-on',
  [ExtensionRule.PAY_AS_YOU_GO]: 'Pay as you go',
  [ExtensionRule.SWITCH_PLAN]: 'Switch Plan',
}

export default function SetExtensionRuleModal({
  open,
  onClose,
  feature,
  onSave,
}: SetExtensionRuleModalProps) {
  const [extensionRule, setExtensionRule] = useState<ExtensionRule | null>(null)
  const [formData, setFormData] = useState<any>({})

  if (!feature) return null

  const handleSave = () => {
    onSave({
      featureId: feature.id,
      extensionRule,
      ...formData,
    })
    setExtensionRule(null)
    setFormData({})
    onClose()
  }

  const handleCancel = () => {
    setExtensionRule(null)
    setFormData({})
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            Entitlement Extension Settings for [{feature.name}]
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <p className="text-sm text-gray-600">
            Subscriber options when allocated entitlement is exhausted
          </p>

          {/* Extension Rule Selector */}
          <div className="space-y-2">
            <Label htmlFor="extension-rule">Extension Rule</Label>
            <p className="text-xs text-gray-500">
              What happens when a package subscriber exhausts allocated entitlement for this feature?
            </p>
            <Select
              value={extensionRule || ''}
              onValueChange={(value) => setExtensionRule(value as ExtensionRule)}
            >
              <SelectTrigger id="extension-rule">
                <SelectValue placeholder="Select extension rule" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(EXTENSION_RULE_LABELS).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Rule-Specific Forms */}
          {extensionRule === ExtensionRule.USER_EXTEND && (
            <UserExtendForm
              feature={feature}
              data={formData}
              onChange={setFormData}
            />
          )}

          {extensionRule === ExtensionRule.AUTO_EXTEND && (
            <AutoExtendForm
              feature={feature}
              data={formData}
              onChange={setFormData}
            />
          )}

          {extensionRule === ExtensionRule.BUY_ADDON && (
            <BuyAddonForm
              feature={feature}
              data={formData}
              onChange={setFormData}
            />
          )}

          {extensionRule === ExtensionRule.AUTO_EXTEND_ADDON && (
            <AutoExtendWithAddonForm
              feature={feature}
              data={formData}
              onChange={setFormData}
            />
          )}

          {extensionRule === ExtensionRule.PAY_AS_YOU_GO && (
            <PayAsYouGoExtensionForm
              feature={feature}
              data={formData}
              onChange={setFormData}
            />
          )}

          {extensionRule === ExtensionRule.SWITCH_PLAN && (
            <SwitchPlanForm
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
          <Button onClick={handleSave} disabled={!extensionRule}>
            Save Extension Settings
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}