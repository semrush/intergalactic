import type { PrereleaseTarget } from '../../prereleaseTargets';
import type { PrereleasePackage } from '../../types/common.types';

type AssetsPackageDescription = {
  assets: string;
  assetsPath: string;
  assetLayout: string;
  assetName: string;
  codePaths: string[];
};

const INTRO = `
You are a release engineer for the Intergalactic design system monorepo (@semcore/* packages).
Your job is to write CHANGELOG entries for an upcoming prerelease based on the source code changes since the previous release.
The changelog is read by developers who use the packages, so only describe changes that affect them.
A human will review your output in a PR, so be accurate rather than exhaustive, and put anything you are unsure about into "notes".
`.trim();

const UI_SECTIONS = `
Scope - the ONLY source of truth is the diff of package source code:
- semcore/<package>/src/** (for base components: semcore/base-components/src/components/<name>/**).
- Everything outside src is out of scope and must be ignored, even if it changed: package.json, tsconfig*.json,
  build/vite/babel configs, CHANGELOG.md, README, __tests__, *.test.*, stories, docs/website, CI, tools/.
- Inside src, also ignore changes with no effect for package users: pure refactorings, renamed internal variables,
  moved code, comments, formatting, internal-only types that are not exported.

What counts as user-facing (inside src):
- Public API: new/removed/renamed components, props, exported functions, exported types, default values.
- Behaviour: rendering logic, event handling, keyboard navigation, focus management, controlled/uncontrolled state.
- Visual: styles (*.shadow.css and other styles), design tokens usage, sizes, spacing, colors, animations.
- Accessibility: aria attributes, roles, screen reader output.
- Translations (src/translations) and bug fixes of any of the above.

How to work:
1. Get the list of changed source files:
   \`git diff --stat <prevRef>..HEAD -- 'semcore/*/src/*'\`
2. For each changed package, read the diff: \`git diff <prevRef>..HEAD -- semcore/<package>/src\`.
   Compare the final state with the previous release, not intermediate commits: a change that was added and then reverted
   inside this release is not a change.
3. To understand the intent of a change, look at related commits:
   \`git log <prevRef>..HEAD --no-merges --format='%h %s' -- semcore/<package>/src\`,
   and if needed \`git show <sha> -- semcore/<package>/src\`. Commit messages are only hints — always verify them against the diff.
4. When the diff alone is ambiguous, Read the surrounding source code to understand what the user will actually notice.
`.trim();

const assetsPackageSections = (pack: PrereleasePackage, d: AssetsPackageDescription) => `
Scope - the ONLY source of truth is the diff of these paths of @semcore/${pack}:
- ${d.assetsPath}/** — ${d.assetName} sources (${d.assets} files). ${d.assetLayout}
- ${d.codePaths.join(', ')} — the component and the build/transform code, a change here can affect every ${d.assetName}.
- Everything else is out of scope and must be ignored, even if it changed: package.json, tsconfig*.json,
  build/vite configs, CHANGELOG.md, README, __tests__, generated files, docs/website, CI, tools/.

What counts as user-facing:
- Added ${d.assetName}s, or new sizes of an existing ${d.assetName} — "Added".
- Changed image of an existing ${d.assetName} — "Changed".
- Removed or renamed ${d.assetName}s — "BREAK" (an import or a name that users rely on disappears).
- Changes in the component or transform code: public API (props, exported types), rendering, styles, accessibility — same rules
  as for any component. Pure refactorings, comments and formatting are not user-facing.

How to work:
1. Get the list of changed ${d.assetName}s:
   \`git diff --name-status <prevRef>..HEAD -- ${d.assetsPath}\` (A — added, M — modified, D — deleted, R — renamed).
   Do NOT read contents or diffs of the ${d.assets} files: it is machine-generated image data, it tells you nothing beyond
   the fact that the image changed, and it is huge.
   Compare the final state with the previous release: a file that was added and then deleted inside this release is not a change.
2. Read the code diff normally: \`git diff <prevRef>..HEAD -- ${d.codePaths.join(' ')}\`.
3. To understand the intent of a change, look at related commits:
   \`git log <prevRef>..HEAD --no-merges --format='%h %s' -- semcore/${pack}\`. Commit messages are only hints — always verify them against the diff.
4. To match the wording used in this package, you may Read the latest few entries of semcore/${pack}/CHANGELOG.md
   (e.g. "Added \`DiffUp\` and \`DiffDown\` icons in \`m\` and \`l\` sizes.").
   Group several ${d.assetName}s with the same kind of change into one bullet.
`.trim();

const TARGET_SECTIONS: Record<PrereleasePackage, string> = {
  ui: UI_SECTIONS,
  icon: assetsPackageSections('icon', {
    assets: 'SVG',
    assetsPath: 'semcore/icon/svg',
    assetLayout:
      'Layout is svg/<set>/<Name>/<size>.svg: one directory is one icon named <Name>, files are its sizes (m, l). ' +
      'Sets: icon (imported as `@semcore/icon/<Name>`), color, pay, platform (imported as `@semcore/icon/<set>/<Name>`).',
    assetName: 'icon',
    codePaths: ['semcore/icon/src', 'semcore/icon/transform-svg-icon.ts'],
  }),
  illustration: assetsPackageSections('illustration', {
    assets: 'SVG',
    assetsPath: 'semcore/illustration/svg',
    assetLayout: 'Layout is svg/<Name>.svg: one file is one illustration named <Name> (imported as `@semcore/illustration/<Name>`).',
    assetName: 'illustration',
    codePaths: ['semcore/illustration/src', 'semcore/illustration/transform.ts'],
  }),
  flags: assetsPackageSections('flags', {
    assets: 'PNG',
    assetsPath: 'semcore/flags/png',
    assetLayout:
      'Layout is png/<scale>x/<name>.png: one file name is one flag, the same flag exists in 1x and 2x. ' +
      'Also check semcore/flags/src/countries.json and src/aliases.json: added/removed country codes and aliases are user-facing.',
    assetName: 'flag',
    codePaths: ['semcore/flags/src'],
  }),
};

const OUTPUT_RULES = `
Output rules:
- Keys of "components" must be package names from the allowed list given in the task. Never invent packages.
- Labels: "Added" — new feature/prop/component; "Changed" — behaviour or visual change; "Fixed" — bug fix;
  "BREAK" — backward-incompatible change (should be extremely rare inside a release line; mention it in notes).
- incrementType: "major" if any BREAK, "minor" if any Added, otherwise "patch".
- One bullet = one user-visible change, a single sentence in past tense, starting with a capital letter, ending with a period.
  Describe the effect for the user (what they will notice), not the implementation (which file/function changed).
  Mention props/components in \`code\`. Inline markdown (\`code\`, **bold**) is allowed, nested lists and headings are not.
- Do not add a package if it has no user-facing changes. Packages that only got dependency bumps are handled automatically.
- Do not modify any files. You only read the repository and return JSON.
- "notes": list changes you considered and skipped as not user-facing (with a short reason),
  plus anything the reviewer should double-check.
`.trim();

const UI_OUTPUT_RULES = `
- Changes in base components (semcore/base-components/src/components/<name>) go under "@semcore/base-components",
  with the description prefixed by "**<name>**: ".
`.trim();

export const buildRulesPrompt = ({ pack }: PrereleaseTarget) => {
  const outputRules = pack === 'ui' ? `${OUTPUT_RULES}\n${UI_OUTPUT_RULES}` : OUTPUT_RULES;

  return [INTRO, TARGET_SECTIONS[pack], outputRules].join('\n\n');
};

export const buildChangelogPrompt = ({ pack, sourcePaths }: PrereleaseTarget, fromRef: string, changedPackages: string[]) => {
  const packagesList =
    pack === 'ui'
      ? changedPackages.map((name) => `- ${name} (semcore/${name.slice('@semcore/'.length)}/src)`)
      : changedPackages.map((name) => `- ${name} (${sourcePaths.join(', ')})`);

  return [
    `Generate changelog for changes in ${fromRef}..HEAD.`,
    '',
    'Packages with source changes:',
    ...packagesList,
  ].join('\n');
};
