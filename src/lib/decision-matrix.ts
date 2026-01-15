/**
 * Decision Matrix Helper
 * This module implements all business rules from the Excel requirements
 * Determines what options are available based on current selections
 */

import {
  FeatureType,
  PackagingMode,
  EntitlementMode,
  ExtensionOption,
  EntitlementRules,
  Feature
} from '@/types/entitlement.types';

// ============================================================================
// CORE DECISION MATRIX
// ============================================================================

/**
 * Master decision matrix based on Excel sheet analysis
 * Row format: [FeatureType, PackagingMode, AllowedModes, CanExpire, AllowedExtensions]
 */
const DECISION_MATRIX: EntitlementRules[] = [
  // BOOLEAN FEATURES
  {
    featureType: FeatureType.BOOLEAN,
    packagingMode: PackagingMode.NONE,
    allowedEntitlementModes: [EntitlementMode.FIXED],
    canExpire: false,
    allowedExtensionOptions: [], // No extension for Boolean
    restrictions: {
      requiresPackaging: false,
      allowsExtension: false,
      canPayWithCredit: true
    }
  },
  
  // METERED ALLOWANCE - Quantity Packaging
  {
    featureType: FeatureType.METERED_ALLOWANCE,
    packagingMode: PackagingMode.QUANTITY,
    allowedEntitlementModes: [EntitlementMode.FIXED, EntitlementMode.VARIABLE],
    canExpire: false,
    allowedExtensionOptions: [
      ExtensionOption.SWITCH_PLAN,
      ExtensionOption.BUY_ADDON,
      ExtensionOption.AUTO_EXTEND_ADDON
    ],
    restrictions: {
      requiresPackaging: true,
      allowsExtension: true,
      canPayWithCredit: true
    }
  },
  
  // METERED ALLOWANCE - Range Packaging
  {
    featureType: FeatureType.METERED_ALLOWANCE,
    packagingMode: PackagingMode.RANGE,
    allowedEntitlementModes: [EntitlementMode.FIXED, EntitlementMode.VARIABLE],
    canExpire: false,
    allowedExtensionOptions: [
      ExtensionOption.SWITCH_PLAN,
      ExtensionOption.BUY_ADDON,
      ExtensionOption.AUTO_EXTEND_ADDON
    ],
    restrictions: {
      requiresPackaging: true,
      allowsExtension: true,
      canPayWithCredit: true
    }
  },
  
  // METERED CONSUMPTION - Quantity Packaging
  {
    featureType: FeatureType.METERED_CONSUMPTION,
    packagingMode: PackagingMode.QUANTITY,
    allowedEntitlementModes: [
      EntitlementMode.FIXED,
      EntitlementMode.VARIABLE,
      EntitlementMode.PAY_AS_YOU_GO
    ],
    canExpire: true, // Except when mode is Pay-as-you-go
    allowedExtensionOptions: [
      ExtensionOption.SWITCH_PLAN,
      ExtensionOption.USER_EXTEND,
      ExtensionOption.BUY_ADDON,
      ExtensionOption.PAY_AS_YOU_GO,
      ExtensionOption.AUTO_EXTEND,
      ExtensionOption.AUTO_EXTEND_ADDON
    ],
    restrictions: {
      requiresPackaging: true,
      allowsExtension: true,
      canPayWithCredit: true
    }
  },
  
  // METERED CONSUMPTION - Range Packaging
  {
    featureType: FeatureType.METERED_CONSUMPTION,
    packagingMode: PackagingMode.RANGE,
    allowedEntitlementModes: [
      EntitlementMode.FIXED,
      EntitlementMode.VARIABLE,
      EntitlementMode.PAY_AS_YOU_GO
    ],
    canExpire: true, // Except when mode is Pay-as-you-go
    allowedExtensionOptions: [
      ExtensionOption.SWITCH_PLAN,
      ExtensionOption.USER_EXTEND,
      ExtensionOption.BUY_ADDON,
      ExtensionOption.PAY_AS_YOU_GO,
      ExtensionOption.AUTO_EXTEND,
      ExtensionOption.AUTO_EXTEND_ADDON
    ],
    restrictions: {
      requiresPackaging: true,
      allowsExtension: true,
      canPayWithCredit: true
    }
  },
  
  // PREPAID CREDIT - Quantity Packaging
  {
    featureType: FeatureType.PREPAID_CREDIT,
    packagingMode: PackagingMode.QUANTITY,
    allowedEntitlementModes: [EntitlementMode.FIXED, EntitlementMode.VARIABLE],
    canExpire: true,
    allowedExtensionOptions: [
      ExtensionOption.SWITCH_PLAN,
      ExtensionOption.USER_EXTEND,
      ExtensionOption.BUY_ADDON,
      ExtensionOption.AUTO_EXTEND, // Special: Cannot pay with credit
      ExtensionOption.AUTO_EXTEND_ADDON
    ],
    restrictions: {
      requiresPackaging: true,
      allowsExtension: true,
      canPayWithCredit: true // But NOT for Auto Extend
    }
  },
  
  // PREPAID CREDIT - Range Packaging
  {
    featureType: FeatureType.PREPAID_CREDIT,
    packagingMode: PackagingMode.RANGE,
    allowedEntitlementModes: [EntitlementMode.FIXED, EntitlementMode.VARIABLE],
    canExpire: true,
    allowedExtensionOptions: [
      ExtensionOption.SWITCH_PLAN,
      ExtensionOption.USER_EXTEND,
      ExtensionOption.BUY_ADDON,
      ExtensionOption.AUTO_EXTEND, // Special: Cannot pay with credit
      ExtensionOption.AUTO_EXTEND_ADDON
    ],
    restrictions: {
      requiresPackaging: true,
      allowsExtension: true,
      canPayWithCredit: true // But NOT for Auto Extend
    }
  }
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get the rules for a specific feature type and packaging mode
 */
export function getEntitlementRules(
  featureType: FeatureType,
  packagingMode: PackagingMode | null
): EntitlementRules | null {
  // For Boolean features, packaging mode doesn't matter
  if (featureType === FeatureType.BOOLEAN) {
    return DECISION_MATRIX.find(
      rule => rule.featureType === FeatureType.BOOLEAN
    ) || null;
  }
  
  return DECISION_MATRIX.find(
    rule => rule.featureType === featureType && rule.packagingMode === packagingMode
  ) || null;
}

/**
 * Check if a specific entitlement mode is allowed
 */
export function isEntitlementModeAllowed(
  featureType: FeatureType,
  packagingMode: PackagingMode | null,
  mode: EntitlementMode
): boolean {
  const rules = getEntitlementRules(featureType, packagingMode);
  return rules?.allowedEntitlementModes.includes(mode) ?? false;
}

/**
 * Get all allowed entitlement modes for a feature
 */
export function getAllowedEntitlementModes(
  featureType: FeatureType,
  packagingMode: PackagingMode | null
): EntitlementMode[] {
  const rules = getEntitlementRules(featureType, packagingMode);
  return rules?.allowedEntitlementModes || [];
}

/**
 * Check if expiration is allowed
 * Special rule: Metered Consumption can expire EXCEPT when mode is Pay-as-you-go
 */
export function canFeatureExpire(
  featureType: FeatureType,
  packagingMode: PackagingMode | null,
  entitlementMode: EntitlementMode | null
): boolean {
  const rules = getEntitlementRules(featureType, packagingMode);
  
  if (!rules || !rules.canExpire) {
    return false;
  }
  
  // Special case: Metered Consumption and Prepaid Credit cannot expire in Pay-as-you-go mode
  if (
    (featureType === FeatureType.METERED_CONSUMPTION || 
     featureType === FeatureType.PREPAID_CREDIT) &&
    entitlementMode === EntitlementMode.PAY_AS_YOU_GO
  ) {
    return false;
  }
  
  return true;
}

/**
 * Check if extension is needed
 * Extension is NOT needed for:
 * 1. Boolean features
 * 2. Pay-as-you-go mode (they pay as they use)
 */
export function needsExtensionConfiguration(
  featureType: FeatureType,
  entitlementMode: EntitlementMode | null
): boolean {
  if (featureType === FeatureType.BOOLEAN) {
    return false;
  }
  
  if (entitlementMode === EntitlementMode.PAY_AS_YOU_GO) {
    return false;
  }
  
  return true;
}

/**
 * Get all allowed extension options
 */
export function getAllowedExtensionOptions(
  featureType: FeatureType,
  packagingMode: PackagingMode | null,
  entitlementMode: EntitlementMode | null
): ExtensionOption[] {
  if (!needsExtensionConfiguration(featureType, entitlementMode)) {
    return [];
  }
  
  const rules = getEntitlementRules(featureType, packagingMode);
  return rules?.allowedExtensionOptions || [];
}

/**
 * Check if a specific extension option is allowed
 */
export function isExtensionOptionAllowed(
  featureType: FeatureType,
  packagingMode: PackagingMode | null,
  entitlementMode: EntitlementMode | null,
  extensionOption: ExtensionOption
): boolean {
  const allowedOptions = getAllowedExtensionOptions(
    featureType,
    packagingMode,
    entitlementMode
  );
  return allowedOptions.includes(extensionOption);
}

/**
 * Special rule: Check if can pay with credit for auto extend
 * Prepaid Credit features CANNOT pay with credit when using Auto Extend
 */
export function canPayWithCreditForAutoExtend(
  featureType: FeatureType,
  extensionOption: ExtensionOption | null
): boolean {
  if (
    featureType === FeatureType.PREPAID_CREDIT &&
    extensionOption === ExtensionOption.AUTO_EXTEND
  ) {
    return false;
  }
  return true;
}

/**
 * Check if packaging is required
 */
export function requiresPackaging(featureType: FeatureType): boolean {
  return featureType !== FeatureType.BOOLEAN;
}

/**
 * Get available packaging modes for a feature type
 */
export function getAvailablePackagingModes(featureType: FeatureType): PackagingMode[] {
  if (featureType === FeatureType.BOOLEAN) {
    return [PackagingMode.NONE];
  }
  return [PackagingMode.QUANTITY, PackagingMode.RANGE];
}

/**
 * Validate a complete allocation configuration
 */
export function validateAllocation(config: {
  featureType: FeatureType;
  packagingMode: PackagingMode | null;
  entitlementMode: EntitlementMode;
  extensionOption?: ExtensionOption;
}): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check if entitlement mode is allowed
  if (!isEntitlementModeAllowed(
    config.featureType,
    config.packagingMode,
    config.entitlementMode
  )) {
    errors.push(
      `Entitlement mode "${config.entitlementMode}" is not allowed for ${config.featureType} with ${config.packagingMode} packaging`
    );
  }
  
  // Check if extension option is allowed
  if (config.extensionOption) {
    if (!isExtensionOptionAllowed(
      config.featureType,
      config.packagingMode,
      config.entitlementMode,
      config.extensionOption
    )) {
      errors.push(
        `Extension option "${config.extensionOption}" is not allowed for this configuration`
      );
    }
  }
  
  // Check packaging requirement
  if (requiresPackaging(config.featureType) && !config.packagingMode) {
    errors.push(`${config.featureType} requires packaging mode to be specified`);
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

// ============================================================================
// DISPLAY HELPERS
// ============================================================================

export const FEATURE_TYPE_LABELS: Record<FeatureType, string> = {
  [FeatureType.BOOLEAN]: 'Boolean Feature',
  [FeatureType.METERED_ALLOWANCE]: 'Metered Allowance',
  [FeatureType.METERED_CONSUMPTION]: 'Metered Consumption',
  [FeatureType.PREPAID_CREDIT]: 'Pre-paid Credit'
};

export const ENTITLEMENT_MODE_LABELS: Record<EntitlementMode, string> = {
  [EntitlementMode.FIXED]: 'Fixed',
  [EntitlementMode.VARIABLE]: 'Variable',
  [EntitlementMode.PAY_AS_YOU_GO]: 'Pay-as-you-go'
};

export const EXTENSION_OPTION_LABELS: Record<ExtensionOption, string> = {
  [ExtensionOption.SWITCH_PLAN]: 'Switch Plan',
  [ExtensionOption.USER_EXTEND]: 'User Extend Entitlement',
  [ExtensionOption.BUY_ADDON]: 'Buy Add-on',
  [ExtensionOption.PAY_AS_YOU_GO]: 'Pay-as-you-go',
  [ExtensionOption.AUTO_EXTEND]: 'Auto Extend Entitlement',
  [ExtensionOption.AUTO_EXTEND_ADDON]: 'Auto Extend with Add-on'
};

export const PACKAGING_MODE_LABELS: Record<PackagingMode, string> = {
  [PackagingMode.NONE]: 'None',
  [PackagingMode.QUANTITY]: 'Quantity Blocks',
  [PackagingMode.RANGE]: 'Value Range'
};

/**
 * Get a human-readable description of what an entitlement mode does
 */
export function getEntitlementModeDescription(mode: EntitlementMode): string {
  const descriptions = {
    [EntitlementMode.FIXED]: 'Plan is allocated a specific quantity. Subscribers get that amount.',
    [EntitlementMode.VARIABLE]: 'Plan offers multiple quantity options. User chooses, price adjusts.',
    [EntitlementMode.PAY_AS_YOU_GO]: 'Subscriber pays for actual usage. No upfront allocation.'
  };
  return descriptions[mode];
}

/**
 * Get a human-readable description of what an extension option does
 */
export function getExtensionOptionDescription(option: ExtensionOption): string {
  const descriptions = {
    [ExtensionOption.SWITCH_PLAN]: 'Prompt user to upgrade to a plan with higher entitlements',
    [ExtensionOption.USER_EXTEND]: 'Allow user to purchase additional quantity of this entitlement',
    [ExtensionOption.BUY_ADDON]: 'Prompt user to purchase a specific add-on',
    [ExtensionOption.PAY_AS_YOU_GO]: 'User pays for additional usage as they consume',
    [ExtensionOption.AUTO_EXTEND]: 'Automatically add extra quantity and bill the user',
    [ExtensionOption.AUTO_EXTEND_ADDON]: 'Automatically subscribe user to a specified add-on'
  };
  return descriptions[option];
}