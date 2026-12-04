export const defaults = {
  min: 0,
  max: 300,
  value: 270,
  feature: 'Usage feature',
  state: 'warning' as const,
};

/** Flat controls of the usage meter (limit progress bar) for stories. */
export const usageOptions = {
  showUsage: true,
  usageFeature: defaults.feature,
  usageValue: defaults.value,
  usageMin: defaults.min,
  usageMax: defaults.max,
  usageState: defaults.state as 'normal' | 'warning',
};
