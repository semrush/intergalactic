import type { PrereleaseTarget } from '../../prereleaseTargets';
import type { CollectedChangelog, ReleaseVersion } from '../changelog';
import type { PackageJson } from '../packages';

export type AgentContext = {
  target: PrereleaseTarget;
  fromRef: string;
  prevVersion: ReleaseVersion;
  packages: PackageJson[];
};

export type AgentChangelog = {
  changelog: CollectedChangelog;
  notes: string;
};
