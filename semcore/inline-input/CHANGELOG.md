# Changelog

CHANGELOG.md standards are inspired by [keepachangelog.com](https://keepachangelog.com/en/1.0.0/).

## [18.0.3] - 2026-12-17

### Changed

- Reduced focus outline from 2px to 1px.

## [18.0.0] - 2026-10-08

### BREAK

- New theme applied.

### Changed

- Changed the default width to fit the content, capped at the parent
width; added content-based input sizing in supporting browsers.
- Replaced the bottom border and invalid-state pattern with a dotted
text underline, hover background, and focus outline.
- Hid confirm and cancel controls while the input is unfocused and not
loading.

## [17.3.0] - 2026-09-10

### Added

- Missing translation for `InlineInput.NumberControls`.

### Changed

- Refactor component types. Deprecated atomic types. Atomic types are
part of `NSInlineInput` namespace.

## [17.2.2] - 2026-07-10

### Fixed

- Pressing the `Escape` on buttons worked as if it were submitting
changes.

### Changed

- The `onBlurBehavior` function will no longer work when interacting
with the keyboard.

## [17.2.1] - 2026-06-26

### Fixed

- Outline has a shimmering black color.
- Incorrect processing of oklch values.

## [17.2.0] - 2026-06-05

### Added

- Links to the API and examples in the docs.

## [17.1.0] - 2026-05-13

### Added

- New brand theme.

## [17.0.1] - 2026-04-16

### Fixed

- Build processing to correct extract styles.

## [17.0.0] - 2026-04-15

### BREAK

- New major version.

## [16.2.3] - 2026-04-01

### Fixed

- Some non-working properties marked as deprecated.

## [16.2.2] - 2025-11-17

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [16.7.2 ~> 16.7.3], `@semcore/button` [16.0.11 ~> 16.0.12]).

## [16.2.1] - 2025-10-17

### Fixed

- `onConfirm` behaviour to query latest input updates.

## [16.2.0] - 2025-10-03

### Changed

- Styles for `:focus-visible`.

## [16.1.9] - 2025-09-17

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.8 ~> 16.0.9], `@semcore/icon` [16.7.0 ~> 16.7.1], `@semcore/button` [16.0.8 ~> 16.0.9], `@semcore/base-components` [16.2.2 ~> 16.2.3]).

## [16.1.8] - 2025-09-05

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.7 ~> 16.0.8], `@semcore/icon` [16.6.0 ~> 16.7.0], `@semcore/button` [16.0.7 ~> 16.0.8], `@semcore/base-components` [16.2.1 ~> 16.2.2]).

## [16.1.7] - 2025-08-29

### Changed

- Type description for `InlineInputProps`.

## [16.1.6] - 2025-08-07

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.5 ~> 16.0.6], `@semcore/icon` [16.4.0 ~> 16.5.0], `@semcore/button` [16.0.5 ~> 16.0.6], `@semcore/base-components` [16.1.2 ~> 16.2.0]).

## [16.1.5] - 2025-07-07

### Fixed

- Inline input and its actions are focusable even when disabled.

## [16.1.4] - 2025-07-04

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.3 ~> 16.0.4], `@semcore/icon` [16.2.2 ~> 16.2.3], `@semcore/tooltip` [16.0.3 ~> 16.0.4], `@semcore/button` [16.0.3 ~> 16.0.4], `@semcore/base-components` [16.1.0 ~> 16.1.1]).

## [16.1.3] - 2025-06-23

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.2 ~> 16.0.3], `@semcore/icon` [16.2.1 ~> 16.2.2], `@semcore/input-number` [16.0.2 ~> 16.0.3], `@semcore/button` [16.0.2 ~> 16.0.3], `@semcore/base-components` [16.0.2 ~> 16.1.0]).

## [16.1.2] - 2025-06-16

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.1 ~> 16.0.2], `@semcore/icon` [16.2.0 ~> 16.2.1], `@semcore/button` [16.0.1 ~> 16.0.2], `@semcore/base-components` [16.0.1 ~> 16.0.2]).

## [16.1.1] - 2025-05-30

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.0 ~> 16.0.1], `@semcore/icon` [16.1.0 ~> 16.2.0], `@semcore/button` [16.0.0 ~> 16.0.1], `@semcore/base-components` [16.0.0 ~> 16.0.1]).

## [16.1.0] - 2025-05-23

### Changed

- Version minor update due to children dependencies update (`@semcore/icon` [16.0.0 ~> 16.1.0]).

## [16.0.0] - 2025-05-19

### Break

- replaced `keyboardFocusEnhance` with `:focus-visible` CSS pseudo-class.

## [4.48.2] - 2025-05-13

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.41.3 ~> 5.41.4], `@semcore/icon` [4.62.0 ~> 4.62.1], `@semcore/utils` [4.48.4 ~> 4.48.5], `@semcore/core` [2.39.3 ~> 2.39.4], `@semcore/button` [5.43.2 ~> 5.43.3]).

## [4.48.1] - 2025-05-09

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.41.2 ~> 5.41.3], `@semcore/icon` [4.61.0 ~> 4.62.0], `@semcore/utils` [4.48.2 ~> 4.48.4], `@semcore/core` [2.39.2 ~> 2.39.3], `@semcore/button` [5.43.1 ~> 5.43.2]).

## [4.48.0] - 2025-04-11

### Changed

- Version minor update due to children dependencies update (`@semcore/icon` [4.60.2 ~> 4.61.0]).

## [4.47.1] - 2025-04-04

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.41.1 ~> 5.41.2], `@semcore/icon` [4.60.1 ~> 4.60.2], `@semcore/utils` [4.48.1 ~> 4.48.2], `@semcore/core` [2.39.1 ~> 2.39.2], `@semcore/button` [5.43.0 ~> 5.43.1]).

## [4.47.0] - 2025-03-28

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.42.1 ~> 5.43.0]).

## [4.46.1] - 2025-03-20

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.41.0 ~> 5.41.1], `@semcore/icon` [4.60.0 ~> 4.60.1], `@semcore/utils` [4.48.0 ~> 4.48.1], `@semcore/core` [2.39.0 ~> 2.39.1], `@semcore/button` [5.42.0 ~> 5.42.1]).

## [4.46.0] - 2025-03-14

### Added

- Build for ESM.

## [4.45.6] - 2025-02-05

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.40.0 ~> 5.40.1], `@semcore/icon` [4.57.0 ~> 4.57.1], `@semcore/utils` [4.45.0 ~> 4.45.1], `@semcore/core` [2.38.0 ~> 2.38.1], `@semcore/button` [5.41.1 ~> 5.41.2]).

## [4.45.5] - 2025-02-05

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [4.56.0 ~> 4.57.0], `@semcore/button` [5.41.0 ~> 5.41.1]).

## [4.45.4] - 2025-02-03

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.39.1 ~> 5.40.0], `@semcore/icon` [4.55.0 ~> 4.56.0], `@semcore/utils` [4.44.1 ~> 4.45.0], `@semcore/input-number` [5.40.2 ~> 5.40.3], `@semcore/core` [2.37.1 ~> 2.38.0], `@semcore/button` [5.40.3 ~> 5.41.0]).

## [4.45.3] - 2025-01-21

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [4.53.1 ~> 4.55.0], `@semcore/spin` [5.39.1 ~> 5.39.2], `@semcore/button` [5.40.2 ~> 5.40.3]).

## [4.45.2] - 2024-12-30

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.39.0 ~> 5.39.1], `@semcore/icon` [4.53.0 ~> 4.53.1], `@semcore/tooltip` [6.47.0 ~> 6.47.1], `@semcore/utils` [4.44.0 ~> 4.44.1], `@semcore/core` [2.37.0 ~> 2.37.1], `@semcore/button` [5.40.1 ~> 5.40.2]).

## [4.45.1] - 2024-12-09

### Changed

- Version patch update due to children dependencies update (`@semcore/input-number` [5.40.0 ~> 5.40.1], `@semcore/button` [5.40.0 ~> 5.40.1]).

## [4.45.0] - 2024-11-29

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.38.2 ~> 5.39.0], `@semcore/icon` [4.52.2 ~> 4.53.0], `@semcore/utils` [4.43.3 ~> 4.44.0], `@semcore/core` [2.36.2 ~> 2.37.0], `@semcore/button` [5.39.4 ~> 5.40.0]).

## [4.44.4] - 2024-11-22

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.38.1 ~> 5.38.2], `@semcore/icon` [4.52.1 ~> 4.52.2], `@semcore/utils` [4.43.2 ~> 4.43.3], `@semcore/core` [2.36.1 ~> 2.36.2], `@semcore/button` [5.39.3 ~> 5.39.4]).

## [4.44.3] - 2024-11-18

### Changed

- Version patch update due to children dependencies update (`@semcore/tooltip` [6.46.1 ~> 6.46.2], `@semcore/input-number` [5.39.2 ~> 5.39.3], `@semcore/button` [5.39.2 ~> 5.39.3]).

## [4.44.2] - 2024-11-08

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.38.0 ~> 5.38.1], `@semcore/icon` [4.52.0 ~> 4.52.1], `@semcore/tooltip` [6.46.0 ~> 6.46.1], `@semcore/utils` [4.43.0 ~> 4.43.2], `@semcore/core` [2.36.0 ~> 2.36.1], `@semcore/button` [5.39.1 ~> 5.39.2]).

## [4.44.1] - 2024-11-01

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.37.0 ~> 5.38.0], `@semcore/icon` [4.51.0 ~> 4.52.0], `@semcore/utils` [4.42.0 ~> 4.43.0], `@semcore/input-number` [5.39.0 ~> 5.39.1], `@semcore/core` [2.35.0 ~> 2.36.0], `@semcore/button` [5.39.0 ~> 5.39.1]).

## [4.44.0] - 2024-10-28

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.36.0 ~> 5.37.0], `@semcore/icon` [4.50.0 ~> 4.51.0], `@semcore/utils` [4.41.0 ~> 4.42.0], `@semcore/core` [2.34.0 ~> 2.35.0], `@semcore/button` [5.38.0 ~> 5.39.0]).

## [4.43.0] - 2024-10-18

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.35.0 ~> 5.36.0], `@semcore/icon` [4.48.0 ~> 4.50.0], `@semcore/utils` [4.39.0 ~> 4.41.0], `@semcore/core` [2.33.0 ~> 2.34.0], `@semcore/button` [5.37.3 ~> 5.38.0]).

## [4.42.3] - 2024-10-11

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.34.0 ~> 5.35.0], `@semcore/icon` [4.47.0 ~> 4.48.0], `@semcore/utils` [4.38.0 ~> 4.39.0], `@semcore/core` [2.32.0 ~> 2.33.0], `@semcore/button` [5.37.2 ~> 5.37.3]).

## [4.42.2] - 2024-10-04

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.33.1 ~> 5.34.0], `@semcore/icon` [4.46.0 ~> 4.47.0], `@semcore/utils` [4.36.2 ~> 4.38.0], `@semcore/core` [2.31.1 ~> 2.32.0], `@semcore/button` [5.37.1 ~> 5.37.2]).

## [4.42.1] - 2024-09-27

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.33.0 ~> 5.33.1], `@semcore/icon` [4.45.0 ~> 4.46.0], `@semcore/utils` [4.36.0 ~> 4.36.2], `@semcore/core` [2.31.0 ~> 2.31.1], `@semcore/button` [5.37.0 ~> 5.37.1]).

## [4.42.0] - 2024-08-29

### Changed

- Render confirm/cancel buttons with `ButtonLink` component.

## [4.41.3] - 2024-09-06

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.31.2 ~> 5.32.0], `@semcore/icon` [4.44.0 ~> 4.44.1], `@semcore/tooltip` [6.40.4 ~> 6.41.0], `@semcore/utils` [4.32.2 ~> 4.35.0], `@semcore/core` [2.29.2 ~> 2.30.0]).

## [4.41.2] - 2024-08-23

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [4.43.2 ~> 4.44.0], `@semcore/tooltip` [6.40.3 ~> 6.40.4]).

## [4.41.1] - 2024-08-13

### Changed

- Version patch update due to children dependencies update (`@semcore/input-number` [5.33.2 ~> 5.33.3]).

## [4.41.0] - 2024-07-25

### Changed

- Confirm and cancel controls now focusable and accessible from keyboard to satisfy formal A11y requirements.

### Removed

- Keyboard hint aria label.

## [4.40.2] - 2024-08-05

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.31.1 ~> 5.31.2], `@semcore/icon` [4.43.1 ~> 4.43.2], `@semcore/tooltip` [6.40.1 ~> 6.40.2], `@semcore/utils` [4.32.1 ~> 4.32.2], `@semcore/core` [2.29.1 ~> 2.29.2]).

## [4.40.1] - 2024-07-30

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.31.0 ~> 5.31.1], `@semcore/icon` [4.43.0 ~> 4.43.1], `@semcore/utils` [4.32.0 ~> 4.32.1], `@semcore/core` [2.29.0 ~> 2.29.1]).

## [4.40.0] - 2024-07-26

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.30.0 ~> 5.31.0], `@semcore/icon` [4.42.0 ~> 4.43.0], `@semcore/tooltip` [6.39.1 ~> 6.40.0], `@semcore/utils` [4.31.0 ~> 4.32.0], `@semcore/core` [2.28.0 ~> 2.29.0]).

## [4.39.0] - 2024-07-17

### Changed

- Version minor update due to children dependencies update (`@semcore/tooltip` [6.37.0 ~> 6.39.0]).

## [4.38.0] - 2024-07-13

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.29.0 ~> 5.30.0], `@semcore/icon` [4.41.0 ~> 4.42.0], `@semcore/utils` [4.30.0 ~> 4.31.0], `@semcore/core` [2.27.0 ~> 2.28.0]).

## [4.37.3] - 2024-07-09

### Changed

- Version patch update due to children dependencies update (`@semcore/input-number` [5.31.2 ~> 5.31.3]).

## [4.37.2] - 2024-07-08

### Changed

- Version patch update due to children dependencies update (`@semcore/input-number` [5.31.1 ~> 5.31.2]).

## [4.37.1] - 2024-07-05

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [4.39.1 ~> 4.41.0], `@semcore/spin` [5.28.0 ~> 5.29.0], `@semcore/tooltip` [6.36.0 ~> 6.36.1], `@semcore/input-number` [5.31.0 ~> 5.31.1]).

## [4.37.0] - 2024-06-26

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.28.0 ~> 5.29.0], `@semcore/icon` [4.38.0 ~> 4.39.1], `@semcore/utils` [4.29.0 ~> 4.30.0], `@semcore/core` [2.26.0 ~> 2.27.0]).

## [4.36.0] - 2024-06-13

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.27.2 ~> 5.28.0], `@semcore/icon` [4.37.0 ~> 4.38.0], `@semcore/utils` [4.28.2 ~> 4.29.0], `@semcore/core` [2.25.2 ~> 2.26.0]).

## [4.35.2] - 2024-06-12

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.27.1 ~> 5.27.2], `@semcore/icon` [4.36.1 ~> 4.37.0], `@semcore/utils` [4.28.1 ~> 4.28.2], `@semcore/core` [2.25.1 ~> 2.25.2]).

## [4.35.1] - 2024-06-07

### Changed

- Version patch update due to children dependencies update (`@semcore/tooltip` [6.34.1 ~> 6.34.3], `@semcore/input-number` [5.29.2 ~> 5.29.3], `@semcore/input` [4.28.1 ~> 4.28.2]).

## [4.35.0] - 2024-05-14

### Added

- Beautiful number formatting in `InlineInput.NumberValue`.

## [4.34.1] - 2024-05-28

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.27.0 ~> 5.27.1], `@semcore/icon` [4.36.0 ~> 4.36.1], `@semcore/tooltip` [6.33.3 ~> 6.34.0], `@semcore/utils` [4.28.0 ~> 4.28.1], `@semcore/core` [2.25.0 ~> 2.25.1]).

## [4.34.0] - 2024-05-23

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.26.0 ~> 5.27.0], `@semcore/icon` [4.35.0 ~> 4.36.0], `@semcore/spin` [5.25.0 ~> 5.26.0], `@semcore/utils` [4.27.0 ~> 4.28.0], `@semcore/core` [2.24.0 ~> 2.25.0]).

## [4.33.0] - 2024-05-22

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.25.1 ~> 5.26.0], `@semcore/icon` [4.34.1 ~> 4.35.0], `@semcore/utils` [4.26.2 ~> 4.27.0], `@semcore/core` [2.23.1 ~> 2.24.0]).

## [4.32.1] - 2024-05-17

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.25.0 ~> 5.25.1], `@semcore/icon` [4.34.0 ~> 4.34.1], `@semcore/utils` [4.26.1 ~> 4.26.2], `@semcore/core` [2.23.0 ~> 2.23.1]).

## [4.32.0] - 2024-05-17

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.24.0 ~> 5.25.0], `@semcore/icon` [4.33.0 ~> 4.34.0], `@semcore/utils` [4.25.0 ~> 4.26.1], `@semcore/core` [2.22.0 ~> 2.23.0]).

## [4.31.0] - 2024-05-16

### Changed

- Version patch update due to children dependencies update (`@semcore/input-number` [5.25.0 ~> 5.25.1], `@semcore/input` [4.24.0 ~> 4.24.1]).

## [4.30.1] - 2024-05-10

### Changed

- Version patch update due to children dependencies update (`@semcore/input-number` [5.25.0 ~> 5.25.1], `@semcore/input` [4.24.0 ~> 4.24.1]).

## [4.30.0] - 2024-04-29

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.22.2 ~> 5.23.0], `@semcore/icon` [4.31.2 ~> 4.32.0], `@semcore/tooltip` [6.26.2 ~> 6.27.0], `@semcore/utils` [4.23.2 ~> 4.24.0], `@semcore/core` [2.20.2 ~> 2.21.0]).

## [4.29.2] - 2024-04-22

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.22.1 ~> 5.22.2], `@semcore/icon` [4.31.1 ~> 4.31.2], `@semcore/utils` [4.23.1 ~> 4.23.2], `@semcore/core` [2.20.1 ~> 2.20.2]).

## [4.29.1] - 2024-04-16

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.22.0 ~> 5.22.1], `@semcore/icon` [4.31.0 ~> 4.31.1], `@semcore/utils` [4.23.0 ~> 4.23.1], `@semcore/input-number` [5.23.0 ~> 5.24.0], `@semcore/core` [2.20.0 ~> 2.20.1]).

## [4.29.0] - 2024-04-15

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.21.2 ~> 5.22.0], `@semcore/icon` [4.30.2 ~> 4.31.0], `@semcore/utils` [4.22.2 ~> 4.23.0], `@semcore/core` [2.19.2 ~> 2.20.0]).

## [4.28.3] - 2024-04-10

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.21.1 ~> 5.21.2], `@semcore/icon` [4.30.1 ~> 4.30.2], `@semcore/utils` [4.22.1 ~> 4.22.2], `@semcore/core` [2.19.1 ~> 2.19.2]).

## [4.28.2] - 2024-04-09

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.21.0 ~> 5.21.1], `@semcore/icon` [4.30.0 ~> 4.30.1], `@semcore/utils` [4.22.0 ~> 4.22.1], `@semcore/core` [2.19.0 ~> 2.19.1]).

## [4.28.1] - 2024-03-27

### Changed

- Version patch update due to children dependencies update (`@semcore/tooltip` [6.25.0 ~> 6.25.1]).

## [4.28.0] - 2024-03-27

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.20.1 ~> 5.21.0], `@semcore/icon` [4.29.1 ~> 4.30.0], `@semcore/utils` [4.21.1 ~> 4.22.0], `@semcore/core` [2.18.1 ~> 2.19.0]).

## [4.27.2] - 2024-03-26

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [5.20.0 ~> 5.20.1], `@semcore/icon` [4.29.0 ~> 4.29.1], `@semcore/utils` [4.21.0 ~> 4.21.1], `@semcore/core` [2.18.0 ~> 2.18.1]).

## [4.27.1] - 2024-03-22

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [4.28.0 ~> 4.29.0], `@semcore/tooltip` [6.24.0 ~> 6.24.1]).

## [4.27.0] - 2024-03-19

### Changed

- Version minor update due to children dependencies update (`@semcore/tooltip` [6.23.0 ~> 6.24.0]).

## [4.26.0] - 2024-03-15

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.19.4 ~> 5.20.0], `@semcore/icon` [4.27.1 ~> 4.28.0], `@semcore/tooltip` [6.22.0 ~> 6.23.0], `@semcore/utils` [4.20.5 ~> 4.21.0], `@semcore/core` [2.17.5 ~> 2.18.0]).

## [4.25.3] - 2024-03-05

### Changed

- Use `event.key` instead of `event.code`.

## [4.25.2] - 2024-03-01

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.19.2 ~> 5.19.3], `@semcore/icon` [4.26.1 ~> 4.27.0], `@semcore/utils` [4.20.3 ~> 4.20.4], `@semcore/core` [2.17.3 ~> 2.17.4]).

## [4.25.1] - 2024-02-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.19.1 ~> 5.19.2], `@semcore/icon` [4.26.0 ~> 4.26.1], `@semcore/utils` [4.20.2 ~> 4.20.3], `@semcore/core` [2.17.2 ~> 2.17.3]).

## [4.25.0] - 2024-02-13

### Fixed

- Confirm and cancel controls were ignoring `Space` click.

## [4.24.2] - 2024-02-09

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.19.0 ~> 5.19.1], `@semcore/icon` [4.24.1 ~> 4.25.0], `@semcore/tooltip` [6.18.1 ~> 6.19.0], `@semcore/utils` [4.20.1 ~> 4.20.2], `@semcore/core` [2.17.1 ~> 2.17.2]).

## [4.24.1] - 2024-02-05

### Fixed

- Invalid attribute errors in console that appears when component has invalid state.

## [4.24.0] - 2024-02-01

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.17.1 ~> 5.18.0], `@semcore/icon` [4.23.1 ~> 4.24.0], `@semcore/utils` [4.19.1 ~> 4.20.0], `@semcore/core` [2.16.1 ~> 2.17.0]).

## [4.23.1] - 2024-02-01

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.17.0 ~> 5.17.1], `@semcore/icon` [4.23.0 ~> 4.23.1], `@semcore/utils` [4.19.0 ~> 4.19.1], `@semcore/core` [2.16.0 ~> 2.16.1]).

## [4.23.0] - 2024-01-31

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.16.0 ~> 5.17.0], `@semcore/icon` [4.22.0 ~> 4.23.0], `@semcore/utils` [4.18.0 ~> 4.19.0], `@semcore/core` [2.15.0 ~> 2.16.0]).

## [4.22.1] - 2024-01-24

### Changed

- CSS selector specify to prevent rare edge case bug.

## [4.22.0] - 2024-01-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.15.0 ~> 5.16.0], `@semcore/icon` [4.21.0 ~> 4.22.0], `@semcore/utils` [4.17.0 ~> 4.18.0], `@semcore/core` [2.14.0 ~> 2.15.0]).

## [4.21.0] - 2024-01-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.14.1 ~> 5.15.0], `@semcore/icon` [4.20.2 ~> 4.21.0], `@semcore/core` [2.13.1 ~> 2.14.0]).

## [4.20.3] - 2024-01-15

### Changed

- Version prepatch update due to children dependencies update (`@semcore/icon` [4.20.1 ~> 4.20.2]).

## [4.20.2] - 2024-01-10

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.14.0 ~> 5.14.1], `@semcore/icon` [4.20.0 ~> 4.20.1], `@semcore/utils` [4.16.0 ~> 4.16.2], `@semcore/core` [2.13.0 ~> 2.13.1]).

## [4.20.1] - 2024-01-04

### Changed

- Version prepatch update due to children dependencies update (`@semcore/tooltip` [6.13.0 ~> 6.13.1]).

## [4.20.0] - 2023-12-22

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.13.1 ~> 5.14.0], `@semcore/icon` [4.19.1 ~> 4.20.0], `@semcore/utils` [4.15.1 ~> 4.16.0], `@semcore/core` [2.12.1 ~> 2.13.0]).

## [4.19.2] - 2023-12-19

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.13.0 ~> 5.13.1], `@semcore/icon` [4.19.0 ~> 4.19.1], `@semcore/utils` [4.15.0 ~> 4.15.1], `@semcore/core` [2.12.0 ~> 2.12.1]).

## [4.19.1] - 2023-12-12

### Changed

- Version prepatch update due to children dependencies update (`@semcore/tooltip` [6.12.0 ~> 6.12.1]).

## [4.19.0] - 2023-12-06

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.12.0 ~> 5.13.0], `@semcore/icon` [4.18.0 ~> 4.19.0], `@semcore/tooltip` [6.11.0 ~> 6.12.0], `@semcore/core` [2.11.0 ~> 2.12.0]).

## [4.18.0] - 2023-12-04

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.11.0 ~> 5.12.0], `@semcore/icon` [4.17.0 ~> 4.18.0], `@semcore/utils` [4.13.0 ~> 4.14.0], `@semcore/core` [2.10.0 ~> 2.11.0]).

## [4.17.2] - 2023-11-24

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.10.2 ~> 5.11.0], `@semcore/icon` [4.16.1 ~> 4.17.0], `@semcore/tooltip` [6.10.3 ~> 6.10.4], `@semcore/utils` [4.10.3 ~> 4.13.0], `@semcore/input-number` [5.12.2 ~> 5.13.0], `@semcore/core` [2.9.2 ~> 2.10.0]).

## [4.17.1] - 2023-11-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.10.1 ~> 5.10.2], `@semcore/icon` [4.16.0 ~> 4.16.1], `@semcore/utils` [4.10.2 ~> 4.10.3], `@semcore/core` [2.9.1 ~> 2.9.2]).

## [4.17.0] - 2023-11-13

### Changed

- Version preminor update due to children dependencies update (`@semcore/icon` [4.15.0 ~> 4.16.0]).

## [4.16.0] - 2023-11-10

### Changed

- Version preminor update due to children dependencies update (`@semcore/icon` [4.14.1 ~> 4.15.0]).

## [4.15.1] - 2023-11-09

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.10.0 ~> 5.10.1], `@semcore/icon` [4.14.0 ~> 4.14.1], `@semcore/utils` [4.10.1 ~> 4.10.2], `@semcore/core` [2.9.0 ~> 2.9.1]).

## [4.15.0] - 2023-11-06

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.9.0 ~> 5.10.0], `@semcore/icon` [4.13.0 ~> 4.14.0], `@semcore/utils` [4.9.0 ~> 4.10.1], `@semcore/core` [2.8.0 ~> 2.9.0]).

## [4.14.0] - 2023-10-27

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.8.2 ~> 5.9.0], `@semcore/icon` [4.12.0 ~> 4.13.0], `@semcore/spin` [5.8.2 ~> 5.9.0], `@semcore/tooltip` [6.8.8 ~> 6.9.0], `@semcore/utils` [4.8.4 ~> 4.9.0], `@semcore/core` [2.7.7 ~> 2.8.0]).

## [4.13.0] - 2023-10-26

### Changed

- Version preminor update due to children dependencies update (`@semcore/icon` [4.11.2 ~> 4.12.0]).

## [4.12.2] - 2023-10-24

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.8.1 ~> 5.8.2], `@semcore/icon` [4.11.1 ~> 4.11.2], `@semcore/utils` [4.8.3 ~> 4.8.4], `@semcore/core` [2.7.6 ~> 2.7.7]).

## [4.12.1] - 2023-10-16

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.8.0 ~> 5.8.1], `@semcore/icon` [4.11.0 ~> 4.11.1], `@semcore/utils` [4.8.2 ~> 4.8.3], `@semcore/core` [2.7.5 ~> 2.7.6]).

## [4.12.0] - 2023-10-10

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.7.5 ~> 5.8.0], `@semcore/icon` [4.10.2 ~> 4.11.0]).

## [4.11.0] - 2023-10-09

### Added

- `nl` locale support.

## [4.10.5] - 2023-10-06

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.7.4 ~> 5.7.5], `@semcore/icon` [4.10.1 ~> 4.10.2], `@semcore/utils` [4.8.1 ~> 4.8.2], `@semcore/core` [2.7.4 ~> 2.7.5]).

## [4.10.4] - 2023-10-03

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.7.3 ~> 5.7.4], `@semcore/icon` [4.10.0 ~> 4.10.1], `@semcore/utils` [4.8.0 ~> 4.8.1], `@semcore/core` [2.7.3 ~> 2.7.4]).

## [4.10.3] - 2023-10-02

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.7.2 ~> 5.7.3], `@semcore/icon` [4.9.2 ~> 4.10.0], `@semcore/utils` [4.7.2 ~> 4.8.0], `@semcore/core` [2.7.2 ~> 2.7.3]).

## [4.10.2] - 2023-09-20

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.7.1 ~> 5.7.2], `@semcore/icon` [4.9.1 ~> 4.9.2], `@semcore/core` [2.7.1 ~> 2.7.2]).

## [4.10.1] - 2023-09-20

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.7.0 ~> 5.7.1], `@semcore/icon` [4.9.0 ~> 4.9.1], `@semcore/utils` [4.7.0 ~> 4.7.1], `@semcore/core` [2.7.0 ~> 2.7.1]).

## [4.10.0] - 2023-09-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/icon` [4.8.3 ~> 4.9.0]).

## [4.9.3] - 2023-09-13

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.6.3 ~> 5.7.0], `@semcore/icon` [4.8.2 ~> 4.8.3], `@semcore/utils` [4.6.3 ~> 4.7.0], `@semcore/core` [2.6.3 ~> 2.7.0]).

## [4.9.2] - 2023-09-12

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.6.2 ~> 5.6.3], `@semcore/icon` [4.8.1 ~> 4.8.2], `@semcore/core` [2.6.2 ~> 2.6.3]).

## [4.9.1] - 2023-09-08

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.6.1 ~> 5.6.2], `@semcore/icon` [4.8.0 ~> 4.8.1], `@semcore/utils` [4.6.1 ~> 4.6.2], `@semcore/core` [2.6.1 ~> 2.6.2]).

## [4.9.0] - 2023-09-05

### Changed

- Version preminor update due to children dependencies update (`@semcore/icon` [4.7.1 ~> 4.8.0]).

## [4.8.1] - 2023-09-05

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.6.0 ~> 5.6.1], `@semcore/icon` [4.7.0 ~> 4.7.1], `@semcore/core` [2.6.0 ~> 2.6.1]).

## [4.8.0] - 2023-09-04

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.5.0 ~> 5.6.0], `@semcore/icon` [4.6.0 ~> 4.7.0], `@semcore/core` [2.5.0 ~> 2.6.0]).

## [4.7.0] - 2023-08-28

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.4.1 ~> 5.5.0], `@semcore/icon` [4.5.1 ~> 4.6.0], `@semcore/utils` [4.4.1 ~> 4.5.0], `@semcore/core` [2.4.1 ~> 2.5.0]).

## [4.6.0] - 2023-08-24

### Changed

- Version preminor update due to children dependencies update (`@semcore/tooltip` [6.4.1 ~> 6.5.0]).

## [4.5.1] - 2023-08-24

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.4.0 ~> 5.4.1], `@semcore/icon` [4.5.0 ~> 4.5.1], `@semcore/utils` [4.4.0 ~> 4.4.1], `@semcore/core` [2.4.0 ~> 2.4.1]).

## [4.5.0] - 2023-08-23

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.3.1 ~> 5.4.0], `@semcore/icon` [4.4.1 ~> 4.5.0], `@semcore/utils` [4.3.1 ~> 4.4.0], `@semcore/core` [2.3.1 ~> 2.4.0]).

## [4.4.1] - 2023-08-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.3.0 ~> 5.3.1], `@semcore/icon` [4.4.0 ~> 4.4.1], `@semcore/core` [2.3.0 ~> 2.3.1]).

## [4.4.0] - 2023-08-18

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.2.1 ~> 5.3.0], `@semcore/icon` [4.3.1 ~> 4.4.0], `@semcore/utils` [4.2.0 ~> 4.3.0], `@semcore/core` [2.2.1 ~> 2.3.0]).

## [4.3.1] - 2023-08-16

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.2.0 ~> 5.2.1], `@semcore/icon` [4.3.0 ~> 4.3.1], `@semcore/utils` [4.1.0 ~> 4.2.0], `@semcore/core` [2.2.0 ~> 2.2.1]).

## [4.3.0] - 2023-08-07

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.1.0 ~> 5.2.0], `@semcore/icon` [4.2.0 ~> 4.3.0], `@semcore/utils` [4.0.0 ~> 4.1.0]).

## [4.2.0] - 2023-08-01

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.0.0 ~> 5.1.0], `@semcore/icon` [4.1.0 ~> 4.2.0]).

## [4.1.0] - 2023-07-27

### Changed

- Use `event.key` instead of `event.code` for better support of non QWERTY keyboard layouts.

## [4.0.1] - 2023-07-18

### Changed

- Version patch update due to children dependencies update (`@semcore/tooltip` [6.0.0 ~> 6.0.1]).

## [4.0.0] - 2023-07-17

### Break

- Strict, backward incompatible typings.

## [3.7.5] - 2023-06-30

## [3.7.4] - 2023-06-28

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [3.15.3 ~> 3.16.0]).

## [3.7.3] - 2023-06-27

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.31 ~> 4.7.32], `@semcore/icon` [3.15.2 ~> 3.15.3], `@semcore/utils` [3.53.4 ~> 3.54.0]).

## [3.7.2] - 2023-06-19

### Fixed

- `onBlurBehavior` specified callback was unexpectedly being called when page had non-zero scroll.

## [3.7.1] - 2023-06-14

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.30 ~> 4.7.31], `@semcore/icon` [3.15.1 ~> 3.15.2], `@semcore/utils` [3.53.3 ~> 3.53.4]).

## [3.7.0] - 2023-06-12

### Added

- Swedish (`sv`) locale support.

## [3.6.2] - 2023-06-12

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.29 ~> 4.7.30], `@semcore/icon` [3.15.0 ~> 3.15.1], `@semcore/utils` [3.53.2 ~> 3.53.3]).

## [3.6.1] - 2023-06-09

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.28 ~> 4.7.29], `@semcore/icon` [3.14.16 ~> 3.15.0], `@semcore/utils` [3.53.1 ~> 3.53.2]).

## [3.6.0] - 2023-06-09

### Added

- Polish (`pl`) locale support.

## [3.5.42] - 2023-06-07

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.27 ~> 4.7.28], `@semcore/icon` [3.14.15 ~> 3.14.16], `@semcore/utils` [3.53.0 ~> 3.53.1]).

## [3.5.41] - 2023-06-01

### Fixed

- In some cases `onBlurBehavior` effect was called simultaneously with explicitly called confirm or cancel effect.

## [3.5.40] - 2023-05-31

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.26 ~> 4.7.27], `@semcore/icon` [3.14.14 ~> 3.14.15], `@semcore/utils` [3.52.0 ~> 3.53.0]).

## [3.5.39] - 2023-05-25

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.25 ~> 4.7.26], `@semcore/icon` [3.14.13 ~> 3.14.14], `@semcore/utils` [3.51.1 ~> 3.52.0]).

## [3.5.38] - 2023-05-25

### Fixed

- In some rare `onConfirm` and `onCancel` race condition were occurring.

## [3.5.37] - 2023-05-24

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.24 ~> 4.7.25], `@semcore/icon` [3.14.12 ~> 3.14.13], `@semcore/utils` [3.51.0 ~> 3.51.1]).

## [3.5.36] - 2023-05-22

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.23 ~> 4.7.24], `@semcore/icon` [3.14.11 ~> 3.14.12], `@semcore/utils` [3.50.7 ~> 3.51.0]).

## [3.5.35] - 2023-05-15

### Fixed

- Pressing `Escape` or `Enter` might trigger both `onConfirm` and `onCancel`.

## [3.5.34] - 2023-05-11

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.22 ~> 4.7.23], `@semcore/icon` [3.14.10 ~> 3.14.11], `@semcore/utils` [3.50.6 ~> 3.50.7]).

## [3.5.33] - 2023-05-10

### Fixed

- Removed mistaken types.

## [3.5.32] - 2023-05-10

### Changed

- Version patch update due to children dependencies update (`@semcore/tooltip` [5.4.9 ~> 5.4.10]).

## [3.5.29] - 2023-04-24

### Fixed

- Improvements for A11Y. Hidden controls because they are accessible via the keyboard.

## [3.5.27] - 2023-04-14

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.18 ~> 4.7.19], `@semcore/icon` [3.14.6 ~> 3.14.7], `@semcore/utils` [3.50.0 ~> 3.50.2]).

## [3.5.1] - 2023-01-11

### Fixed

- Fixed displaying tooltip of `ConfirmControl`.

### Changed

- Changed all translations of `CancelControl` text tooltip.

## [3.4.4] - 2023-01-10

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.7.3 ~> 4.7.4], `@semcore/icon` [3.5.0 ~> 3.5.1], `@semcore/utils` [3.44.1 ~> 3.44.2]).

## [3.4.0] - 2022-12-14

### Added

- Added internationalization of aria attributes.

## [3.3.1] - 2022-12-13

### Changed

- Added `react-dom` to peer dependencies.

## [3.3.0] - 2022-12-12

### Added

- Design tokens based theming.

## [3.2.1] - 2022-11-30

### Fixed

- Disabled moving focus in tooltips.

## [3.2.0] - 2022-11-30

### Changed

- Updated border-color in focus state from `--blue-400` to `--blue-500`, `--red-400` to `--red-500`, `--green-400` to `--green-500`.

## [3.1.8] - 2022-11-30

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.6.3 ~> 4.6.4], `@semcore/icon` [3.3.0 ~> 3.3.1], `@semcore/utils` [3.40.0 ~> 3.41.0]).

## [3.1.6] - 2022-11-08

## [3.1.5] - 2022-10-28

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.6.2 ~> 4.6.3], `@semcore/icon` [3.1.1 ~> 3.1.2], `@semcore/utils` [3.40.0 ~> 3.40.0]).

## [3.1.1] - 2022-10-28

### Added

- Added accessibility needed aria label.

## [3.1.4] - 2022-10-24

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [3.1.0 ~> 3.1.1]).

## [3.1.0] - 2022-10-10

### Changed

- Added support for React 18 🔥

## [3.0.25] - 2022-10-06

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [2.32.2 ~> 2.33.0]).

## [3.0.9] - 2022-06-03

### Fixed

- Remove 4px vertical paddings.

## [3.0.8] - 2022-06-02

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [4.5.4 ~> 4.5.5], `@semcore/icon` [2.26.1 ~> 2.27.0], `@semcore/utils` [3.32.2 ~> 3.33.0], `@semcore/button` [4.0.5 ~> 4.0.6]).

## [3.0.2] - 2022-05-19

### Fixed

- Updated Intergalactic internal dependencies to the latest.

## [3.0.1] - 2022-05-18

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [2.24.0 ~> 2.25.0]).

## [3.0.0] - 2022-05-17

### BREAK

- Updated styles according to the library redesign policy.

### Changed

- Moved all color definitions to themable styles.

## [2.0.2] - 2022-05-16

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [2.21.0 ~> 2.24.0]).

## [2.0.0] - 2022-04-07

### Changed

- Changed `<InlineInput />` API to make it more consistent with other components.

## [1.0.0] - 2022-03-30

### Added

- Introduced `<InlineInput />` component.
