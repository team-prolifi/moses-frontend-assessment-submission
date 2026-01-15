/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { Feature } from '@/types/entitlement.types'
import { Label } from '../ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'

interface SwitchPlanFormProps {
  feature: Feature
  data: any
  onChange: (data: any) => void
}

// Mock plans - in real app would come from API
const AVAILABLE_PLANS = [
  { id: 'plan-1', name: 'Starter Plan' },
  { id: 'plan-2', name: 'Professional Plan' },
  { id: 'plan-3', name: 'Enterprise Plan' },
  { id: 'plan-4', name: 'Premium Plan' },
]

export default function SwitchPlanForm({ feature, data, onChange }: SwitchPlanFormProps) {
  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        Allow subscribers to switch to a different plan when their entitlement is exhausted
      </p>

      <div className="space-y-2">
        <Label>Switch to Plan</Label>
        <p className="text-xs text-gray-500">
          Select which plan subscribers can switch to
        </p>
        <Select
          value={data.targetPlan || ''}
          onValueChange={(value) => updateField('targetPlan', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select plan" />
          </SelectTrigger>
          <SelectContent>
            {AVAILABLE_PLANS.map((plan) => (
              <SelectItem key={plan.id} value={plan.id}>
                {plan.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}