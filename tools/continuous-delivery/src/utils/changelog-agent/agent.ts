import { responseToCollectedChangelog } from './mappers';
import { buildChangelogPrompt, buildRulesPrompt } from './prompt';
import type { ChangelogResponse } from './schema';
import type { AgentChangelog, AgentContext } from './types';
import { getPackagesWithSourceChanges } from './utils';
import { log } from '../../utils';

const runAgent = (prompt: string, rulesPrompt: string): ChangelogResponse => {
  /*
    TODO: configure agent
    1. Initialize CLU
    2. Output format and schema
    3. Rules propmpt
    4. Available and approved tools (restrict as much as possible)
    5. Handle agent response through zod's ChangelogSchema
  */

  return { components: {}, notes: '' };
};

export const getAgentGeneratedChangelog = async ({
  target,
  fromRef,
  prevVersion,
  packages,
}: AgentContext): Promise<AgentChangelog> => {
  const changedPackages = await getPackagesWithSourceChanges(target, fromRef, packages);

  if (changedPackages.length === 0) {
    return {
      changelog: { version: `${target.tagPrefix}${prevVersion}`, components: {} },
      notes: `No changes in ${target.sourcePaths.join(', ')}, agent was not run.`,
    };
  }

  log(`Packages with changes: ${changedPackages.join(', ')}`);

  const prompt = buildChangelogPrompt(target, fromRef, changedPackages);
  const response = runAgent(prompt, buildRulesPrompt(target));

  return {
    changelog: responseToCollectedChangelog(response, prevVersion, changedPackages, target.tagPrefix),
    notes: response.notes,
  };
};
