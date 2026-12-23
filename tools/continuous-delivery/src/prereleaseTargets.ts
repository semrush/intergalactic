import type { PrereleasePackage, SeparatedPackage } from './types/common.types';

export type PrereleaseTarget = {
  pack: PrereleasePackage;
  /** Release tag is `${tagPrefix}${version}`, prerelease tag is `${tagPrefix}${version}-prerelease.N`. */
  tagPrefix: string;
  /** Branch the prerelease tags are created on. */
  branch: string;
  /** Branch with version bumps and changelogs, merged into `branch` via PR after review. */
  changelogsBranch: string;
  /** Repo-root relative pathspecs. Changes outside of them are not considered for the changelog. */
  sourcePaths: string[];
};

const separatedTarget = (pack: SeparatedPackage, sourcePaths: string[]): PrereleaseTarget => ({
  pack,
  tagPrefix: pack,
  branch: `prerelease-${pack}`,
  changelogsBranch: `prerelease-${pack}-changelogs`,
  sourcePaths,
});

export const prereleaseTargets: Record<PrereleasePackage, PrereleaseTarget> = {
  ui: {
    pack: 'ui',
    tagPrefix: 'v',
    branch: 'prerelease',
    changelogsBranch: 'prerelease-changelogs',
    sourcePaths: ['semcore/*/src/*'],
  },
  icon: separatedTarget('icon', ['semcore/icon/svg', 'semcore/icon/src', 'semcore/icon/transform-svg-icon.ts']),
  illustration: separatedTarget('illustration', [
    'semcore/illustration/svg',
    'semcore/illustration/src',
    'semcore/illustration/transform.ts',
  ]),
  flags: separatedTarget('flags', ['semcore/flags/src', 'semcore/flags/png']),
};

export const getPrereleaseTarget = (pack: unknown): PrereleaseTarget => {
  if (pack === undefined || pack === '') {
    return prereleaseTargets.ui;
  }

  if (typeof pack === 'string' && Object.hasOwn(prereleaseTargets, pack)) {
    return prereleaseTargets[pack as PrereleasePackage];
  }

  throw new Error(`Unknown package "${String(pack)}". Expected one of: ${Object.keys(prereleaseTargets).join(', ')}.`);
};
