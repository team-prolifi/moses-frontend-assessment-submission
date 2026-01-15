/**
 * Dummy Data for Prolifi Entitlement System
 * Realistic test data covering all scenarios
 */

import {
  Feature,
  FeatureType,
  PackagingMode,
  Credit,
  Addon,
  PricingScheme,
  PricingSchemeType,
} from '@/types/entitlement.types';

// ============================================================================
// PRICING SCHEMES
// ============================================================================

export const PRICING_SCHEMES: PricingScheme[] = [
  // Fixed pricing schemes (for features & credits)
  {
    id: 'fixed-10',
    name: '$10 Fixed',
    type: PricingSchemeType.FIXED,
    amount: 10,
    currency: 'USD'
  },
  {
    id: 'fixed-25',
    name: '$25 Fixed',
    type: PricingSchemeType.FIXED,
    amount: 25,
    currency: 'USD'
  },
  {
    id: 'fixed-50',
    name: '$50 Fixed',
    type: PricingSchemeType.FIXED,
    amount: 50,
    currency: 'USD'
  },
  {
    id: 'fixed-100',
    name: '$100 Fixed',
    type: PricingSchemeType.FIXED,
    amount: 100,
    currency: 'USD'
  },
  {
    id: 'fixed-0.01',
    name: '$0.01 per unit',
    type: PricingSchemeType.FIXED,
    amount: 0.01,
    currency: 'USD'
  },
  {
    id: 'fixed-0.05',
    name: '$0.05 per unit',
    type: PricingSchemeType.FIXED,
    amount: 0.05,
    currency: 'USD'
  },
  
  // Recurring pricing schemes (for plans & add-ons)
  {
    id: 'recurring-monthly-19',
    name: '$19/month',
    type: PricingSchemeType.RECURRING,
    amount: 19,
    currency: 'USD',
    interval: 'monthly'
  },
  {
    id: 'recurring-monthly-49',
    name: '$49/month',
    type: PricingSchemeType.RECURRING,
    amount: 49,
    currency: 'USD',
    interval: 'monthly'
  },
  {
    id: 'recurring-monthly-99',
    name: '$99/month',
    type: PricingSchemeType.RECURRING,
    amount: 99,
    currency: 'USD',
    interval: 'monthly'
  },
  {
    id: 'recurring-yearly-199',
    name: '$199/year',
    type: PricingSchemeType.RECURRING,
    amount: 199,
    currency: 'USD',
    interval: 'yearly'
  }
];

// ============================================================================
// FEATURES
// ============================================================================

export const FEATURES: Feature[] = [
  // BOOLEAN FEATURES
  {
    id: 'feat-2fa',
    name: 'Two-Factor Authentication (2FA)',
    description: 'Enhanced security with two-factor authentication',
    type: FeatureType.BOOLEAN,
    packaging: null,
    category: 'Security',
    icon: ''
  },
  {
    id: 'feat-sso',
    name: 'Single Sign-On (SSO)',
    description: 'Enable SSO integration with your identity provider',
    type: FeatureType.BOOLEAN,
    packaging: null,
    category: 'Security',
    icon: ''
  },
  {
    id: 'feat-priority-support',
    name: 'Priority Support',
    description: '24/7 priority customer support',
    type: FeatureType.BOOLEAN,
    packaging: null,
    category: 'Support',
    icon: '🎧'
  },
  
  // METERED ALLOWANCE FEATURES
  {
    id: 'feat-storage',
    name: 'Cloud Storage',
    description: 'Secure cloud storage for your files',
    type: FeatureType.METERED_ALLOWANCE,
    packaging: {
      mode: PackagingMode.QUANTITY,
      quantityBlocks: [
        { id: 'storage-20', label: '20 GB', value: 20, unit: 'GB' },
        { id: 'storage-50', label: '50 GB', value: 50, unit: 'GB' },
        { id: 'storage-100', label: '100 GB', value: 100, unit: 'GB' },
        { id: 'storage-500', label: '500 GB', value: 500, unit: 'GB' },
        { id: 'storage-1000', label: '1 TB', value: 1000, unit: 'GB' }
      ]
    },
    category: 'Storage',
    icon: '💾'
  },
  {
    id: 'feat-users',
    name: 'Team Members',
    description: 'Number of users allowed in your workspace',
    type: FeatureType.METERED_ALLOWANCE,
    packaging: {
      mode: PackagingMode.QUANTITY,
      quantityBlocks: [
        { id: 'users-3', label: '3 Users', value: 3, unit: 'users' },
        { id: 'users-5', label: '5 Users', value: 5, unit: 'users' },
        { id: 'users-10', label: '10 Users', value: 10, unit: 'users' },
        { id: 'users-25', label: '25 Users', value: 25, unit: 'users' },
        { id: 'users-50', label: '50 Users', value: 50, unit: 'users' },
        { id: 'users-unlimited', label: 'Unlimited', value: -1, unit: 'users' }
      ]
    },
    category: 'Collaboration',
    icon: ''
  },
  {
    id: 'feat-projects',
    name: 'Active Projects',
    description: 'Number of concurrent projects',
    type: FeatureType.METERED_ALLOWANCE,
    packaging: {
      mode: PackagingMode.RANGE,
      valueRange: {
        min: 5,
        max: 100,
        unit: 'projects',
        step: 5
      }
    },
    category: 'Projects',
    icon: ''
  },
  
  // METERED CONSUMPTION FEATURES
  {
    id: 'feat-api-calls',
    name: 'API Requests',
    description: 'Monthly API request allowance',
    type: FeatureType.METERED_CONSUMPTION,
    packaging: {
      mode: PackagingMode.QUANTITY,
      quantityBlocks: [
        { id: 'api-1k', label: '1,000 requests', value: 1000, unit: 'requests' },
        { id: 'api-10k', label: '10,000 requests', value: 10000, unit: 'requests' },
        { id: 'api-50k', label: '50,000 requests', value: 50000, unit: 'requests' },
        { id: 'api-100k', label: '100,000 requests', value: 100000, unit: 'requests' },
        { id: 'api-500k', label: '500,000 requests', value: 500000, unit: 'requests' },
        { id: 'api-1m', label: '1,000,000 requests', value: 1000000, unit: 'requests' }
      ]
    },
    category: 'API',
    icon: '🔌'
  },
  {
    id: 'feat-email-sends',
    name: 'Email Sends',
    description: 'Monthly email sending capacity',
    type: FeatureType.METERED_CONSUMPTION,
    packaging: {
      mode: PackagingMode.RANGE,
      valueRange: {
        min: 1000,
        max: 100000,
        unit: 'emails',
        step: 1000
      }
    },
    category: 'Email',
    icon: ''
  },
  {
    id: 'feat-ai-tokens',
    name: 'AI Processing Tokens',
    description: 'Monthly AI token allowance for GPT processing',
    type: FeatureType.METERED_CONSUMPTION,
    packaging: {
      mode: PackagingMode.QUANTITY,
      quantityBlocks: [
        { id: 'tokens-100k', label: '100K tokens', value: 100000, unit: 'tokens' },
        { id: 'tokens-500k', label: '500K tokens', value: 500000, unit: 'tokens' },
        { id: 'tokens-1m', label: '1M tokens', value: 1000000, unit: 'tokens' },
        { id: 'tokens-5m', label: '5M tokens', value: 5000000, unit: 'tokens' }
      ]
    },
    category: 'AI',
    icon: ''
  },
  {
    id: 'feat-sms',
    name: 'SMS Messages',
    description: 'Monthly SMS message credits',
    type: FeatureType.METERED_CONSUMPTION,
    packaging: {
      mode: PackagingMode.QUANTITY,
      quantityBlocks: [
        { id: 'sms-100', label: '100 messages', value: 100, unit: 'messages' },
        { id: 'sms-500', label: '500 messages', value: 500, unit: 'messages' },
        { id: 'sms-1000', label: '1,000 messages', value: 1000, unit: 'messages' },
        { id: 'sms-5000', label: '5,000 messages', value: 5000, unit: 'messages' }
      ]
    },
    category: 'Communication',
    icon: ''
  },
  
  // PREPAID CREDIT FEATURES
  {
    id: 'credit-platform',
    name: 'Platform Credits',
    description: 'General purpose credits for platform services',
    type: FeatureType.PREPAID_CREDIT,
    packaging: {
      mode: PackagingMode.QUANTITY,
      quantityBlocks: [
        { id: 'credit-1k', label: '1,000 credits', value: 1000, unit: 'credits' },
        { id: 'credit-5k', label: '5,000 credits', value: 5000, unit: 'credits' },
        { id: 'credit-10k', label: '10,000 credits', value: 10000, unit: 'credits' },
        { id: 'credit-50k', label: '50,000 credits', value: 50000, unit: 'credits' },
        { id: 'credit-100k', label: '100,000 credits', value: 100000, unit: 'credits' }
      ]
    },
    category: 'Credits',
    icon: ''
  },
  {
    id: 'credit-compute',
    name: 'Compute Credits',
    description: 'Credits for compute-intensive operations',
    type: FeatureType.PREPAID_CREDIT,
    packaging: {
      mode: PackagingMode.RANGE,
      valueRange: {
        min: 100,
        max: 10000,
        unit: 'credits',
        step: 100
      }
    },
    category: 'Credits',
    icon: ''
  }
];

// ============================================================================
// CREDITS (for payment in Pay-as-you-go)
// ============================================================================

export const CREDITS: Credit[] = [
  {
    id: 'credit-platform',
    name: 'Platform Credits',
    description: 'General purpose credits',
    packagingMode: PackagingMode.QUANTITY,
    quantityBlocks: [
      { id: 'credit-1k', label: '1,000 credits', value: 1000, unit: 'credits' },
      { id: 'credit-5k', label: '5,000 credits', value: 5000, unit: 'credits' },
      { id: 'credit-10k', label: '10,000 credits', value: 10000, unit: 'credits' },
      { id: 'credit-50k', label: '50,000 credits', value: 50000, unit: 'credits' }
    ]
  },
  {
    id: 'credit-compute',
    name: 'Compute Credits',
    description: 'For compute operations',
    packagingMode: PackagingMode.QUANTITY,
    quantityBlocks: [
      { id: 'compute-500', label: '500 credits', value: 500, unit: 'credits' },
      { id: 'compute-2500', label: '2,500 credits', value: 2500, unit: 'credits' },
      { id: 'compute-5000', label: '5,000 credits', value: 5000, unit: 'credits' }
    ]
  }
];

// ============================================================================
// ADD-ONS
// ============================================================================

export const ADDONS: Addon[] = [
  {
    id: 'addon-storage-boost',
    name: 'Storage Boost Pack',
    description: 'Additional 100GB of cloud storage',
    pricingSchemes: [
      PRICING_SCHEMES.find(p => p.id === 'recurring-monthly-19')!
    ],
    includedFeatures: [
      {
        featureId: 'feat-storage',
        quantity: 100 // 100GB
      }
    ]
  },
  {
    id: 'addon-api-boost',
    name: 'API Boost Pack',
    description: 'Additional 50,000 API requests',
    pricingSchemes: [
      PRICING_SCHEMES.find(p => p.id === 'recurring-monthly-49')!
    ],
    includedFeatures: [
      {
        featureId: 'feat-api-calls',
        quantity: 50000
      }
    ]
  },
  {
    id: 'addon-team-expansion',
    name: 'Team Expansion Pack',
    description: 'Add 10 more team members',
    pricingSchemes: [
      PRICING_SCHEMES.find(p => p.id === 'recurring-monthly-99')!
    ],
    includedFeatures: [
      {
        featureId: 'feat-users',
        quantity: 10
      }
    ]
  },
  {
    id: 'addon-premium-support',
    name: 'Premium Support Pack',
    description: 'Dedicated support + priority features',
    pricingSchemes: [
      PRICING_SCHEMES.find(p => p.id === 'recurring-monthly-49')!
    ],
    includedFeatures: [
      {
        featureId: 'feat-priority-support',
        quantity: 1
      }
    ]
  }
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

export function getFeatureById(id: string): Feature | undefined {
  return FEATURES.find(f => f.id === id);
}

export function getFeaturesByType(type: FeatureType): Feature[] {
  return FEATURES.filter(f => f.type === type);
}

export function getCreditById(id: string): Credit | undefined {
  return CREDITS.find(c => c.id === id);
}

export function getAddonById(id: string): Addon | undefined {
  return ADDONS.find(a => a.id === id);
}

export function getPricingSchemeById(id: string): PricingScheme | undefined {
  return PRICING_SCHEMES.find(p => p.id === id);
}

export function getFixedPricingSchemes(): PricingScheme[] {
  return PRICING_SCHEMES.filter(p => p.type === PricingSchemeType.FIXED);
}

export function getRecurringPricingSchemes(): PricingScheme[] {
  return PRICING_SCHEMES.filter(p => p.type === PricingSchemeType.RECURRING);
}

// ============================================================================
// SAMPLE PLANS (for context)
// ============================================================================

export const SAMPLE_PLANS = [
  {
    id: 'plan-starter',
    name: 'Starter Plan',
    description: 'Perfect for individuals and small teams',
    price: 19,
    interval: 'monthly'
  },
  {
    id: 'plan-professional',
    name: 'Professional Plan',
    description: 'For growing businesses',
    price: 49,
    interval: 'monthly'
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise Plan',
    description: 'For large organizations',
    price: 199,
    interval: 'monthly'
  }
];