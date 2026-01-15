import { cn } from '@/lib/utils'
import { FeatureType } from '@/types/entitlement.types'


type FeatureBadgeProps = {
  type: FeatureType
  className?: string
}

const FEATURE_STYLES: Record<FeatureType, string> = {
  [FeatureType.BOOLEAN]:
    'bg-green-50 text-green-600 border border-green-200',

  [FeatureType.METERED_ALLOWANCE]:
    'bg-indigo-50 text-indigo-600 border border-indigo-200',

  [FeatureType.METERED_CONSUMPTION]:
    'bg-red-50 text-red-600 border border-red-200',

  [FeatureType.PREPAID_CREDIT]:
    'bg-yellow-50 text-yellow-700 border border-yellow-200',
}

const FEATURE_LABELS: Record<FeatureType, string> = {
  [FeatureType.BOOLEAN]: 'Boolean',
  [FeatureType.METERED_ALLOWANCE]: 'Metered Allowance',
  [FeatureType.METERED_CONSUMPTION]: 'Metered Consumption',
  [FeatureType.PREPAID_CREDIT]: 'Pre-paid Credit',
}

export function FeatureBadge({ type, className }: FeatureBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap',
        FEATURE_STYLES[type],
        className
      )}
    >
      {FEATURE_LABELS[type]}
    </span>
  )
}
