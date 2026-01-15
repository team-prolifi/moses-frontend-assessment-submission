/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import { Feature } from '@/types/entitlement.types'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Switch } from '../ui/switch'
import { Button } from '../ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { PRICING_SCHEMES, CREDITS } from '@/data/dummy-data'
import { X } from 'lucide-react'

interface PayAsYouGoFormProps {
  feature: Feature
  data: any
  onChange: (data: any) => void
}

const BILLING_FREQUENCIES = [
  { value: 'progressive', label: 'Progressive Billing' },
  { value: 'recurring', label: 'Recurring' },
  { value: 'progressive-recurring', label: 'Progressive-Recurring' },
  { value: 'next-cycle', label: 'Next Billing Cycle' },
]

const PERIOD_UNITS = [
  { value: 'days', label: 'Day(s)' },
  { value: 'weeks', label: 'Week(s)' },
  { value: 'months', label: 'Month(s)' },
  { value: 'years', label: 'Year(s)' },
]

export default function PayAsYouGoForm({ feature, data, onChange }: PayAsYouGoFormProps) {
  const [milestoneInput, setMilestoneInput] = useState('')

  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value })
  }

  const payWithCredit = data.payWithCredit ?? false
  const billingFrequency = data.billingFrequency || 'progressive'
  const milestones = data.milestones || []

  const addMilestone = () => {
    if (milestoneInput && !isNaN(Number(milestoneInput))) {
      const newMilestones = [...milestones, Number(milestoneInput)]
      updateField('milestones', newMilestones.sort((a, b) => a - b))
      setMilestoneInput('')
    }
  }

  const removeMilestone = (index: number) => {
    updateField('milestones', milestones.filter((_: any, i: number) => i !== index))
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-600">
        With Pay-for-what-you-use entitlements, subscribers can use as many units of this feature 
        as they require and get invoiced for their usage at the end of the period
      </p>

      {/* Pay with Pre-paid Credit Toggle */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label>Pay with Pre-paid Credit</Label>
        </div>
        <Switch
          checked={payWithCredit}
          onCheckedChange={(checked) => updateField('payWithCredit', checked)}
        />
      </div>

      {/* Credit Configuration */}
      {payWithCredit && (
        <div className="space-y-4 ml-4 p-4 bg-gray-50 rounded-lg">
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
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="X"
                className="w-20"
                value={data.creditUnits || ''}
                onChange={(e) => updateField('creditUnits', e.target.value)}
              />
              <span className="text-sm">Credits</span>
              <span className="text-sm text-gray-400">For this amount of usage</span>
              <Input
                type="number"
                placeholder="Y"
                className="w-20"
                value={data.usageUnits || ''}
                onChange={(e) => updateField('usageUnits', e.target.value)}
              />
              <span className="text-sm">{feature.packaging?.valueRange?.unit || 'units'}</span>
            </div>
          </div>
        </div>
      )}

      {/* Cash Payment Configuration */}
      {!payWithCredit && (
        <div className="space-y-4">
          {/* Select Pricing Scheme */}
          <div className="space-y-2">
            <Label>Select Pricing Scheme</Label>
            <p className="text-xs text-gray-500">
              Select pricing scheme for this feature to use in charging this customer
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

          {/* Billing Frequency */}
          <div className="space-y-2">
            <Label>Billing Frequency</Label>
            <p className="text-xs text-gray-500">
              How regularly do you want to bill the user for their usage?
            </p>
            <Select
              value={billingFrequency}
              onValueChange={(value) => updateField('billingFrequency', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {BILLING_FREQUENCIES.map((freq) => (
                  <SelectItem key={freq.value} value={freq.value}>
                    {freq.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Progressive Billing - Milestones */}
          {(billingFrequency === 'progressive' || billingFrequency === 'progressive-recurring') && (
            <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
              <Label>Set progressive usage milestones to bill for feature usage</Label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="Add Billing Milestone"
                  value={milestoneInput}
                  onChange={(e) => setMilestoneInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addMilestone()}
                />
                <span className="text-sm self-center whitespace-nowrap">
                  {feature.packaging?.valueRange?.unit || 'units'}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  className="text-orange-600"
                  onClick={addMilestone}
                >
                  Save Milestone
                </Button>
              </div>

              {/* Milestone Chips */}
              {milestones.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {milestones.map((milestone: number, index: number) => (
                    <div
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-gray-300 rounded-full text-sm"
                    >
                      <span>+{milestone} {feature.packaging?.valueRange?.unit || 'units'}</span>
                      <button
                        onClick={() => removeMilestone(index)}
                        className="ml-1 text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Recurring Billing - Period */}
          {(billingFrequency === 'recurring' || billingFrequency === 'progressive-recurring') && (
            <div className="space-y-2 p-4 bg-gray-50 rounded-lg">
              <Label>Bill the user everything they consume the specified quantity of this feature</Label>
              <div className="flex gap-2 items-center">
                <Input
                  type="number"
                  min="1"
                  placeholder="1"
                  className="w-24"
                  value={data.recurringPeriodValue || ''}
                  onChange={(e) => updateField('recurringPeriodValue', e.target.value)}
                />
                <Select
                  value={data.recurringPeriodUnit || 'weeks'}
                  onValueChange={(value) => updateField('recurringPeriodUnit', value)}
                >
                  <SelectTrigger className="w-32">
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

          {/* Next Billing Cycle Info */}
          {billingFrequency === 'next-cycle' && (
            <div className="p-4 bg-blue-50 rounded-lg text-sm text-gray-700">
              Bill the user for their usage as part of their next billing cycle
            </div>
          )}
        </div>
      )}

      {/* Minimum Committed Quantity */}
      <div className="space-y-2 border-t border-gray-200 pt-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>Minimum Committed Quantity</Label>
            <p className="text-xs text-gray-500">
              Set minimum quantity that user must consume in recurring period. If customer does not 
              consume up to specified quantity, the remaining units will be billed to the user
            </p>
          </div>
          <Switch
            checked={data.hasMinCommitted ?? false}
            onCheckedChange={(checked) => updateField('hasMinCommitted', checked)}
          />
        </div>

        {data.hasMinCommitted && (
          <div className="ml-4">
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="50"
                className="max-w-37.5"
                value={data.minCommittedQty || ''}
                onChange={(e) => updateField('minCommittedQty', e.target.value)}
              />
              <span className="text-sm">{feature.packaging?.valueRange?.unit || 'units'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Maximum Allowable Quantity */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>Maximum allowable total quantity</Label>
            <p className="text-xs text-gray-500">
              Total (cumulative) entitlement quantity for this feature that subscribed customers can get 
              in subscription period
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
                placeholder="500"
                className="max-w-37.5"
                value={data.maxAllowableQty || ''}
                onChange={(e) => updateField('maxAllowableQty', e.target.value)}
              />
              <span className="text-sm">{feature.packaging?.valueRange?.unit || 'units'}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}