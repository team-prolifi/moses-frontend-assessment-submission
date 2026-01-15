/**
 * Core Type Definitions for Prolifi Entitlement System
 * Based on Excel requirements analysis
 */

// ============================================================================
// ENUMS - Core categorical types
// ============================================================================

export enum FeatureType {
  BOOLEAN = 'boolean',
  METERED_ALLOWANCE = 'metered_allowance',
  METERED_CONSUMPTION = 'metered_consumption',
  PREPAID_CREDIT = 'prepaid_credit'
}

export enum PackagingMode {
  NONE = 'none', // For Boolean features
  QUANTITY = 'quantity', // Discrete quantity blocks
  RANGE = 'range' // Min/Max value range
}

export enum EntitlementMode {
  FIXED = 'fixed',
  VARIABLE = 'variable',
  PAY_AS_YOU_GO = 'pay_as_you_go'
}

export enum ExtensionOption {
  SWITCH_PLAN = 'switch_plan',
  USER_EXTEND = 'user_extend',
  BUY_ADDON = 'buy_addon',
  PAY_AS_YOU_GO = 'pay_as_you_go',
  AUTO_EXTEND = 'auto_extend',
  AUTO_EXTEND_ADDON = 'auto_extend_addon'
}

export enum PaymentMethod {
  CASH = 'cash',
  CREDIT = 'credit'
}

export enum BillingFrequency {
  PROGRESSIVE = 'progressive', // Billing at milestones
  RECURRING = 'recurring', // Regular intervals
  NEXT_CYCLE = 'next_cycle' // Bill in next billing cycle
}

export enum PricingSchemeType {
  FIXED = 'fixed',
  RECURRING = 'recurring',
  ONE_OFF = 'one_off'
}

// ============================================================================
// BASE INTERFACES - Building blocks
// ============================================================================

export interface PricingScheme {
  id: string;
  name: string;
  type: PricingSchemeType;
  amount: number;
  currency: string;
  interval?: 'monthly' | 'yearly' | 'quarterly'; // For recurring
}

export interface QuantityBlock {
  id: string;
  label: string; // e.g., "20GB", "10,000 requests"
  value: number;
  unit: string; // e.g., "GB", "requests"
}

export interface ValueRange {
  min: number;
  max: number;
  unit: string;
  step?: number; // Optional step increment
}

export interface ConversionRate {
  units: number; // X units of feature
  credits: number; // = Y credits
}

export interface BillingMilestone {
  id: string;
  quantity: number;
  description?: string;
}

export interface CarryOverConfig {
  enabled: boolean;
  minimumQuantity?: number;
  percentage?: number; // Percentage of unused to carry over
}

// ============================================================================
// FEATURE DEFINITIONS - What can be entitled
// ============================================================================

export interface Feature {
  id: string;
  name: string;
  description: string;
  type: FeatureType;
  
  // Packaging configuration (null for Boolean features)
  packaging: {
    mode: PackagingMode;
    quantityBlocks?: QuantityBlock[];
    valueRange?: ValueRange;
  } | null;
  
  // Metadata
  category?: string;
  icon?: string;
}

export interface Credit {
  id: string;
  name: string;
  description: string;
  packagingMode: PackagingMode.QUANTITY | PackagingMode.RANGE;
  quantityBlocks?: QuantityBlock[];
  valueRange?: ValueRange;
}

export interface Addon {
  id: string;
  name: string;
  description: string;
  pricingSchemes: PricingScheme[];
  includedFeatures: {
    featureId: string;
    quantity: number;
  }[];
}

// ============================================================================
// ENTITLEMENT ALLOCATION - The main configuration
// ============================================================================

export interface EntitlementAllocation {
  id: string;
  planId: string;
  featureId: string;
  
  // Core configuration
  entitlementMode: EntitlementMode;
  
  // Fixed Mode Configuration
  fixedConfig?: {
    quantity: number | string; // Could be block ID or numeric value
    selectedBlock?: QuantityBlock; // If using quantity blocks
  };
  
  // Variable Mode Configuration
  variableConfig?: {
    includedQuantity: number | string;
    additionalOptions: VariableOption[];
  };
  
  // Pay-as-you-go Mode Configuration
  payAsYouGoConfig?: {
    paymentMethod: PaymentMethod;
    
    // Cash payment settings
    cashConfig?: {
      pricingScheme: PricingScheme;
      billingFrequency: BillingFrequency;
      billingMilestones?: BillingMilestone[]; // For progressive
      recurringPeriod?: string; // For recurring (e.g., "monthly")
    };
    
    // Credit payment settings
    creditConfig?: {
      creditId: string;
      conversionRate: ConversionRate;
    };
    
    // Limits
    maxAllowableQty?: number;
    minQtyCommitment?: number;
  };
  
  // Expiration settings (only for Metered Consumption & Prepaid Credit)
  expirationConfig?: {
    isExpirable: boolean;
    validityPeriod?: string; // e.g., "subscription_period", "30_days"
    carryOver?: CarryOverConfig;
  };
  
  // Extension configuration
  extensionConfig?: {
    option: ExtensionOption;
    
    // User Extend Entitlement
    userExtendConfig?: {
      allowedQuantities?: (number | string)[]; // Quantity options or range
      paymentMethod: PaymentMethod;
      cashConfig?: {
        pricingScheme: PricingScheme;
        billingMilestones?: BillingMilestone[];
      };
      creditConfig?: {
        creditId: string;
        conversionRate: ConversionRate;
      };
    };
    
    // Buy Add-on
    buyAddonConfig?: {
      allowedAddons: string[]; // Addon IDs
      pricingSchemes: Record<string, PricingScheme>; // Addon ID -> Pricing
    };
    
    // Pay-as-you-go (extension)
    payAsYouGoExtensionConfig?: {
      paymentMethod: PaymentMethod;
      cashConfig?: {
        pricingScheme: PricingScheme;
        billingMethod: 'progressive' | 'recurring';
        billingMilestones?: BillingMilestone[];
        recurringPeriod?: string;
      };
      creditConfig?: {
        creditId: string;
        conversionRate: ConversionRate;
      };
    };
    
    // Auto Extend
    autoExtendConfig?: {
      quantity: number | string;
      paymentMethod: PaymentMethod;
      cashConfig?: {
        pricingScheme: PricingScheme;
        billingMilestones?: BillingMilestone[];
      };
      creditConfig?: {
        creditId: string;
        conversionRate: ConversionRate;
      };
    };
    
    // Auto Extend with Add-on
    autoExtendAddonConfig?: {
      addonId: string;
      pricingScheme: PricingScheme;
    };
  };
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

export interface VariableOption {
  id: string;
  quantity: number | string;
  pricingScheme: PricingScheme;
  isDefault?: boolean;
}

// ============================================================================
// FORM STATE - For UI state management
// ============================================================================

export interface EntitlementFormState {
  // Step 1: Feature Selection
  selectedFeature: Feature | null;
  
  // Step 2: Entitlement Mode
  entitlementMode: EntitlementMode | null;
  
  // Step 3: Mode-specific configuration
  fixedModeData: {
    selectedQuantity: number | string | null;
    selectedBlock: QuantityBlock | null;
  };
  
  variableModeData: {
    includedQuantity: number | string | null;
    additionalOptions: VariableOption[];
  };
  
  payAsYouGoModeData: {
    paymentMethod: PaymentMethod | null;
    pricingScheme: PricingScheme | null;
    billingFrequency: BillingFrequency | null;
    billingMilestones: BillingMilestone[];
    recurringPeriod: string | null;
    selectedCredit: Credit | null;
    conversionRate: ConversionRate | null;
    maxAllowableQty: number | null;
    minQtyCommitment: number | null;
  };
  
  // Step 4: Expiration (if applicable)
  expirationData: {
    isExpirable: boolean;
    validityPeriod: string | null;
    enableCarryOver: boolean;
    carryOverMinQty: number | null;
  };
  
  // Step 5: Extension Option
  extensionOption: ExtensionOption | null;
  extensionData: {
    // Varies based on extension option selected
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any;
  };
  
  // Validation state
  errors: Record<string, string>;
  touched: Record<string, boolean>;
}

// ============================================================================
// DECISION MATRIX - Business rules configuration
// ============================================================================

export interface EntitlementRules {
  featureType: FeatureType;
  packagingMode: PackagingMode | null;
  
  // What entitlement modes are allowed?
  allowedEntitlementModes: EntitlementMode[];
  
  // Can this configuration expire?
  canExpire: boolean;
  
  // What extension options are available?
  allowedExtensionOptions: ExtensionOption[];
  
  // Special restrictions
  restrictions: {
    canPayWithCredit?: boolean;
    requiresPackaging?: boolean;
    allowsExtension?: boolean;
  };
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export type FeatureTypeLabel = {
  [K in FeatureType]: string;
};

export type EntitlementModeLabel = {
  [K in EntitlementMode]: string;
};

export type ExtensionOptionLabel = {
  [K in ExtensionOption]: string;
};

// For validation and display
export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface AllocationSummary {
  feature: Feature;
  mode: EntitlementMode;
  quantity?: string;
  pricing?: PricingScheme;
  expiration?: string;
  extension?: ExtensionOption;
}