# Changelog

CHANGELOG.md standards are inspired by [keepachangelog.com](https://keepachangelog.com/en/1.0.0/).

## [18.0.2] - 2026-12-17

### Changed

- Use `rounded-extra-small` variable instead of 2px for the
border-radius.

## [18.0.0] - 2026-10-08

### BREAK

- Removed the deprecated `inline` prop. Use layout props such as
`display` when needed.
- New theme applied.

### Added

- Added `default`, `light`, `accent`, and `invert` themes; deprecated
`use` in favor of `theme`.
- Added external link detection, an external link icon, and a localized
screen reader description. Use `isExternal` to override detection or
mark external links during server rendering.
- Added `Link.ExternalIcon` for custom link content.

### Changed

- Detected external links now open in a new tab by default. Set
`isExternal={false}` to disable automatic external link treatment.

## [17.2.2] - 2026-09-10

### Changed

- Refactor component types. Deprecated atomic types. Atomic types are
part of `NSLink` namespace.

## [17.2.1] - 2026-06-26

### Fixed

- Incorrect processing of oklch values.

## [17.2.0] - 2026-06-05

### Added

- Links to the API and examples in the docs.
- Calculate `Text` width based on the number of added `Icons` as Addons.

## [17.1.0] - 2026-05-13

### Added

- New brand theme.

## [17.0.1] - 2026-04-16

### Fixed

- Build processing to correct extract styles.

## [17.0.0] - 2026-04-15

### BREAK

- This is now an inline element. The inline property is no longer applicable.
- `noWrap` is now false by default.
- `hintPlacement` property added.
- Link.Text is now a Text element; all text customization should be done within it. Link is simply a container.
- New major version.

## [16.0.11] - 2025-10-29

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.10 ~> 16.0.11], `@semcore/tooltip` [16.0.10 ~> 16.0.11], `@semcore/base-components` [16.4.0 ~> 16.4.1]).

## [16.0.10] - 2025-10-06

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.9 ~> 16.0.10], `@semcore/typography` [16.2.3 ~> 16.3.0], `@semcore/base-components` [16.2.3 ~> 16.4.0]).

## [16.0.9] - 2025-09-17

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.8 ~> 16.0.9], `@semcore/base-components` [16.2.2 ~> 16.2.3]).

## [16.0.8] - 2025-09-05

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.7 ~> 16.0.8], `@semcore/base-components` [16.2.1 ~> 16.2.2]).

## [16.0.7] - 2025-08-29

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.6 ~> 16.0.7], `@semcore/base-components` [16.2.0 ~> 16.2.1]).

## [16.0.6] - 2025-08-07

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.5 ~> 16.0.6], `@semcore/typography` [16.1.5 ~> 16.2.0], `@semcore/base-components` [16.1.2 ~> 16.2.0]).

## [16.0.5] - 2025-07-23

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.4 ~> 16.0.5], `@semcore/tooltip` [16.0.4 ~> 16.0.5], `@semcore/base-components` [16.1.1 ~> 16.1.2]).

## [16.0.4] - 2025-07-04

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.3 ~> 16.0.4], `@semcore/tooltip` [16.0.3 ~> 16.0.4], `@semcore/base-components` [16.1.0 ~> 16.1.1]).

## [16.0.3] - 2025-06-23

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.2 ~> 16.0.3], `@semcore/base-components` [16.0.2 ~> 16.1.0]).

## [16.0.2] - 2025-06-16

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.1 ~> 16.0.2], `@semcore/base-components` [16.0.1 ~> 16.0.2]).

## [16.0.1] - 2025-05-30

### Changed

- Version patch update due to children dependencies update (`@semcore/flex-box` [16.0.0 ~> 16.0.1], `@semcore/base-components` [16.0.0 ~> 16.0.1]).

## [16.0.0] - 2025-05-19

### Break

- replaced `keyboardFocusEnhance` with `:focus-visible` CSS pseudo-class.

## [5.44.4] - 2025-05-13

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.48.4 ~> 4.48.5], `@semcore/flex-box` [5.41.3 ~> 5.41.4], `@semcore/core` [2.39.3 ~> 2.39.4]).

## [5.44.3] - 2025-05-09

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.48.2 ~> 4.48.4], `@semcore/flex-box` [5.41.2 ~> 5.41.3], `@semcore/core` [2.39.2 ~> 2.39.3]).

## [5.44.2] - 2025-04-04

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.48.1 ~> 4.48.2], `@semcore/flex-box` [5.41.1 ~> 5.41.2], `@semcore/core` [2.39.1 ~> 2.39.2]).

## [5.44.1] - 2025-03-20

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.48.0 ~> 4.48.1], `@semcore/flex-box` [5.41.0 ~> 5.41.1], `@semcore/core` [2.39.0 ~> 2.39.1]).

## [5.44.0] - 2025-03-14

### Added

- Build for ESM.

## [5.43.1] - 2025-02-05

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.45.0 ~> 4.45.1], `@semcore/flex-box` [5.40.0 ~> 5.40.1], `@semcore/core` [2.38.0 ~> 2.38.1]).

## [5.43.0] - 2025-02-03

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.44.1 ~> 4.45.0], `@semcore/flex-box` [5.39.1 ~> 5.40.0], `@semcore/core` [2.37.1 ~> 2.38.0]).

## [5.42.1] - 2024-12-18

### Fixed

- Render hint's popper on Link with addonLeft as props and no children.

## [5.42.0] - 2024-11-29

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.43.3 ~> 4.44.0], `@semcore/flex-box` [5.38.2 ~> 5.39.0], `@semcore/core` [2.36.2 ~> 2.37.0]).

## [5.41.3] - 2024-11-22

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.43.2 ~> 4.43.3], `@semcore/flex-box` [5.38.1 ~> 5.38.2], `@semcore/core` [2.36.1 ~> 2.36.2]).

## [5.41.2] - 2024-11-18

### Changed

- Version patch update due to children dependencies update (`@semcore/tooltip` [6.46.1 ~> 6.46.2]).

## [5.41.1] - 2024-11-08

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.43.0 ~> 4.43.2], `@semcore/flex-box` [5.38.0 ~> 5.38.1], `@semcore/tooltip` [6.46.0 ~> 6.46.1], `@semcore/core` [2.36.0 ~> 2.36.1]).

## [5.41.0] - 2024-11-01

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.42.0 ~> 4.43.0], `@semcore/flex-box` [5.37.0 ~> 5.38.0], `@semcore/core` [2.35.0 ~> 2.36.0]).

## [5.40.0] - 2024-10-28

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.41.0 ~> 4.42.0], `@semcore/flex-box` [5.36.0 ~> 5.37.0], `@semcore/core` [2.34.0 ~> 2.35.0]).

## [5.39.0] - 2024-10-18

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.39.0 ~> 4.41.0], `@semcore/flex-box` [5.35.0 ~> 5.36.0], `@semcore/core` [2.33.0 ~> 2.34.0]).

## [5.38.3] - 2024-10-11

### Fixed

- Interaction with non-interactive icons (with `aria-hidden`) in Addons.

## [5.38.2] - 2024-10-01

### Fixed

- `hasChildren` condition to only display full text link or Addon only.

## [5.38.1] - 2024-09-27

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.36.0 ~> 4.36.2], `@semcore/flex-box` [5.33.0 ~> 5.33.1], `@semcore/core` [2.31.0 ~> 2.31.1]).

## [5.38.0] - 2024-09-20

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.35.0 ~> 4.36.0], `@semcore/flex-box` [5.32.0 ~> 5.33.0], `@semcore/core` [2.30.0 ~> 2.31.0]).

## [5.37.0] - 2024-09-06

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.32.2 ~> 4.35.0], `@semcore/flex-box` [5.31.2 ~> 5.32.0], `@semcore/tooltip` [6.40.4 ~> 6.41.0], `@semcore/core` [2.29.2 ~> 2.30.0]).

## [5.36.4] - 2024-08-23

### Changed

- Version patch update due to children dependencies update (`@semcore/tooltip` [6.40.3 ~> 6.40.4]).

## [5.36.3] - 2024-08-12

### Changed

- Version patch update due to children dependencies update (`@semcore/tooltip` [6.40.2 ~> 6.40.3]).

## [5.36.2] - 2024-08-05

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.32.1 ~> 4.32.2], `@semcore/flex-box` [5.31.1 ~> 5.31.2], `@semcore/tooltip` [6.40.1 ~> 6.40.2], `@semcore/core` [2.29.1 ~> 2.29.2]).

## [5.36.1] - 2024-07-30

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.32.0 ~> 4.32.1], `@semcore/flex-box` [5.31.0 ~> 5.31.1], `@semcore/core` [2.29.0 ~> 2.29.1]).

## [5.36.0] - 2024-07-26

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.31.0 ~> 4.32.0], `@semcore/flex-box` [5.30.0 ~> 5.31.0], `@semcore/tooltip` [6.39.1 ~> 6.40.0], `@semcore/core` [2.28.0 ~> 2.29.0]).

## [5.35.0] - 2024-07-17

### Changed

- Version minor update due to children dependencies update (`@semcore/tooltip` [6.37.0 ~> 6.39.0]).

## [5.34.0] - 2024-07-13

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.30.0 ~> 4.31.0], `@semcore/flex-box` [5.29.0 ~> 5.30.0], `@semcore/core` [2.27.0 ~> 2.28.0]).

## [5.33.1] - 2024-07-05

### Changed

- Version patch update due to children dependencies update (`@semcore/tooltip` [6.36.0 ~> 6.36.1]).

## [5.33.0] - 2024-06-26

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.29.0 ~> 4.30.0], `@semcore/flex-box` [5.28.0 ~> 5.29.0], `@semcore/core` [2.26.0 ~> 2.27.0]).

## [5.32.0] - 2024-06-13

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.28.2 ~> 4.29.0], `@semcore/flex-box` [5.27.2 ~> 5.28.0], `@semcore/core` [2.25.2 ~> 2.26.0]).

## [5.31.1] - 2024-06-12

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.28.1 ~> 4.28.2], `@semcore/flex-box` [5.27.1 ~> 5.27.2], `@semcore/core` [2.25.1 ~> 2.25.2]).

## [5.31.0] - 2024-05-30

### Added

- `Hint` for Link with addon and without text.

## [5.30.1] - 2024-05-28

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.28.0 ~> 4.28.1], `@semcore/flex-box` [5.27.0 ~> 5.27.1], `@semcore/core` [2.25.0 ~> 2.25.1]).

## [5.30.0] - 2024-05-23

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.27.0 ~> 4.28.0], `@semcore/flex-box` [5.26.0 ~> 5.27.0], `@semcore/core` [2.24.0 ~> 2.25.0]).

## [5.29.0] - 2024-05-22

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.26.2 ~> 4.27.0], `@semcore/flex-box` [5.25.1 ~> 5.26.0], `@semcore/core` [2.23.1 ~> 2.24.0]).

## [5.28.1] - 2024-05-17

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.26.1 ~> 4.26.2], `@semcore/flex-box` [5.25.0 ~> 5.25.1], `@semcore/core` [2.23.0 ~> 2.23.1]).

## [5.28.0] - 2024-05-17

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.25.0 ~> 4.26.1], `@semcore/flex-box` [5.24.0 ~> 5.25.0], `@semcore/core` [2.22.0 ~> 2.23.0]).

## [5.27.0] - 2024-05-16

### Changed

- Disabled link now will always have empty href attribute.
- Removed `aria-disabled` and `disabled` DOM attributes from Link as it was violating the specs.

## [5.25.2] - 2024-04-22

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.23.1 ~> 4.23.2], `@semcore/flex-box` [5.22.1 ~> 5.22.2], `@semcore/core` [2.20.1 ~> 2.20.2]).

## [5.25.1] - 2024-04-16

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.23.0 ~> 4.23.1], `@semcore/flex-box` [5.22.0 ~> 5.22.1], `@semcore/core` [2.20.0 ~> 2.20.1]).

## [5.25.0] - 2024-04-15

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.22.2 ~> 4.23.0], `@semcore/flex-box` [5.21.2 ~> 5.22.0], `@semcore/core` [2.19.2 ~> 2.20.0]).

## [5.24.2] - 2024-04-10

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.22.1 ~> 4.22.2], `@semcore/flex-box` [5.21.1 ~> 5.21.2], `@semcore/core` [2.19.1 ~> 2.19.2]).

## [5.24.1] - 2024-04-09

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.22.0 ~> 4.22.1], `@semcore/flex-box` [5.21.0 ~> 5.21.1], `@semcore/core` [2.19.0 ~> 2.19.1]).

## [5.24.0] - 2024-03-27

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.21.1 ~> 4.22.0], `@semcore/flex-box` [5.20.1 ~> 5.21.0], `@semcore/core` [2.18.1 ~> 2.19.0]).

## [5.23.2] - 2024-03-26

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.21.0 ~> 4.21.1], `@semcore/flex-box` [5.20.0 ~> 5.20.1], `@semcore/core` [2.18.0 ~> 2.18.1]).

## [5.23.1] - 2024-03-19

### Changed

- Version patch update due to children dependencies update (`@semcore/typography` [5.27.0 ~> 5.27.1]).

## [5.23.0] - 2024-03-15

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.20.5 ~> 4.21.0], `@semcore/flex-box` [5.19.4 ~> 5.20.0], `@semcore/core` [2.17.5 ~> 2.18.0]).

## [5.22.4] - 2024-03-06

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.20.4 ~> 4.20.5], `@semcore/flex-box` [5.19.3 ~> 5.19.4], `@semcore/core` [2.17.4 ~> 2.17.5]).

## [5.22.3] - 2024-03-01

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.20.3 ~> 4.20.4], `@semcore/flex-box` [5.19.2 ~> 5.19.3], `@semcore/core` [2.17.3 ~> 2.17.4]).

## [5.22.2] - 2024-02-21

### Changed

- Version prerelease update due to children dependencies update (`@semcore/flex-box` [5.19.2-prerelease.10 ~> 5.19.2], `@semcore/core` [2.17.3-prerelease.10 ~> 2.17.3]).

## [5.22.1] - 2024-02-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.20.2 ~> 4.20.3], `@semcore/flex-box` [5.19.1 ~> 5.19.2], `@semcore/core` [2.17.2 ~> 2.17.3]).

## [5.22.0] - 2024-02-21

### Changed

- Version preminor update due to children dependencies update (`@semcore/typography` [5.26.0 ~> 5.26.1]).

## [5.21.0] - 2024-02-16

### Changed

- Used native outline to display links focus ring to fix highlighting of wrapped inline links.

## [5.20.2] - 2024-02-09

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.20.1 ~> 4.20.2], `@semcore/flex-box` [5.19.0 ~> 5.19.1], `@semcore/core` [2.17.1 ~> 2.17.2]).

## [5.20.1] - 2024-02-06

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.20.0 ~> 4.20.1], `@semcore/flex-box` [5.18.0 ~> 5.19.0], `@semcore/core` [2.17.0 ~> 2.17.1]).

## [5.20.0] - 2024-02-01

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.19.1 ~> 4.20.0], `@semcore/flex-box` [5.17.1 ~> 5.18.0], `@semcore/core` [2.16.1 ~> 2.17.0]).

## [5.19.1] - 2024-02-01

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.19.0 ~> 4.19.1], `@semcore/flex-box` [5.17.0 ~> 5.17.1], `@semcore/core` [2.16.0 ~> 2.16.1]).

## [5.19.0] - 2024-01-31

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.18.0 ~> 4.19.0], `@semcore/flex-box` [5.16.0 ~> 5.17.0], `@semcore/core` [2.15.0 ~> 2.16.0]).

## [5.18.0] - 2024-01-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.17.0 ~> 4.18.0], `@semcore/flex-box` [5.15.0 ~> 5.16.0], `@semcore/core` [2.14.0 ~> 2.15.0]).

## [5.17.0] - 2024-01-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.14.1 ~> 5.15.0], `@semcore/core` [2.13.1 ~> 2.14.0]).

## [5.16.1] - 2024-01-10

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.16.0 ~> 4.16.2], `@semcore/flex-box` [5.14.0 ~> 5.14.1], `@semcore/core` [2.13.0 ~> 2.13.1]).

## [5.16.0] - 2023-12-22

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.15.1 ~> 4.16.0], `@semcore/flex-box` [5.13.1 ~> 5.14.0], `@semcore/core` [2.12.1 ~> 2.13.0]).

## [5.15.1] - 2023-12-19

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.15.0 ~> 4.15.1], `@semcore/flex-box` [5.13.0 ~> 5.13.1], `@semcore/core` [2.12.0 ~> 2.12.1]).

## [5.15.0] - 2023-12-06

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.12.0 ~> 5.13.0], `@semcore/core` [2.11.0 ~> 2.12.0]).

## [5.14.0] - 2023-12-04

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.13.0 ~> 4.14.0], `@semcore/flex-box` [5.11.0 ~> 5.12.0], `@semcore/core` [2.10.0 ~> 2.11.0]).

## [5.13.0] - 2023-11-24

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.10.3 ~> 4.13.0], `@semcore/flex-box` [5.10.2 ~> 5.11.0], `@semcore/core` [2.9.2 ~> 2.10.0]).

## [5.12.2] - 2023-11-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.10.2 ~> 4.10.3], `@semcore/flex-box` [5.10.1 ~> 5.10.2], `@semcore/core` [2.9.1 ~> 2.9.2]).

## [5.12.1] - 2023-11-09

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.10.1 ~> 4.10.2], `@semcore/flex-box` [5.10.0 ~> 5.10.1], `@semcore/core` [2.9.0 ~> 2.9.1]).

## [5.12.0] - 2023-11-06

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.9.0 ~> 4.10.1], `@semcore/flex-box` [5.9.0 ~> 5.10.0], `@semcore/core` [2.8.0 ~> 2.9.0]).

## [5.11.0] - 2023-10-26

### Added

- Design tokens resolving for `color` prop.

## [5.10.2] - 2023-10-24

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.8.3 ~> 4.8.4], `@semcore/flex-box` [5.8.1 ~> 5.8.2], `@semcore/core` [2.7.6 ~> 2.7.7]).

## [5.10.1] - 2023-10-16

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.8.2 ~> 4.8.3], `@semcore/flex-box` [5.8.0 ~> 5.8.1], `@semcore/core` [2.7.5 ~> 2.7.6]).

## [5.10.0] - 2023-10-10

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.7.5 ~> 5.8.0]).

## [5.9.5] - 2023-10-06

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.8.1 ~> 4.8.2], `@semcore/flex-box` [5.7.4 ~> 5.7.5], `@semcore/core` [2.7.4 ~> 2.7.5]).

## [5.9.4] - 2023-10-03

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.8.0 ~> 4.8.1], `@semcore/flex-box` [5.7.3 ~> 5.7.4], `@semcore/core` [2.7.3 ~> 2.7.4]).

## [5.9.3] - 2023-10-02

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.7.2 ~> 4.8.0], `@semcore/flex-box` [5.7.2 ~> 5.7.3], `@semcore/core` [2.7.2 ~> 2.7.3]).

## [5.9.2] - 2023-09-20

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.7.1 ~> 5.7.2], `@semcore/core` [2.7.1 ~> 2.7.2]).

## [5.9.1] - 2023-09-20

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.7.0 ~> 4.7.1], `@semcore/flex-box` [5.7.0 ~> 5.7.1], `@semcore/core` [2.7.0 ~> 2.7.1]).

## [5.9.0] - 2023-09-15

### Changed

- Version preminor update due to children dependencies update (`@semcore/typography` [5.9.0 ~> 5.10.0]).

## [5.8.0] - 2023-09-13

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.6.3 ~> 4.7.0], `@semcore/typography` [5.8.2 ~> 5.9.0], `@semcore/flex-box` [5.6.3 ~> 5.7.0], `@semcore/core` [2.6.3 ~> 2.7.0]).

## [5.7.2] - 2023-09-12

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.6.2 ~> 5.6.3], `@semcore/core` [2.6.2 ~> 2.6.3]).

## [5.7.1] - 2023-09-08

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.6.1 ~> 4.6.2], `@semcore/flex-box` [5.6.1 ~> 5.6.2], `@semcore/core` [2.6.1 ~> 2.6.2]).

## [5.7.0] - 2023-09-05

### Changed

- Version preminor update due to children dependencies update (`@semcore/typography` [5.7.1 ~> 5.8.0]).

## [5.6.1] - 2023-09-05

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.6.0 ~> 5.6.1], `@semcore/core` [2.6.0 ~> 2.6.1]).

## [5.6.0] - 2023-09-04

### Changed

- Version preminor update due to children dependencies update (`@semcore/flex-box` [5.5.0 ~> 5.6.0], `@semcore/core` [2.5.0 ~> 2.6.0]).

## [5.5.0] - 2023-08-28

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.4.1 ~> 4.5.0], `@semcore/flex-box` [5.4.1 ~> 5.5.0], `@semcore/core` [2.4.1 ~> 2.5.0]).

## [5.4.1] - 2023-08-24

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.4.0 ~> 4.4.1], `@semcore/flex-box` [5.4.0 ~> 5.4.1], `@semcore/core` [2.4.0 ~> 2.4.1]).

## [5.4.0] - 2023-08-23

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.3.1 ~> 4.4.0], `@semcore/flex-box` [5.3.1 ~> 5.4.0], `@semcore/core` [2.3.1 ~> 2.4.0]).

## [5.3.1] - 2023-08-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/flex-box` [5.3.0 ~> 5.3.1], `@semcore/core` [2.3.0 ~> 2.3.1]).

## [5.3.0] - 2023-08-18

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.2.0 ~> 4.3.0], `@semcore/flex-box` [5.2.1 ~> 5.3.0], `@semcore/core` [2.2.1 ~> 2.3.0]).

## [5.2.1] - 2023-08-16

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.1.0 ~> 4.2.0], `@semcore/flex-box` [5.2.0 ~> 5.2.1], `@semcore/core` [2.2.0 ~> 2.2.1]).

## [5.2.0] - 2023-08-07

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.0.0 ~> 4.1.0], `@semcore/flex-box` [5.1.0 ~> 5.2.0]).

## [5.1.0] - 2023-08-01

### Changed

- Version minor update due to children dependencies update (`@semcore/flex-box` [5.0.0 ~> 5.1.0]).

## [5.0.0] - 2023-07-17

### Break

- Strict, backward incompatible typings.

## [4.3.37] - 2023-06-30

## [4.3.36] - 2023-06-27

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.53.4 ~> 3.54.0], `@semcore/flex-box` [4.7.31 ~> 4.7.32]).

## [4.3.35] - 2023-06-14

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.53.3 ~> 3.53.4], `@semcore/flex-box` [4.7.30 ~> 4.7.31]).

## [4.3.34] - 2023-06-12

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.53.2 ~> 3.53.3], `@semcore/flex-box` [4.7.29 ~> 4.7.30]).

## [4.3.33] - 2023-06-09

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.53.1 ~> 3.53.2], `@semcore/flex-box` [4.7.28 ~> 4.7.29]).

## [4.3.32] - 2023-06-07

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.53.0 ~> 3.53.1], `@semcore/flex-box` [4.7.27 ~> 4.7.28]).

## [4.3.31] - 2023-05-31

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.52.0 ~> 3.53.0], `@semcore/flex-box` [4.7.26 ~> 4.7.27]).

## [4.3.30] - 2023-05-25

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.51.1 ~> 3.52.0], `@semcore/flex-box` [4.7.25 ~> 4.7.26]).

## [4.3.29] - 2023-05-24

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.51.0 ~> 3.51.1], `@semcore/flex-box` [4.7.24 ~> 4.7.25]).

## [4.3.28] - 2023-05-22

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.50.7 ~> 3.51.0], `@semcore/flex-box` [4.7.23 ~> 4.7.24]).

## [4.3.27] - 2023-05-11

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.50.6 ~> 3.50.7], `@semcore/flex-box` [4.7.22 ~> 4.7.23]).

## [4.3.26] - 2023-05-04

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.50.5 ~> 3.50.6], `@semcore/flex-box` [4.7.21 ~> 4.7.22]).

## [4.3.24] - 2023-04-26

## [4.3.23] - 2023-04-24

## [4.3.22] - 2023-04-13

### Fixed

- Fixed visual keyboard focus highlight of inline links.

## [4.3.21] - 2023-03-28

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.49.1 ~> 3.50.0], `@semcore/flex-box` [4.7.17 ~> 4.7.18]).

## [4.3.11] - 2023-02-09

## [4.3.10] - 2023-01-20

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.45.0 ~> 3.46.0], `@semcore/flex-box` [4.7.6 ~> 4.7.7]).

## [4.3.8] - 2023-01-10

## [4.3.7] - 2023-01-09

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.44.1 ~> 3.44.2], `@semcore/flex-box` [4.7.3 ~> 4.7.4]).

## [4.3.6] - 2022-12-21

### Fixed

- Fixed vertical align for use as a text link.

## [4.3.5] - 2022-12-19

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.44.0 ~> 3.44.1], `@semcore/flex-box` [4.7.2 ~> 4.7.3]).

## [4.3.3] - 2022-12-14

### Fixed

- Fixed supporting ellipsis links with addon.

## [4.3.2] - 2022-12-13

### Changed

- Added `react-dom` to peer dependencies.

## [4.3.1] - 2022-12-12

### Changed

- `Link.Addon` is centered vertically.

## [4.3.0] - 2022-12-12

### Added

- Design tokens based theming.

## [4.2.3] - 2022-10-26

### Fixed

- Lazy checks for necessity of `aria-label` in non production environment.

## [4.2.2] - 2022-10-20

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.39.0 ~> 3.39.1], `@semcore/flex-box` [4.6.1 ~> 4.6.2]).

## [4.2.0] - 2022-10-10

### Changed

- Added support for React 18 🔥

## [4.1.5] - 2022-10-04

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.37.1 ~> 3.37.2], `@semcore/flex-box` [4.5.11 ~> 4.5.12]).

## [4.1.3] - 2022-08-29

### Fixed

- Fixed aria warning detection.

## [4.1.2] - 2022-08-26

### Fixed

- Change tag for `Link.Addon` from `div` to `span`

## [4.1.1] - 2022-08-24

### Fixed

- Update version `@semcore/utils` to use additional functions.

## [4.1.0] - 2022-08-19

### Added

- Added screen reader support and empty link aria-label check

## [4.0.11] - 2022-08-18

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.36.0 ~> 3.37.0], `@semcore/flex-box` [4.5.9 ~> 4.5.10]).

## [4.0.2] - 2022-05-19

### Fixed

- Updated Intergalactic internal dependencies to the latest.

## [4.0.1] - 2022-05-18

### Changed

- Version patch update due to children dependencies update (`@semcore/icon` [2.24.0 ~> 2.25.0]).

## [4.0.0] - 2022-05-17

### BREAK

- Updated styles according to the library redesign policy.

## [3.5.2] - 2022-03-21

### Changed

- Version patch update due to children dependencies update (`@semcore/typography` [3.4.1 ~> 3.4.2]).

## [3.5.0] - 2021-03-04

### Added

- Disabled animation if reduce motion is preferred.

## [3.4.2] - 2022-02-24

### Added

- Added repository field to package.json file.

## [3.4.1] - 2021-8-26

### Changed

- Add 'sideEffect=false' for more optimal build via webpack

## [3.4.0] - 2021-04-26

### Changed

- Version of dependence `@semcore/core` has been changed to `1.11`.
- Improved performance. Removed one component wrapper.
- The style processing system has been changed.
- Removed the ability to apply media styles via a plugin `babel-plugin-react-semcore`.

## [3.3.0] - 2020-12-17

### Added

- Added supported react@17.

## [3.2.2] - 2020-10-29

### Fixed

- Added the placeholder for ID style tag to improve collision protection.

## [3.2.1] - 2020-10-14

### Fixed

- fixed wrong path for ES6 build

## [3.2.0] - 2020-10-13

### Added

- Added alternative API for inserting `Addon`.

## [3.1.1] - 2020-09-08

### Fixed

- Fixed possible styles collisions between components with different versions, but same styles

## [3.1.0] - 2020-07-15

### Fixed

- Вернули свойсво `noWrap={true}` для управления CSS свойством `white-space` компонента `<Link>`
- Вернули свойсво `inline` для управления CSS свойством `display` компонента `<Link>`

## [3.0.2] - 2020-07-09

### Fixed

- Убрали цвет для ссылки по событию `:visited`. Управлять цветом для `visited` можно только при помощи свойтва `enableVisited`.

## [3.0.1] - 2020-06-25

### Fixed

- Исправлена проблема неправильной автоматической обертки в `Link.Text`.

## [3.0.0] - 2020-05-29

### BREAK

- Изменения описаны в [migration guide](/internal/migration-guide)

### Changed

- Изменился цвет активной и по ховеру ссылки c 16% на 12%

## [2.4.1] - 2020-02-13

### Fixed

- Переименовали сбилженные файлы с `sm.style.css` -> `style.css`

## [2.4.0] - 2020-02-12

### Added

- Добавлена тема `sellerly`, контрол по умолчанию цвета `light-ultramarine`

## [2.3.1] - 2020-02-04

### Fixed

- `ref` ссылки теперь возвращает DOM-ноду, а не инстанс класса
- [TS] Изменили свойство `active` для `Link` как необязательный

## [2.3.0] - 2020-02-03

### Added

- Добавлены стили для :active
- Добавлен проперти active, отвечает за отрисовку `:active` кнопки

### Fixed

- Исправлен transition нижнего бордера копонента при `:hover` и `:active`

## [2.2.1] - 2019-12-17

### Fixed

- Исправлен транспайл цветовых переменных для стилей без префиксов (`build.css`)

## [2.2.0] - 2019-12-12

### Added

- Появилась возможность добавления различных стилистических тем через CSS переменные
- Появилась возможность оптицонально подключать адаптивноссть
- Появилась возможность изолировать стили даже в пределах одной страницы

### Changed

- Изменен алгоритм вставки стилей в head

### Removed

- Убраны относительные единицы измерения(rem), которые использовались для адаптивности

## [2.1.1] - 2019-12-02

### Fixed

- Добавлен `backgound: none` для перекрытия дефолтных стилей в Safari при `tag="button"`

## [2.1.0] - 2019-11-14

### Added

- Добавлена адаптивность на маленьких экранах(<768px)

## [2.0.11] - 2019-09-30

### Changed

- Нужные зависимости перенесены в `utils`, размер должен стать меньше

## [2.0.10] - 2019-09-27

### Added

- свойство `font-family: inherit`

## [2.0.9] - 2019-09-03

### Fixed

- Исправлена ошибка в типизации

## [2.0.8] - 2019-08-14

### Fixed

- Исправлена ошибка в типизации

## [2.0.7] - 2019-08-13

### Fixed

- Убран `user-select: none;`

## [2.0.6] - 2019-08-12

### Changed

- Обновлены `utils`
- Улучшена функция оборачивания в `Text`

## [2.0.5] - 2019-08-02

### Fixed

- Исправлена ошибка в типизации

## [2.0.4] - 2019-07-31

### Fixed

- Изменен отступ от правого аддона(8px -> 4px)

## [2.0.3] - 2019-07-04

### Fixed

- Исправлена работа св-ва `noWrap`

## [2.0.2] - 2019-05-30

### Fixed

- Исправлено отображение подчеркивания при наведении на ссылку

## [2.0.1] - 2019-05-23

### Added

- Добавлено св-во `inline`

### Fixed

- Исправлена работа св-ва `noWrap`

## [2.0.0] - 2019-05-08

### BREAK

- `LinkCore` теперь экспорт по умолчанию
- Удалены `theme`
- `use=hint` переехал в отдельный компонент
- Убран `size`, теперь он берется из типографики

## [1.1.2] - 2019-03-01

### Fixed

- Исправлено поведение св-ва `enableVisited`, теперь позволяет включить браузерную подсветку `:visited` ссылок

## [1.1.1] - 2018-02-11

### Changed

- цвет ссылки с темой `link`, поведение по ховеру ссылки с темой `hint`
- обновили пакет `typography`

## [1.1.0] - 2018-12-26

### Added

- автокомплит для IDE

## [1.0.3] - 2018-11-14

### Changed

- `line-height` текста

## [1.0.2] - 2018-10-24

### Changed

- добавили возможность переопределить размер шрифта

## [1.0.1] - 2018-09-14

### Added

- `LinkCore` элемент для ручной настройки компонента

## [1.0.0] - 2018-08-29

### Added

- Release
