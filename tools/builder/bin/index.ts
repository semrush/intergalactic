#!/usr/bin/env tsm

import { rm } from 'node:fs/promises';
import { resolve as resolvePath } from 'path';
import { fileURLToPath } from 'url';

import execa from 'execa';
import mri from 'mri';

const argv = mri<{
  source: string;
  modules: string;
  dir: string;
  coreUtils: string;
  typesOnly: string;
}>(process.argv.slice(2), {
  default: {
    source: 'ts',
  },
});

const babelPresetPackagePath = resolvePath(
  fileURLToPath(import.meta.url),
  '../../../babel-preset-ui',
);
const workingDir = process.cwd();
process.chdir(babelPresetPackagePath);

const makeCommand: Record<string, (...args: any[]) => string> = {
  CLEANUP: () => `${workingDir}/lib`,
  // TODO: Remove it when the project migrate to incremental TS build
  CLEANUP_TS_BUILD_INFO: () => `${workingDir}/tsconfig.tsbuildinfo`,
  TYPES: (output: string) =>
    `tsc --emitDeclarationOnly --project ${workingDir}/tsconfig.json --outDir ${workingDir}/lib/${output}`,
  COPY_TYPES: (output: string) =>
    `mkdir -p ${workingDir}/lib/${output} && find ${workingDir}/src -type f -name "*.d.ts" -exec cp {} ${workingDir}/lib/${output} ";"`,
  BABEL: (output: string, babelArgs: string) =>
    `pnpm babel ${workingDir}/src --out-dir ${workingDir}/lib/${output} ${babelArgs}`,
  CORE_UTILS: (output: string, babelArgs) => {
    return `pnpm babel ${workingDir}/src/index.ts --out-dir ${workingDir}/lib ${babelArgs} &&
    pnpm babel ${workingDir}/src/coreFactory.tsx --out-dir ${workingDir}/lib ${babelArgs} &&
    pnpm babel ${workingDir}/src/utils --out-dir ${workingDir}/lib/utils ${babelArgs} &&
    pnpm babel ${workingDir}/src/decorators --out-dir ${workingDir}/lib/decorators ${babelArgs} &&
    pnpm babel ${workingDir}/src/core-types --out-dir ${workingDir}/lib/core-types ${babelArgs} &&
    pnpm babel ${workingDir}/src/enhancement --out-dir ${workingDir}/lib/enhancement ${babelArgs} &&
    pnpm babel ${workingDir}/src/styled --out-dir ${workingDir}/lib/styled ${babelArgs} &&
    pnpm babel ${workingDir}/src/register.tsx --out-dir ${workingDir}/lib ${babelArgs} &&
    pnpm babel ${workingDir}/src/LastInteractionType.ts --out-dir ${workingDir}/lib ${babelArgs}`;
  },
};

type ArgumentTypes<F extends Function> = F extends (...args: infer A) => any ? A : never;

const runCommand = async <Command extends keyof typeof makeCommand>(
  commandName: Command,
  ...args: ArgumentTypes<typeof makeCommand[Command]>
) => {
  return await execa.commandSync(makeCommand[commandName].apply(null, args), { shell: true });
};

const MAP_BABEL_ENV: Record<string, string> = {
  cjs: 'commonjs',
  es6: 'es6',
};

console.log(`running builder from dir ${workingDir}\n`);

await rm(makeCommand.CLEANUP(), { recursive: true, force: true }).catch((err) => {});
// TODO: Remove it when the project migrate to incremental TS build
await rm(makeCommand.CLEANUP_TS_BUILD_INFO(), { force: true }).catch((err) => {});

if (process.platform === 'win32') process.exit(0);

const source = argv.source.split(',');

if (argv.typesOnly) {
  if (source.includes('jsx') || source.includes('js')) await runCommand('COPY_TYPES', 'types');
  if (source.includes('tsx') || source.includes('ts')) await runCommand('TYPES', 'types');
} else if (argv.modules) {
  const envName = MAP_BABEL_ENV[argv.modules];
  await runCommand(
    'BABEL',
    '',
    `--extensions .ts,.tsx,.js,.jsx --ignore **/*.d.ts --presets @semcore/babel-preset-ui --no-babelrc --source-maps --copy-files --env-name=${envName}`,
  );
  if (argv.modules === 'cjs') {
    const mjsImportsBabelrc = resolvePath(
      fileURLToPath(import.meta.url),
      '../../mjs-imports-babelrc.js',
    );
    await runCommand(
      'BABEL',
      '',
      `--extensions .ts,.tsx,.js,.jsx --ignore **/*.d.ts --presets ${mjsImportsBabelrc} --no-babelrc --source-maps --copy-files --out-file-extension .mjs --env-name=es6`,
    );
  }
  if (source.includes('jsx') || source.includes('js')) await runCommand('COPY_TYPES', '');
  if (source.includes('tsx') || source.includes('ts')) await runCommand('TYPES', '');
} else if (argv.coreUtils) {
  await runCommand(
    'CORE_UTILS',
    '',
    '--extensions .ts,.tsx,.js,.jsx --ignore **/*.d.ts --presets @semcore/babel-preset-ui --no-babelrc --source-maps --copy-files --env-name=commonjs',
  );

  const mjsImportsBabelrc = resolvePath(
    fileURLToPath(import.meta.url),
    '../../mjs-imports-babelrc.js',
  );
  await runCommand(
    'CORE_UTILS',
    '',
    `--extensions .ts,.tsx,.js,.jsx --ignore **/*.d.ts --presets ${mjsImportsBabelrc} --no-babelrc --source-maps --copy-files --out-file-extension .mjs --env-name=es6`,
  );

  await runCommand('TYPES', '');
} else {
  await runCommand(
    'BABEL',
    'cjs',
    '--extensions .ts,.tsx,.js,.jsx --ignore **/*.d.ts --presets @semcore/babel-preset-ui --no-babelrc --source-maps --copy-files --env-name=commonjs',
  );
  await runCommand(
    'BABEL',
    'es6',
    '--extensions .ts,.tsx,.js,.jsx --ignore **/*.d.ts --presets @semcore/babel-preset-ui --no-babelrc --source-maps --copy-files --env-name=es6',
  );
  if (source.includes('jsx') || source.includes('js')) await runCommand('COPY_TYPES', 'types');
  if (source.includes('tsx') || source.includes('ts')) await runCommand('TYPES', 'types');
}
