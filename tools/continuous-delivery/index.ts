import * as process from 'node:process';

import dotenv from 'dotenv';

import { getUnlockedPrerelease } from './src/getUnlockedPrereelase';
import { getPrereleaseTarget } from './src/prereleaseTargets';
import { publishReleaseNotes } from './src/publishReleaseNotes';
import { sendMessageAboutRelease } from './src/sendMessageAboutRelease';
import type { SeparatedPackage } from './src/types/common.types';
import { updateVersions } from './src/updateVersions';
import { formatMarkdown, log } from './src/utils';
import type { ChangelogChangeLabel, ChangelogItem, ReleaseVersion } from './src/utils/changelog';
import { Changelog } from './src/utils/changelog';
import { getAgentGeneratedChangelog } from './src/utils/changelog-agent';
import { getChangedFiles, getChangedTools } from './src/utils/getChangedFiles';
import { gitUtils } from './src/utils/gitUtils';
import { NpmUtils } from './src/utils/npmUtils';
import { Package } from './src/utils/packages';
import { validateSlackIntegrationEnv } from './src/utils/slackIntegration';

dotenv.config();

export const initPrerelease = async (packArg: unknown) => {
  const target = getPrereleaseTarget(packArg);

  await gitUtils.assertCanInitPrerelease(target);

  const packages = new Package();

  let prevVersion: ReleaseVersion;
  let fromRef: string;

  if (target.pack === 'ui') {
    prevVersion = await gitUtils.getPrevReleaseTag();
    fromRef = `${target.tagPrefix}${prevVersion}`;

    await packages.collectPackages();
  } else {
    // TODO: old package tags for illustration/icon (v.17). I supposed there were released with ui that is why they don't have release tags.
    // flags dont't have a release tag at all.
    await packages.collectOnePackage(target.pack);

    prevVersion = await gitUtils.getPrevPackageTag(target.pack);
    fromRef = `${target.tagPrefix}${prevVersion}`;
  }

  const { changelog, notes } = await getAgentGeneratedChangelog({
    target,
    fromRef,
    prevVersion,
    packages: packages.list,
  });

  if (Object.keys(changelog.components).length === 0) {
    log(`No user-facing changes since ${fromRef}. Agent notes:\n${notes}`);
    return;
  }

  await packages.updateVersions(changelog);
  await NpmUtils.updateLockFile();

  await gitUtils.initPrerelease(packages.list, target);
};

export const publishPrereleaseTag = async (packArg: unknown) => {
  const target = getPrereleaseTarget(packArg);

  const packages = new Package();
  await packages.collectOnePackage(target.pack);

  const [pack] = packages.list;
  const releaseTag = `${target.tagPrefix}${pack.version}`;

  if (await gitUtils.isTagExist(releaseTag)) {
    log(`${releaseTag} is already released, nothing to prerelease. Skip.`);
    return;
  }

  const tag = await gitUtils.createPrereleaseTag(releaseTag);
  log(`Created tag ${tag}.`);

  await gitUtils.push(tag);
};

// TODO: cleanup old code?
export const initPackagePrerelease = async (pack: SeparatedPackage) => {
  const COMPONENT_NAME = `@semcore/${pack}`;
  const prevReleaseTag = await gitUtils.getPrevPackageTag(pack);

  const packages = new Package();
  await packages.collectOnePackage(pack);

  const changelog = new Changelog(pack, prevReleaseTag, packages.list);
  await changelog.collectFromHistory();

  const components = changelog.data.components;
  const packageChangeLog = components[COMPONENT_NAME];

  if (!packageChangeLog) {
    console.log(`No changes in ${pack} package.`);
    process.exit();
  }

  await packages.updatePackageVersion(COMPONENT_NAME, packageChangeLog.incrementType, packageChangeLog.changelog);

  await gitUtils.initNewPrerelease(changelog.data.version, packages.list);
};

export const uploadStatic = async () => {
  const updatedPackages = await gitUtils.getUpdatedPackages();
  const prerelease = await gitUtils.getPrerelease();

  if (prerelease === null) {
    log('No prerelease info in current tag. Skip.');
    process.exit();
  }

  log('Update versions to prerelease...');
  await updateVersions(
    updatedPackages.map((pack) => {
      return {
        name: pack,
        prerelease,
      };
    }),
  );

  const pnpmFilter = updatedPackages.map((pack) => `--filter ${pack}`).join(' ');

  await NpmUtils.uploadStatic(pnpmFilter);
};

export const publishPrerelease = async () => {
  const updatedPackages = await gitUtils.getUpdatedPackages();
  const prerelease = await gitUtils.getPrerelease();

  if (prerelease === null) {
    log('No prerelease info in current tag. Skip.');
    process.exit();
  }

  log('Update versions to prerelease...');
  log(updatedPackages.join('\n'));
  await updateVersions(
    updatedPackages.map((pack) => {
      return {
        name: pack,
        prerelease,
      };
    }),
  );

  log('Updated versions to prerelease.');

  await NpmUtils.publish(updatedPackages, true);
};

export const publishRelease = async () => {
  const updatedPackages = await gitUtils.getUpdatedPackages();

  await NpmUtils.publish(updatedPackages, false);
};

export const getChangedPackages = async (base: string): Promise<string[]> => {
  const changedPackages = await getChangedFiles(base);

  return Array.from(changedPackages).map((pack) => {
    const [scope, name] = pack.split('/');

    return name;
  });
};

export const getChangedToolPackages = async (base: string) => {
  const changedTools = await getChangedTools(base);

  return Array.from(changedTools);
};

const sendReleaseChangelog = async (endpoints: string[]) => {
  const versionTag = await gitUtils.getCurrentTag();

  if (versionTag && endpoints) {
    const releaseChangelog = await Changelog.getRelease(versionTag);

    validateSlackIntegrationEnv(endpoints);

    await sendMessageAboutRelease(versionTag, releaseChangelog, endpoints);
  }
};

export const publishTool = async (toolArg: string) => {
  const tool = toolArg.trim();
  const toolPath = NpmUtils.getPackagePath(tool);

  if (!toolPath) {
    log(`Unable to query tool path for ${tool}...`);

    process.exit(1);
  }

  const prevReleaseTag = await gitUtils.getPrevReleaseToolsTag(tool);
  const prevReleaseVersion = prevReleaseTag.replace(`tools/${tool}_`, '') as `${number}.${number}.${number}`;

  const packages = new Package();
  await packages.collectPackageBy(toolPath);

  const changelog = new Changelog(`tools/${tool}_`, prevReleaseVersion, packages.list);
  await changelog.collectFromHistory();

  await packages.updateVersions(changelog.data);
  await gitUtils.initNewToolsRelease(changelog.data.version, packages.list);

  NpmUtils.publish([tool]);
};

export {
  formatMarkdown,
  publishReleaseNotes,
  getUnlockedPrerelease,
  sendReleaseChangelog,
  Package,
};

export type {
  ChangelogChangeLabel,
  ChangelogItem,
};
