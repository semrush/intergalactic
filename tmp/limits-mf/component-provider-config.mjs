export const remotes = [{
  name: 'intergalactic_limits_smoke',
  entry: import.meta.env.VITE_LIMITS_MANIFEST ?? 'http://127.0.0.1:3456/mf-manifest.json',
}];

export const config = {
  LimitsModal: { method: 'mf', path: 'intergalactic_limits_smoke/LimitsModal' },
  LimitsNotice: { method: 'mf', path: 'intergalactic_limits_smoke/LimitsNotice' },
};
