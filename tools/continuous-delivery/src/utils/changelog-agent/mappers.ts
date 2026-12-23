import type { Token } from 'marked-ast';
import { parse as parseMarkdown } from 'marked-ast';
import semver from 'semver';

import type { ChangelogChange, CollectedChangelog, IncrementType, ReleaseVersion } from '../changelog';
import type { ChangelogResponse } from './schema';

const incrementOrder: IncrementType[] = ['patch', 'minor', 'major'];

const maxIncrement = (...types: IncrementType[]): IncrementType =>
  types.reduce((acc, type) => (incrementOrder.indexOf(type) > incrementOrder.indexOf(acc) ? type : acc), 'patch');

const toFormatted = (description: string): (string | Token)[] => {
  const [first] = parseMarkdown(description.trim());

  if (first?.type === 'paragraph' && Array.isArray(first.text)) {
    return first.text;
  }

  return [description.trim()];
};

const labelIncrement = (label: ChangelogChange['label']): IncrementType => {
  if (label === 'BREAK') return 'major';
  if (label === 'Added') return 'minor';
  return 'patch';
};

export const responseToCollectedChangelog = (
  response: ChangelogResponse,
  prevVersion: ReleaseVersion,
  changedPackages: string[],
  tagPrefix: string,
): CollectedChangelog => {
  const allowedNames = new Set(changedPackages);
  const unknown = Object.keys(response.components).filter((name) => !allowedNames.has(name));

  if (unknown.length > 0) {
    throw new Error(`Changelog agent returned packages without src changes: ${unknown.join(', ')}`);
  }

  const components: CollectedChangelog['components'] = {};

  for (const [name, { incrementType, changelog }] of Object.entries(response.components)) {
    const changes: ChangelogChange[] = changelog.map(({ label, description }) => ({
      label,
      description: description.trim(),
      descriptionFormatted: toFormatted(description),
    }));

    components[name] = {
      incrementType: maxIncrement(incrementType, ...changes.map((change) => labelIncrement(change.label))),
      changelog: changes,
    };
  }

  const releaseIncrement = maxIncrement(...Object.values(components).map((component) => component.incrementType));
  const version = semver.inc(prevVersion, releaseIncrement);

  if (!version) {
    throw new Error(`Unable to increment ${prevVersion} by ${releaseIncrement}`);
  }

  return { version: `${tagPrefix}${version}`, components };
};
