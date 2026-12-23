import type { PrereleaseTarget } from '../../prereleaseTargets';
import { gitUtils } from '../gitUtils';
import type { PackageJson } from '../packages';

export const getPackagesWithSourceChanges = async (target: PrereleaseTarget, fromRef: string, packages: PackageJson[]) => {
  const changedFiles = await gitUtils.getChangedFiles(fromRef, target.sourcePaths);

  if (target.pack !== 'ui') {
    return changedFiles.length > 0 ? [`@semcore/${target.pack}`] : [];
  }

  const publishable = new Set(packages.map((pack) => pack.name));
  publishable.delete('@semcore/ui');

  const changed = new Set<string>();
  for (const file of changedFiles) {
    const [, dir] = file.split('/');
    const name = `@semcore/${dir}`;

    if (publishable.has(name)) {
      changed.add(name);
    }
  }

  return Array.from(changed);
};
