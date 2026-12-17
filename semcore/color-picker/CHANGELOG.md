# Changelog

CHANGELOG.md standards are inspired by [keepachangelog.com](https://keepachangelog.com/en/1.0.0/).

## [18.0.3] - 2026-12-17

### Changed

- Added a 2px border-radius for the trigger focus outline.
- Reduced the `InputColor` focus outline from 2px to 1px.

## [18.0.1] - 2026-11-02

### Changed

- Default colors now resolve without the base token list attached.

## [18.0.0] - 2026-10-08

### BREAK

- Changed the default palette from hexadecimal colors to CSS token names
such as `--blue-400`. Update code that compares or stores default
palette values as hex strings, or supply an explicit hex palette.
- New theme applied.

### Added

- Added support for CSS token values in palette items and the default
trigger.

### Changed

- Enlarged palette swatches to 32px and updated palette spacing and the
custom color input layout.

## [17.2.1] - 2026-06-26

### Fixed

- Outline has a shimmering black color.
- Incorrect processing of oklch values.

## [17.2.0] - 2026-06-05

### Added

- Links to the API and examples in the docs.

### Fixed

- Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSColorPicker/NSPaletteManager` namespaces.

## [17.1.0] - 2026-05-13

### Added

- New brand theme.

## [17.0.1] - 2026-04-16

### Fixed

- Build processing to correct extract styles.

## [17.0.0] - 2026-04-15

### BREAK

- New major version.

## [16.1.13] - 2025-12-18

### Fixed

- Missing translations

## [16.1.12] - 2025-11-14

### Fixed

- Issue with `svg` in `ColorPicker.Trigger` and `ColorPicker.Item`.
- `size` property didn't apply for the `PaletteManager.InputColor`.
- Incorrect types for `PaletteManager`.
- Validation issues in `PaletteManager.InputColor`.
- "Blocked aria-hidden on an element" accessibility error for `ChevronDownM`.
- `PaletteManager`'s add button active/hover states.

## [16.1.11] - 2025-10-29

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.10 ~> 16.0.11], `@semcore/tooltip` [16.0.10 ~> 16.0.11], `@semcore/icon` [16.5.1 ~> 16.7.2], `@semcore/base-components` [16.4.0 ~> 16.4.1]).

## [16.1.10] - 2025-10-06

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.9 ~> 16.0.10], `@semcore/dropdown` [16.0.9 ~> 16.1.0], `@semcore/input` [16.0.9 ~> 16.1.0], `@semcore/base-components` [16.2.3 ~> 16.4.0]).

## [16.1.9] - 2025-09-17

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.8 ~> 16.0.9], `@semcore/base-components` [16.2.2 ~> 16.2.3]).

## [16.1.8] - 2025-09-05

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.7 ~> 16.0.8], `@semcore/icon` [16.6.0 ~> 16.7.0], `@semcore/base-components` [16.2.1 ~> 16.2.2]).

## [16.1.7] - 2025-08-29

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.6 ~> 16.0.7], `@semcore/dropdown` [16.0.6 ~> 16.0.7], `@semcore/icon` [16.5.0 ~> 16.6.0], `@semcore/base-components` [16.2.0 ~> 16.2.1]).

## [16.1.6] - 2025-08-07

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.5 ~> 16.0.6], `@semcore/icon` [16.4.0 ~> 16.5.0], `@semcore/base-components` [16.1.2 ~> 16.2.0]).

## [16.1.5] - 2025-07-23

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.4 ~> 16.0.5], `@semcore/tooltip` [16.0.4 ~> 16.0.5], `@semcore/icon` [16.2.3 ~> 16.4.0], `@semcore/input` [16.0.4 ~> 16.0.5], `@semcore/base-components` [16.1.1 ~> 16.1.2]).

## [16.1.4] - 2025-07-04

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.3 ~> 16.0.4], `@semcore/tooltip` [16.0.3 ~> 16.0.4], `@semcore/icon` [16.2.2 ~> 16.2.3], `@semcore/base-components` [16.1.0 ~> 16.1.1]).

## [16.1.3] - 2025-06-23

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.2 ~> 16.0.3], `@semcore/dropdown` [16.0.2 ~> 16.0.3], `@semcore/base-components` [16.0.2 ~> 16.1.0]).

## [16.1.2] - 2025-06-16

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.1 ~> 16.0.2], `@semcore/divider` [16.0.1 ~> 16.0.2], `@semcore/dropdown` [16.0.1 ~> 16.0.2], `@semcore/base-components` [16.0.1 ~> 16.0.2]).

## [16.1.1] - 2025-05-30

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [16.0.0 ~> 16.0.1], `@semcore/icon` [16.1.0 ~> 16.2.0], `@semcore/base-components` [16.0.0 ~> 16.0.1]).

## [16.1.0] - 2025-05-23

### Changed

- Version minor update due to children dependencies update (`@semcore/icon` [16.0.0 ~> 16.1.0]).

## [16.0.0] - 2025-05-19

### Break

- replaced `keyboardFocusEnhance` with `:focus-visible` CSS pseudo-class.

### Deprecated

- `Item` element for `ColorPicker.Colors` and `PaletteManager.Colors`.

## [2.45.2] - 2025-05-13

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.43.2 ~> 5.43.3], `@semcore/utils` [4.48.4 ~> 4.48.5]).

## [2.45.1] - 2025-05-09

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.43.1 ~> 5.43.2], `@semcore/icon` [4.61.0 ~> 4.62.0], `@semcore/utils` [4.48.2 ~> 4.48.4]).

## [2.45.0] - 2025-04-11

### Changed

- Version minor update due to children dependencies update (`@semcore/icon` [4.60.2 ~> 4.61.0]).

## [2.44.1] - 2025-04-04

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.43.0 ~> 5.43.1], `@semcore/utils` [4.48.1 ~> 4.48.2]).

## [2.44.0] - 2025-03-28

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.42.1 ~> 5.43.0]).

## [2.43.1] - 2025-03-20

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.42.0 ~> 5.42.1], `@semcore/icon` [4.60.0 ~> 4.60.1], `@semcore/utils` [4.48.0 ~> 4.48.1]).

## [2.43.0] - 2025-03-14

### Added

- Build for ESM.

## [2.42.2] - 2025-02-05

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.41.1 ~> 5.41.2], `@semcore/flex-box` [5.40.0 ~> 5.40.1], `@semcore/utils` [4.45.0 ~> 4.45.1]).

## [2.42.1] - 2025-02-05

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.41.0 ~> 5.41.1], `@semcore/icon` [4.56.0 ~> 4.57.0]).

## [2.42.0] - 2025-02-03

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.40.3 ~> 5.41.0], `@semcore/utils` [4.44.1 ~> 4.45.0]).

## [2.41.8] - 2025-01-21

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.40.2 ~> 5.40.3], `@semcore/dropdown` [4.42.0 ~> 4.42.1], `@semcore/icon` [4.53.1 ~> 4.55.0]).

## [2.41.7] - 2024-12-30

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.40.1 ~> 5.40.2], `@semcore/dropdown` [4.41.7 ~> 4.42.0], `@semcore/tooltip` [6.47.0 ~> 6.47.1], `@semcore/utils` [4.44.0 ~> 4.44.1]).

## [2.41.6] - 2024-12-09

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.40.0 ~> 5.40.1], `@semcore/dropdown` [4.41.5 ~> 4.41.7]).

## [2.41.5] - 2024-11-29

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.39.4 ~> 5.40.0], `@semcore/dropdown` [4.41.3 ~> 4.41.5], `@semcore/flex-box` [5.38.2 ~> 5.39.0], `@semcore/utils` [4.43.3 ~> 4.44.0]).

## [2.41.4] - 2024-11-22

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.39.3 ~> 5.39.4], `@semcore/dropdown` [4.41.2 ~> 4.41.3], `@semcore/utils` [4.43.2 ~> 4.43.3]).

## [2.41.3] - 2024-11-18

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.39.2 ~> 5.39.3], `@semcore/tooltip` [6.46.1 ~> 6.46.2]).

## [2.41.2] - 2024-11-05

### Fixed

- Display `Hint` on focused `Color.Item`.

## [2.41.1] - 2024-11-01

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.39.0 ~> 5.39.1], `@semcore/icon` [4.51.0 ~> 4.52.0], `@semcore/utils` [4.42.0 ~> 4.43.0]).

## [2.41.0] - 2024-10-28

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.38.0 ~> 5.39.0], `@semcore/utils` [4.41.0 ~> 4.42.0]).

## [2.40.4] - 2024-10-15

### Fixed

- Types for enhances.

## [2.40.3] - 2024-10-11

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.37.2 ~> 5.37.3], `@semcore/icon` [4.47.0 ~> 4.48.0], `@semcore/utils` [4.38.0 ~> 4.39.0]).

## [2.40.2] - 2024-10-04

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.37.1 ~> 5.37.2], `@semcore/dropdown` [4.37.1 ~> 4.38.0], `@semcore/utils` [4.36.2 ~> 4.38.0]).

## [2.40.1] - 2024-09-27

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.37.0 ~> 5.37.1], `@semcore/icon` [4.45.0 ~> 4.46.0], `@semcore/utils` [4.36.0 ~> 4.36.2]).

## [2.40.0] - 2024-09-20

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.36.0 ~> 5.37.0], `@semcore/utils` [4.35.0 ~> 4.36.0]).

## [2.39.5] - 2024-08-28

### Fixed

- `role` and `aria-*` attributes on Trigger, Popper and Color items.
- Description for delete colors from custom palette.

## [2.39.4] - 2024-08-23

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.35.1 ~> 5.35.2], `@semcore/dropdown` [4.36.1 ~> 4.36.3], `@semcore/icon` [4.43.2 ~> 4.44.0]).

## [2.39.3] - 2024-08-12

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.35.0 ~> 5.35.1]).

## [2.39.2] - 2024-08-05

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.34.1 ~> 5.35.0], `@semcore/dropdown` [4.35.1 ~> 4.36.0], `@semcore/utils` [4.32.1 ~> 4.32.2]).

## [2.39.1] - 2024-07-30

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.34.0 ~> 5.34.1], `@semcore/utils` [4.32.0 ~> 4.32.1]).

## [2.39.0] - 2024-07-26

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.33.0 ~> 5.34.0], `@semcore/divider` [4.29.0 ~> 4.30.0], `@semcore/utils` [4.31.0 ~> 4.32.0]).

## [2.38.0] - 2024-07-17

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.32.0 ~> 5.33.0]).

## [2.37.0] - 2024-07-13

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.31.1 ~> 5.32.0], `@semcore/icon` [4.41.0 ~> 4.42.0], `@semcore/utils` [4.30.0 ~> 4.31.0]).

## [2.36.1] - 2024-07-05

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.31.0 ~> 5.31.1], `@semcore/icon` [4.39.1 ~> 4.41.0]).

## [2.36.0] - 2024-06-26

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.30.0 ~> 5.31.0], `@semcore/icon` [4.38.0 ~> 4.39.1], `@semcore/utils` [4.29.0 ~> 4.30.0]).

## [2.35.1] - 2024-06-14

### Changed

- Version patch update due to children dependencies update (`@semcore/dropdown` [4.32.0 ~> 4.32.2]).

## [2.35.0] - 2024-06-13

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.29.1 ~> 5.30.0], `@semcore/utils` [4.28.2 ~> 4.29.0]).

## [2.34.3] - 2024-06-12

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.29.0 ~> 5.29.1], `@semcore/icon` [4.36.1 ~> 4.37.0], `@semcore/utils` [4.28.1 ~> 4.28.2]).

## [2.34.2] - 2024-06-07

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.28.1 ~> 5.29.0], `@semcore/input` [4.28.1 ~> 4.28.2]).

## [2.34.1] - 2024-05-28

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.28.0 ~> 5.28.1], `@semcore/utils` [4.28.0 ~> 4.28.1]).

## [2.34.0] - 2024-05-23

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.27.0 ~> 5.28.0], `@semcore/utils` [4.27.0 ~> 4.28.0]).

## [2.33.0] - 2024-05-22

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.26.1 ~> 5.27.0], `@semcore/utils` [4.26.2 ~> 4.27.0]).

## [2.32.1] - 2024-05-17

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.26.0 ~> 5.26.1], `@semcore/utils` [4.26.1 ~> 4.26.2]).

## [2.32.0] - 2024-05-17

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.25.0 ~> 5.26.0], `@semcore/utils` [4.25.0 ~> 4.26.1]).

## [2.31.0] - 2024-05-16

### Changed

- Version patch update due to children dependencies update (`@semcore/input` [4.24.0 ~> 4.24.1]).

## [2.30.0] - 2024-04-29

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.23.2 ~> 5.24.0], `@semcore/utils` [4.23.2 ~> 4.24.0]).

## [2.29.2] - 2024-04-22

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.23.1 ~> 5.23.2], `@semcore/utils` [4.23.1 ~> 4.23.2]).

## [2.29.1] - 2024-04-16

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.23.0 ~> 5.23.1], `@semcore/utils` [4.23.0 ~> 4.23.1]).

## [2.29.0] - 2024-04-15

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.22.2 ~> 5.23.0], `@semcore/utils` [4.22.2 ~> 4.23.0]).

## [2.28.3] - 2024-04-03

### Fixed

- Referencing `label` tag support.

## [2.28.2] - 2024-04-10

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.22.1 ~> 5.22.2], `@semcore/utils` [4.22.1 ~> 4.22.2]).

## [2.28.1] - 2024-04-09

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.22.0 ~> 5.22.1], `@semcore/utils` [4.22.0 ~> 4.22.1]).

## [2.28.0] - 2024-03-27

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.21.1 ~> 5.22.0], `@semcore/utils` [4.21.1 ~> 4.22.0]).

## [2.27.1] - 2024-03-26

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.21.0 ~> 5.21.1], `@semcore/utils` [4.21.0 ~> 4.21.1]).

## [2.27.0] - 2024-03-22

### Changed

- Version minor update due to children dependencies update (`@semcore/icon` [4.28.0 ~> 4.29.0]).

## [2.26.0] - 2024-03-15

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.20.5 ~> 5.21.0], `@semcore/icon` [4.27.1 ~> 4.28.0], `@semcore/utils` [4.20.5 ~> 4.21.0]).

## [2.25.4] - 2024-03-05

### Changed

- Use `event.key` instead of `event.code`.

## [2.25.3] - 2024-03-01

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.20.3 ~> 5.20.4], `@semcore/icon` [4.26.1 ~> 4.27.0], `@semcore/utils` [4.20.3 ~> 4.20.4]).

## [2.25.2] - 2024-02-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.20.2 ~> 5.20.3], `@semcore/utils` [4.20.2 ~> 4.20.3]).

## [2.25.1] - 2024-02-16

### Changed

- Version prepatch update due to children dependencies update (`@semcore/dropdown` [4.19.2 ~> 4.19.3]).

## [2.25.0] - 2024-02-13

### Changed

- Color palette items are clickable by `Space` now (along with `Enter` as before).

## [2.24.2] - 2024-02-09

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.20.1 ~> 5.20.2], `@semcore/icon` [4.24.1 ~> 4.25.0], `@semcore/utils` [4.20.1 ~> 4.20.2]).

## [2.24.1] - 2024-02-06

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.20.0 ~> 5.20.1], `@semcore/flex-box` [5.18.0 ~> 5.19.0], `@semcore/input` [4.20.0 ~> 4.20.1], `@semcore/utils` [4.20.0 ~> 4.20.1]).

## [2.24.0] - 2024-02-01

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.19.1 ~> 5.20.0], `@semcore/utils` [4.19.1 ~> 4.20.0]).

## [2.23.1] - 2024-02-01

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.19.0 ~> 5.19.1], `@semcore/utils` [4.19.0 ~> 4.19.1]).

## [2.23.0] - 2024-01-31

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.18.0 ~> 5.19.0], `@semcore/utils` [4.18.0 ~> 4.19.0]).

## [2.22.0] - 2024-01-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.17.0 ~> 5.18.0], `@semcore/utils` [4.17.0 ~> 4.18.0]).

## [2.21.0] - 2024-01-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.16.0 ~> 5.17.0], `@semcore/core` [2.13.1 ~> 2.14.0]).

## [2.20.2] - 2024-01-15

### Changed

- Version prepatch update due to children dependencies update (`@semcore/icon` [4.20.1 ~> 4.20.2]).

## [2.20.1] - 2024-01-10

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.15.0 ~> 5.16.0], `@semcore/utils` [4.16.0 ~> 4.16.2]).

## [2.20.0] - 2023-12-22

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.14.1 ~> 5.15.0], `@semcore/utils` [4.15.1 ~> 4.16.0]).

## [2.19.2] - 2023-12-19

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.14.0 ~> 5.14.1], `@semcore/utils` [4.15.0 ~> 4.15.1], `@semcore/core` [2.12.0 ~> 2.12.1]).

## [2.19.1] - 2023-12-07

### Fixed

- `d.ts` output.

## [2.19.0] - 2023-12-06

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.13.0 ~> 5.14.0], `@semcore/dropdown` [4.12.0 ~> 4.13.0], `@semcore/core` [2.11.0 ~> 2.12.0]).

## [2.18.0] - 2023-12-04

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.12.0 ~> 5.13.0], `@semcore/utils` [4.13.0 ~> 4.14.0]).

## [2.17.0] - 2023-11-24

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.11.3 ~> 5.12.0], `@semcore/utils` [4.10.3 ~> 4.13.0], `@semcore/core` [2.9.2 ~> 2.10.0]).

## [2.16.2] - 2023-11-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.11.2 ~> 5.11.3], `@semcore/utils` [4.10.2 ~> 4.10.3]).

## [2.16.1] - 2023-11-14

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.11.1 ~> 5.11.2]).

## [2.16.0] - 2023-11-13

### Changed

- Version preminor update due to children dependencies update (`@semcore/icon` [4.15.0 ~> 4.16.0]).

## [2.15.0] - 2023-11-10

### Changed

- Version preminor update due to children dependencies update (`@semcore/icon` [4.14.1 ~> 4.15.0]).

## [2.14.1] - 2023-11-09

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.11.0 ~> 5.11.1], `@semcore/utils` [4.10.1 ~> 4.10.2]).

## [2.14.0] - 2023-11-06

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.10.0 ~> 5.11.0], `@semcore/icon` [4.13.0 ~> 4.14.0], `@semcore/utils` [4.9.0 ~> 4.10.1], `@semcore/core` [2.8.0 ~> 2.9.0]).

## [2.13.0] - 2023-10-27

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.9.3 ~> 5.10.0], `@semcore/icon` [4.12.0 ~> 4.13.0], `@semcore/utils` [4.8.4 ~> 4.9.0]).

## [2.12.0] - 2023-10-26

### Changed

- Version preminor update due to children dependencies update (`@semcore/icon` [4.11.2 ~> 4.12.0]).

## [2.11.3] - 2023-10-24

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.9.2 ~> 5.9.3], `@semcore/utils` [4.8.3 ~> 4.8.4]).

## [2.11.2] - 2023-10-16

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.9.1 ~> 5.9.2], `@semcore/utils` [4.8.2 ~> 4.8.3]).

## [2.11.1] - 2023-10-13

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.9.0 ~> 5.9.1]).

## [2.11.0] - 2023-10-10

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.8.5 ~> 5.9.0], `@semcore/flex-box` [5.7.5 ~> 5.8.0]).

## [2.10.0] - 2023-10-09

### Added

- `nl` locale support.

## [2.9.5] - 2023-10-06

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.8.4 ~> 5.8.5], `@semcore/utils` [4.8.1 ~> 4.8.2]).

## [2.9.4] - 2023-10-03

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.8.3 ~> 5.8.4], `@semcore/utils` [4.8.0 ~> 4.8.1]).

## [2.9.3] - 2023-10-02

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.8.2 ~> 5.8.3], `@semcore/icon` [4.9.2 ~> 4.10.0], `@semcore/utils` [4.7.2 ~> 4.8.0], `@semcore/core` [2.7.2 ~> 2.7.3]).

## [2.9.2] - 2023-09-20

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.8.1 ~> 5.8.2], `@semcore/core` [2.7.1 ~> 2.7.2]).

## [2.9.1] - 2023-09-20

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.8.0 ~> 5.8.1], `@semcore/utils` [4.7.0 ~> 4.7.1]).

## [2.9.0] - 2023-09-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/icon` [4.8.3 ~> 4.9.0]).

## [2.8.3] - 2023-09-13

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.7.3 ~> 5.8.0], `@semcore/icon` [4.8.2 ~> 4.8.3], `@semcore/utils` [4.6.3 ~> 4.7.0]).

## [2.8.2] - 2023-09-12

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.7.2 ~> 5.7.3], `@semcore/core` [2.6.2 ~> 2.6.3]).

## [2.8.1] - 2023-09-08

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.7.1 ~> 5.7.2], `@semcore/utils` [4.6.1 ~> 4.6.2]).

## [2.8.0] - 2023-09-05

### Changed

- Version preminor update due to children dependencies update (`@semcore/icon` [4.7.1 ~> 4.8.0]).

## [2.7.1] - 2023-09-05

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.7.0 ~> 5.7.1], `@semcore/core` [2.6.0 ~> 2.6.1]).

## [2.7.0] - 2023-09-04

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.6.0 ~> 5.7.0], `@semcore/core` [2.5.0 ~> 2.6.0]).

## [2.6.0] - 2023-08-28

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.5.1 ~> 5.6.0], `@semcore/utils` [4.4.1 ~> 4.5.0]).

## [2.5.1] - 2023-08-24

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.5.0 ~> 5.5.1], `@semcore/utils` [4.4.0 ~> 4.4.1]).

## [2.5.0] - 2023-08-23

### Changed

- Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

## [2.4.1] - 2023-08-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.3.0 ~> 5.3.1], `@semcore/core` [2.3.0 ~> 2.3.1]).

## [2.4.0] - 2023-08-18

### Changed

- Version preminor update due to children dependencies update (`@semcore/button` [5.2.2 ~> 5.3.0], `@semcore/utils` [4.2.0 ~> 4.3.0], `@semcore/core` [2.2.1 ~> 2.3.0]).

## [2.3.2] - 2023-08-18

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.2.1 ~> 5.2.2]).

## [2.3.1] - 2023-08-16

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.2.0 ~> 5.2.1], `@semcore/flex-box` [5.2.0 ~> 5.2.1], `@semcore/utils` [4.1.0 ~> 4.2.0], `@semcore/core` [2.2.0 ~> 2.2.1]).

## [2.3.0] - 2023-08-07

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.1.0 ~> 5.2.0], `@semcore/utils` [4.0.0 ~> 4.1.0]).

## [2.2.0] - 2023-08-01

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.0.1 ~> 5.1.0], `@semcore/flex-box` [5.0.0 ~> 5.1.0], `@semcore/icon` [4.1.0 ~> 4.2.0]).

## [2.1.0] - 2023-07-27

### Changed

- Use `event.key` instead of `event.code` for better support of non QWERTY keyboard layouts.

## [2.0.1] - 2023-07-24

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.0.0 ~> 5.0.1], `@semcore/input` [4.0.0 ~> 4.0.1]).

## [2.0.0] - 2023-07-17

### Break

- Strict, backward incompatible typings.

## [1.6.5] - 2023-06-30

## [1.6.4] - 2023-06-28

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [3.15.3 ~> 3.16.0]).

## [1.6.3] - 2023-06-27

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.4.7 ~> 4.4.8], `@semcore/utils` [3.53.4 ~> 3.54.0]).

## [1.6.2] - 2023-06-22

## [1.6.1] - 2023-06-14

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.4.6 ~> 4.4.7], `@semcore/utils` [3.53.3 ~> 3.53.4]).

## [1.6.0] - 2023-06-12

### Added

- Swedish (`sv`) locale support.

## [1.5.2] - 2023-06-12

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.4.5 ~> 4.4.6], `@semcore/utils` [3.53.2 ~> 3.53.3]).

## [1.5.1] - 2023-06-09

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.4.4 ~> 4.4.5], `@semcore/icon` [3.14.16 ~> 3.15.0], `@semcore/utils` [3.53.1 ~> 3.53.2]).

## [1.5.0] - 2023-06-09

### Added

- Polish (`pl`) locale support.

## [1.4.42] - 2023-06-07

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.4.3 ~> 4.4.4], `@semcore/input` [3.6.28 ~> 3.6.29], `@semcore/utils` [3.53.0 ~> 3.53.1]).

## [1.4.41] - 2023-05-31

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.4.2 ~> 4.4.3], `@semcore/utils` [3.52.0 ~> 3.53.0]).

## [1.4.40] - 2023-05-25

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.4.1 ~> 4.4.2], `@semcore/utils` [3.51.1 ~> 3.52.0]).

## [1.4.39] - 2023-05-24

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.4.0 ~> 4.4.1], `@semcore/utils` [3.51.0 ~> 3.51.1]).

## [1.4.38] - 2023-05-22

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.3.24 ~> 4.4.0], `@semcore/input` [3.5.25 ~> 3.6.25], `@semcore/utils` [3.50.7 ~> 3.51.0]).

## [1.4.37] - 2023-05-11

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.3.23 ~> 4.3.24], `@semcore/utils` [3.50.6 ~> 3.50.7]).

## [1.4.36] - 2023-05-04

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.3.22 ~> 4.3.23], `@semcore/divider` [3.2.21 ~> 3.2.22], `@semcore/utils` [3.50.5 ~> 3.50.6]).

## [1.4.33] - 2023-04-28

## [1.4.32] - 2023-04-24

## [1.4.31] - 2023-04-17

### Fixed

- Added `aria-hidden="true"` for input control because they are auxiliary.

## [1.4.30] - 2023-04-11

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.3.18 ~> 4.3.19]).

## [1.4.7] - 2023-01-19

### Fixed

- Removed font-family enforcement.

## [1.4.6] - 2023-01-18

### Fixed

- Fixed color picker display when using non-extended `<ColorPicker />`.

## [1.4.4] - 2023-01-10

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.3.3 ~> 4.3.4], `@semcore/utils` [3.44.1 ~> 3.44.2]).

## [1.4.0] - 2022-12-14

### Added

- Added internationalization of aria attributes.

## [1.3.1] - 2022-12-13

### Changed

- Added `react-dom` to peer dependencies.

## [1.3.0] - 2022-12-12

### Added

- Design tokens based theming.

## [1.2.7] - 2022-11-08

### Fixed

- Fixed screen readers support.

## [1.2.5] - 2022-10-28

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.2.2 ~> 4.2.3], `@semcore/icon` [3.1.1 ~> 3.1.2], `@semcore/utils` [3.40.0 ~> 3.40.0]).

## [1.2.0] - 2022-10-10

### Changed

- Added support for React 18 🔥
- Extended version range for dependency `@semcore/icons`.

## [1.1.10] - 2022-10-07

### Changed

- Remove unused dependency.

## [1.1.9] - 2022-10-06

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [2.32.2 ~> 2.33.0]).

## [1.1.5] - 2022-09-27

### Fixed

- Fixed paddings of addons in input.

## [1.1.4] - 2022-09-21

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [2.30.3 ~> 2.30.4]).

## [1.1.0] - 2022-09-12

### Changed

- Changed the logic of entering color format. From this version it is possible to enter hex code in both formats: with `#` sign - `#123123` and without `#` sign - `123123`.

## [1.0.8] - 2022-08-30

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.0.15 ~> 4.0.16], `@semcore/utils` [3.37.0 ~> 3.37.1]).

## [1.0.0-prerelease.10] - 2022-08-17

### Added

- Initial release
