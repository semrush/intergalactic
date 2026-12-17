# Changelog

CHANGELOG.md standards are inspired by [keepachangelog.com](https://keepachangelog.com/en/1.0.0/).

## [18.0.3] - 2026-12-17

### Changed

- Reduced the date input focus outline from 2px to 1px.

## [18.0.0] - 2026-10-08

### BREAK

- New theme applied.

### Changed

- Updated calendar colors, cell rounding, spacing, and comparison range
outlines.
- Previous and next navigation button size from `l` to `m`.

### Fixed

- Corrected date input padding for the large size.
- Padding for month picker with size `l`.
- `Prev/Next` buttons alignment.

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

## [17.0.2] - 2026-04-30

### Fixed

- Incorrect input trigger width calculation.

## [17.0.1] - 2026-04-16

### Fixed

- Build processing to correct extract styles.

## [17.0.0] - 2026-04-15

### BREAK

- New major version.

## [16.2.4] - 2026-02-10

### Fixed

- Propagated value when `Reset` button is clicked for date range
pickers. Before: `[undefined, undefined]`, now: `[]`.

## [16.2.3] - 2025-12-18

### Fixed

- Missing translations

## [16.2.2] - 2025-11-10

### Fixed

- Space key interactions in Date Picker (unable to switch months, apply Today, keep selected date, etc.)

## [16.2.1] - 2025-10-29

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [16.4.2 ~> 16.4.3], `@semcore/button` [16.0.10 ~> 16.0.11], `@semcore/icon` [16.5.1 ~> 16.7.2], `@semcore/checkbox` [16.2.0 ~> 16.2.1], `@semcore/tooltip` [16.0.10 ~> 16.0.11], `@semcore/base-components` [16.4.0 ~> 16.4.1]).

## [16.2.0] - 2025-10-03

### Changed

- Styles for `:focus` and `:focus-visible`.
- Styles for highlighted `CalendarUnit`.

## [16.1.9] - 2025-09-17

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [16.4.0 ~> 16.4.1], `@semcore/button` [16.0.8 ~> 16.0.9], `@semcore/checkbox` [16.1.2 ~> 16.1.3], `@semcore/base-components` [16.2.2 ~> 16.2.3]).

## [16.1.8] - 2025-09-05

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [16.3.1 ~> 16.4.0], `@semcore/button` [16.0.7 ~> 16.0.8], `@semcore/icon` [16.6.0 ~> 16.7.0], `@semcore/checkbox` [16.1.1 ~> 16.1.2], `@semcore/base-components` [16.2.1 ~> 16.2.2]).

## [16.1.7] - 2025-08-29

### Changed

- Type description for `CalendarProps`.

## [16.1.6] - 2025-08-07

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [16.2.4 ~> 16.3.0], `@semcore/button` [16.0.5 ~> 16.0.6], `@semcore/icon` [16.4.0 ~> 16.5.0], `@semcore/typography` [16.1.5 ~> 16.2.0], `@semcore/checkbox` [16.0.5 ~> 16.1.0], `@semcore/base-components` [16.1.2 ~> 16.2.0]).

## [16.1.5] - 2025-07-23

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [16.2.3 ~> 16.2.4], `@semcore/button` [16.0.4 ~> 16.0.5], `@semcore/icon` [16.2.3 ~> 16.4.0], `@semcore/input` [16.0.4 ~> 16.0.5], `@semcore/checkbox` [16.0.4 ~> 16.0.5], `@semcore/tooltip` [16.0.4 ~> 16.0.5], `@semcore/base-components` [16.1.1 ~> 16.1.2]).

## [16.1.4] - 2025-07-04

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [16.2.2 ~> 16.2.3], `@semcore/button` [16.0.3 ~> 16.0.4], `@semcore/icon` [16.2.2 ~> 16.2.3], `@semcore/checkbox` [16.0.3 ~> 16.0.4], `@semcore/tooltip` [16.0.3 ~> 16.0.4], `@semcore/base-components` [16.1.0 ~> 16.1.1]).

## [16.1.3] - 2025-06-23

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [16.2.1 ~> 16.2.2], `@semcore/button` [16.0.2 ~> 16.0.3], `@semcore/dropdown` [16.0.2 ~> 16.0.3], `@semcore/checkbox` [16.0.2 ~> 16.0.3], `@semcore/base-components` [16.0.2 ~> 16.1.0]).

## [16.1.2] - 2025-06-16

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [16.2.0 ~> 16.2.1], `@semcore/button` [16.0.1 ~> 16.0.2], `@semcore/divider` [16.0.1 ~> 16.0.2], `@semcore/dropdown` [16.0.1 ~> 16.0.2], `@semcore/checkbox` [16.0.1 ~> 16.0.2], `@semcore/base-components` [16.0.1 ~> 16.0.2]).

## [16.1.1] - 2025-05-30

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [16.1.0 ~> 16.2.0], `@semcore/button` [16.0.0 ~> 16.0.1], `@semcore/icon` [16.1.0 ~> 16.2.0], `@semcore/checkbox` [16.0.0 ~> 16.0.1], `@semcore/base-components` [16.0.0 ~> 16.0.1]).

## [16.1.0] - 2025-05-23

### Changed

- Version minor update due to children dependencies update (`@semcore/base-trigger` [16.0.0 ~> 16.1.0], `@semcore/icon` [16.0.0 ~> 16.1.0]).

## [16.0.0] - 2025-05-19

### Added

- Major version.

## [4.57.2] - 2025-05-13

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.48.4 ~> 4.48.5], `@semcore/base-trigger` [4.53.1 ~> 4.53.2], `@semcore/button` [5.43.2 ~> 5.43.3], `@semcore/checkbox` [7.44.3 ~> 7.44.4], `@semcore/core` [2.39.3 ~> 2.39.4]).

## [4.57.1] - 2025-05-09

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.48.2 ~> 4.48.4], `@semcore/base-trigger` [4.53.0 ~> 4.53.1], `@semcore/button` [5.43.1 ~> 5.43.2], `@semcore/icon` [4.61.0 ~> 4.62.0], `@semcore/checkbox` [7.44.2 ~> 7.44.3], `@semcore/core` [2.39.2 ~> 2.39.3]).

## [4.57.0] - 2025-04-11

### Changed

- Version minor update due to children dependencies update (`@semcore/base-trigger` [4.52.2 ~> 4.53.0], `@semcore/icon` [4.60.2 ~> 4.61.0]).

## [4.56.1] - 2025-04-04

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.48.1 ~> 4.48.2], `@semcore/base-trigger` [4.52.1 ~> 4.52.2], `@semcore/button` [5.43.0 ~> 5.43.1], `@semcore/checkbox` [7.44.1 ~> 7.44.2], `@semcore/core` [2.39.1 ~> 2.39.2]).

## [4.56.0] - 2025-03-28

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.42.1 ~> 5.43.0]).

## [4.55.1] - 2025-03-18

### Fixed

- `dayjs` external setting in vite config.

## [4.55.0] - 2025-03-14

### Added

- Build for ESM.

## [4.54.12] - 2025-03-11

### Added

- `DisabledDates` type to describe the type of disabled dates in the application code.

## [4.54.11] - 2025-02-05

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.45.0 ~> 4.45.1], `@semcore/base-trigger` [4.51.0 ~> 4.51.1], `@semcore/button` [5.41.1 ~> 5.41.2], `@semcore/flex-box` [5.40.0 ~> 5.40.1], `@semcore/checkbox` [7.43.0 ~> 7.43.1], `@semcore/core` [2.38.0 ~> 2.38.1]).

## [4.54.10] - 2025-02-05

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [4.50.0 ~> 4.51.0], `@semcore/button` [5.41.0 ~> 5.41.1], `@semcore/icon` [4.56.0 ~> 4.57.0]).

## [4.54.9] - 2025-01-21

### Added

- `inputmode=numeric` for the DatePicker inputs.

## [4.54.8] - 2025-01-21

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [4.49.3 ~> 4.49.4], `@semcore/button` [5.40.2 ~> 5.40.3], `@semcore/dropdown` [4.42.0 ~> 4.42.1], `@semcore/icon` [4.53.1 ~> 4.55.0]).

## [4.54.7] - 2024-12-16

### Removed

- Unnecessary `role=combobox` for all inputs from popper in any Comparator.

## [4.54.6] - 2024-12-09

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [4.49.0 ~> 4.49.2], `@semcore/button` [5.40.0 ~> 5.40.1], `@semcore/dropdown` [4.41.5 ~> 4.41.7]).

## [4.54.5] - 2024-11-29

### Fixed

- Blinking when opening `DateRangeComparators`.

## [4.54.4] - 2024-11-22

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.43.2 ~> 4.43.3], `@semcore/base-trigger` [4.48.1 ~> 4.48.2], `@semcore/button` [5.39.3 ~> 5.39.4], `@semcore/dropdown` [4.41.2 ~> 4.41.3], `@semcore/checkbox` [7.41.1 ~> 7.41.2], `@semcore/core` [2.36.1 ~> 2.36.2]).

## [4.54.3] - 2024-11-15

### Changed

- Aria-label for date presets listbox.

### Added

- Translations for aria-label for date presets listbox.

## [4.54.2] - 2024-11-08

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.43.0 ~> 4.43.2], `@semcore/base-trigger` [4.48.0 ~> 4.48.1], `@semcore/button` [5.39.1 ~> 5.39.2], `@semcore/dropdown` [4.41.0 ~> 4.41.2], `@semcore/checkbox` [7.41.0 ~> 7.41.1], `@semcore/tooltip` [6.46.0 ~> 6.46.1], `@semcore/core` [2.36.0 ~> 2.36.1]).

## [4.54.1] - 2024-11-01

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.42.0 ~> 4.43.0], `@semcore/base-trigger` [4.47.0 ~> 4.48.0], `@semcore/button` [5.39.0 ~> 5.39.1], `@semcore/icon` [4.51.0 ~> 4.52.0], `@semcore/checkbox` [7.40.0 ~> 7.41.0], `@semcore/core` [2.35.0 ~> 2.36.0]).

## [4.54.0] - 2024-10-28

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.41.0 ~> 4.42.0], `@semcore/base-trigger` [4.46.0 ~> 4.47.0], `@semcore/button` [5.38.0 ~> 5.39.0], `@semcore/checkbox` [7.39.0 ~> 7.40.0], `@semcore/core` [2.34.0 ~> 2.35.0]).

## [4.53.0] - 2024-10-18

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.39.0 ~> 4.41.0], `@semcore/base-trigger` [4.45.1 ~> 4.46.0], `@semcore/button` [5.37.3 ~> 5.38.0], `@semcore/icon` [4.48.0 ~> 4.50.0], `@semcore/checkbox` [7.38.0 ~> 7.39.0], `@semcore/core` [2.33.0 ~> 2.34.0]).

## [4.52.1] - 2024-10-11

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.38.0 ~> 4.39.0], `@semcore/base-trigger` [4.45.0 ~> 4.45.1], `@semcore/button` [5.37.2 ~> 5.37.3], `@semcore/icon` [4.47.0 ~> 4.48.0], `@semcore/checkbox` [7.37.0 ~> 7.38.0], `@semcore/core` [2.32.0 ~> 2.33.0]).

## [4.52.0] - 2024-09-03

### Changed

- Calendars aria attributes and roles now makes it to be represented and announced as grid to make it accessible for screen readers.
- Calendar navigation arrows now get specific aria labels like "Previous month" and "Next month" instead of "Previous period" and "Next period".
- Popper aria role changed from "region" to "dialog".
- Input trigger got combobox role.

## [4.51.1] - 2024-09-27

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.36.0 ~> 4.36.2], `@semcore/base-trigger` [4.44.0 ~> 4.44.1], `@semcore/button` [5.37.0 ~> 5.37.1], `@semcore/icon` [4.45.0 ~> 4.46.0], `@semcore/checkbox` [7.36.0 ~> 7.36.1], `@semcore/core` [2.31.0 ~> 2.31.1]).

## [4.51.0] - 2024-09-20

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.35.0 ~> 4.36.0], `@semcore/base-trigger` [4.43.1 ~> 4.44.0], `@semcore/button` [5.36.0 ~> 5.37.0], `@semcore/checkbox` [7.35.0 ~> 7.36.0], `@semcore/core` [2.30.0 ~> 2.31.0]).

## [4.50.5] - 2024-09-06

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.32.2 ~> 4.35.0], `@semcore/base-trigger` [4.43.0 ~> 4.43.1], `@semcore/button` [5.35.2 ~> 5.36.0], `@semcore/dropdown` [4.36.3 ~> 4.36.4], `@semcore/icon` [4.44.0 ~> 4.44.1], `@semcore/checkbox` [7.34.2 ~> 7.35.0], `@semcore/tooltip` [6.40.4 ~> 6.41.0], `@semcore/core` [2.29.2 ~> 2.30.0]).

## [4.50.4] - 2024-08-23

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [4.42.2 ~> 4.43.0], `@semcore/button` [5.35.1 ~> 5.35.2], `@semcore/dropdown` [4.36.1 ~> 4.36.3], `@semcore/icon` [4.43.2 ~> 4.44.0], `@semcore/tooltip` [6.40.3 ~> 6.40.4]).

## [4.50.3] - 2024-08-12

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.35.0 ~> 5.35.1], `@semcore/tooltip` [6.40.2 ~> 6.40.3]).

## [4.50.2] - 2024-08-05

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.32.1 ~> 4.32.2], `@semcore/base-trigger` [4.42.1 ~> 4.42.2], `@semcore/button` [5.34.1 ~> 5.35.0], `@semcore/dropdown` [4.35.1 ~> 4.36.0], `@semcore/checkbox` [7.34.1 ~> 7.34.2], `@semcore/tooltip` [6.40.1 ~> 6.40.2], `@semcore/core` [2.29.1 ~> 2.29.2]).

## [4.50.1] - 2024-07-30

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.32.0 ~> 4.32.1], `@semcore/base-trigger` [4.42.0 ~> 4.42.1], `@semcore/button` [5.34.0 ~> 5.34.1], `@semcore/checkbox` [7.34.0 ~> 7.34.1], `@semcore/core` [2.29.0 ~> 2.29.1]).

## [4.50.0] - 2024-07-26

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.31.0 ~> 4.32.0], `@semcore/base-trigger` [4.41.0 ~> 4.42.0], `@semcore/button` [5.33.0 ~> 5.34.0], `@semcore/divider` [4.29.0 ~> 4.30.0], `@semcore/checkbox` [7.33.0 ~> 7.34.0], `@semcore/tooltip` [6.39.1 ~> 6.40.0], `@semcore/core` [2.28.0 ~> 2.29.0]).

## [4.49.0] - 2024-07-17

### Changed

- Version minor update due to children dependencies update (`@semcore/button` [5.32.0 ~> 5.33.0], `@semcore/tooltip` [6.37.0 ~> 6.39.0]).

## [4.48.0] - 2024-07-13

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.30.0 ~> 4.31.0], `@semcore/base-trigger` [4.40.0 ~> 4.41.0], `@semcore/button` [5.31.1 ~> 5.32.0], `@semcore/icon` [4.41.0 ~> 4.42.0], `@semcore/checkbox` [7.32.0 ~> 7.33.0], `@semcore/core` [2.27.0 ~> 2.28.0]).

## [4.47.1] - 2024-07-05

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [4.39.0 ~> 4.40.0], `@semcore/button` [5.31.0 ~> 5.31.1], `@semcore/icon` [4.39.1 ~> 4.41.0], `@semcore/tooltip` [6.36.0 ~> 6.36.1]).

## [4.47.0] - 2024-06-26

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.29.0 ~> 4.30.0], `@semcore/base-trigger` [4.38.0 ~> 4.39.0], `@semcore/button` [5.30.0 ~> 5.31.0], `@semcore/icon` [4.38.0 ~> 4.39.1], `@semcore/checkbox` [7.31.0 ~> 7.32.0], `@semcore/core` [2.26.0 ~> 2.27.0]).

## [4.46.6] - 2024-06-14

### Changed

- Version patch update due to children dependencies update (`@semcore/dropdown` [4.32.0 ~> 4.32.2]).

## [4.46.5] - 2024-06-13

### Fixed

- Show popover with error message only for opened or focused `DatePicker`.

## [4.46.4] - 2024-06-12

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.28.1 ~> 4.28.2], `@semcore/base-trigger` [4.37.1 ~> 4.37.2], `@semcore/button` [5.29.0 ~> 5.29.1], `@semcore/icon` [4.36.1 ~> 4.37.0], `@semcore/checkbox` [7.30.1 ~> 7.30.2], `@semcore/core` [2.25.1 ~> 2.25.2]).

## [4.46.3] - 2024-06-07

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [5.28.1 ~> 5.29.0], `@semcore/input` [4.28.1 ~> 4.28.2], `@semcore/tooltip` [6.34.1 ~> 6.34.3]).

## [4.46.2] - 2024-05-30

### Fixed

- Some dates might shift the month when entered in the input trigger.

## [4.46.1] - 2024-05-28

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.28.0 ~> 4.28.1], `@semcore/base-trigger` [4.37.0 ~> 4.37.1], `@semcore/button` [5.28.0 ~> 5.28.1], `@semcore/checkbox` [7.30.0 ~> 7.30.1], `@semcore/tooltip` [6.33.3 ~> 6.34.0], `@semcore/core` [2.25.0 ~> 2.25.1]).

## [4.46.0] - 2024-05-24

### Fixed

- Range pickers with disabled dates were throwing an error in console after selecting a range.

## [4.45.0] - 2024-05-23

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.27.0 ~> 4.28.0], `@semcore/base-trigger` [4.36.0 ~> 4.37.0], `@semcore/button` [5.27.0 ~> 5.28.0], `@semcore/checkbox` [7.29.0 ~> 7.30.0], `@semcore/core` [2.24.0 ~> 2.25.0]).

## [4.44.0] - 2024-05-22

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.26.2 ~> 4.27.0], `@semcore/base-trigger` [4.35.1 ~> 4.36.0], `@semcore/button` [5.26.1 ~> 5.27.0], `@semcore/checkbox` [7.28.1 ~> 7.29.0], `@semcore/core` [2.23.1 ~> 2.24.0]).

## [4.43.0] - 2024-05-09

### Fixed

- `RangeCalendar` customized children rendering layout.
- `MonthDateRangeComparator` trigger was formatting dates in trigger as dd/mm/yyyy instead of mm/yyyy.
- `disabledErrorText={null}` wasn't hiding error tooltip.
- In range pickers it was still possible to select range with disabled date.
- Hours and minutes of dates, selected from input trigger was containing current time instead of 00:00.
- `disabled` prop types.
- Unchecking "Compare to" checkbox in date range comparators wasn't clearing a date range to compare.

### Added

- Exports for `DateRangeComparatorValue` and `DateRangeComparatorFocusRange` types.

## [4.42.0] - 2024-05-17

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.25.0 ~> 4.26.1], `@semcore/base-trigger` [4.34.0 ~> 4.35.0], `@semcore/button` [5.25.0 ~> 5.26.0], `@semcore/checkbox` [7.27.0 ~> 7.28.0], `@semcore/core` [2.22.0 ~> 2.23.0]).

## [4.41.0] - 2024-05-16

### Added

- `showError` property to `*Comparator.ValueDateRange` and `*Comparator.CompareDateRange` components.
- Render children in `MonthDateRangeComparator.RangeCalendar`.

## [4.40.0] - 2024-05-09

### Added

- `showError` property to `*Comparator.ValueDateRange` and `*Comparator.CompareDateRange` components.
- Render children in `MonthDateRangeComparator.RangeCalendar`.

## [4.39.0] - 2024-04-29

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.23.2 ~> 4.24.0], `@semcore/base-trigger` [4.32.2 ~> 4.33.0], `@semcore/button` [5.23.2 ~> 5.24.0], `@semcore/typography` [5.30.2 ~> 5.31.0], `@semcore/checkbox` [7.25.2 ~> 7.26.0], `@semcore/tooltip` [6.26.2 ~> 6.27.0], `@semcore/core` [2.20.2 ~> 2.21.0]).

## [4.38.1] - 2024-04-22

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [4.23.1 ~> 4.23.2], `@semcore/base-trigger` [4.32.1 ~> 4.32.2], `@semcore/button` [5.23.1 ~> 5.23.2], `@semcore/checkbox` [7.25.1 ~> 7.25.2], `@semcore/core` [2.20.1 ~> 2.20.2]).

## [4.38.0] - 2024-04-12

### Added

- Input trigger placeholder now is localized out of the box based on `locale` prop.

### Fixed

- Added missing translations for input trigger error tooltip.
- Input trigger text was little trimmed at the end.
- Component display in dark mode.
- Input trigger referencing `label` tag support.
- Default `aria-label` for the second input of date range trigger.

## [4.37.1] - 2024-04-12

### Changed

- Input trigger now resizes to fit the content on mount and on blur.

### Fixed

- On some locale in which formatted dates are longer than the input trigger, date text was overflowing the input container.

## [4.36.1] - 2024-04-10

### Added

- Missing `@semcore/tooltip` dependency in `@semcore/date-picker` package.

## [4.36.0] - 2024-03-14

### Changed

- Error tooltip appears on user attempt to input disabled date in date input.

### Added

- `disabledErrorText` prop to control error in tooltip.

### Fixed

- Types of `disabled` prop of `DateRangeComparator` and `MonthDateRangeComparator`.

## [4.35.0] - 2024-03-27

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.21.1 ~> 4.22.0], `@semcore/base-trigger` [4.30.1 ~> 4.31.0], `@semcore/button` [5.21.1 ~> 5.22.0], `@semcore/checkbox` [7.23.2 ~> 7.24.0], `@semcore/core` [2.18.1 ~> 2.19.0]).

## [4.34.0] - 2024-03-25

### Added

- `DateRangeComparator` and `MonthDateRangeComparator` missing translations.

## [4.33.0] - 2024-03-22

### Changed

- Version minor update due to children dependencies update (`@semcore/base-trigger` [4.29.0 ~> 4.30.0], `@semcore/icon` [4.28.0 ~> 4.29.0]).

## [4.32.1] - 2024-03-19

### Changed

- Version patch update due to children dependencies update (`@semcore/typography` [5.27.0 ~> 5.27.1], `@semcore/checkbox` [7.23.0 ~> 7.23.1]).

## [4.32.0] - 2024-03-15

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.20.5 ~> 4.21.0], `@semcore/base-trigger` [4.28.0 ~> 4.29.0], `@semcore/button` [5.20.5 ~> 5.21.0], `@semcore/icon` [4.27.1 ~> 4.28.0], `@semcore/checkbox` [7.22.3 ~> 7.23.0], `@semcore/core` [2.17.5 ~> 2.18.0]).

## [4.31.0] - 2024-03-08

### Changed

- Selected date range now is immediately represented in input trigger even before clicking the apply button.
- While typings date range in input trigger, the calendar changes displayed period to a typed one.

## [4.30.5] - 2024-03-08

### Fixed

- In month date range pickers the second calendar was not usable from the keyboard.

## [4.30.4] - 2024-03-07

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.27.0 ~> 4.27.1]).

## [4.30.3] - 2024-03-07

### Fixed

- Rolled back change format of `date` property in children render function of `MonthPicker` and `MonthRangePicker` components.

## [4.30.2] - 2024-03-05

### Changed

- Use `event.key` instead of `event.code`.

## [4.30.1] - 2024-03-01

### Fixed

- Style for today (current) date border.

## [4.30.0] - 2024-02-28

### Fixed

- Keyboard navigation was not working in calendars of `DateRangeComparator` and `MonthDateRangeComparator` components.
- Paddings of `DateRangeComparator` and `MonthDateRangeComparator` periods presets (from `0` to `8px`).
- Removed Input trigger invalid `aria` attributes.

### Changed

- Calendars now are focusable by keyboard, focus order of default (unwrapped) popper is changed to put periods presets and apply/clear button first.
- Assistive technologies now announce navigated calendar cell and period.
- Assistive technologies now announce what date ranges will be selected.
- New `Cmd+Enter`/`Ctrl+Enter` keyboard shortcut to apply selected date ranges.

## [4.29.2] - 2024-02-27

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.26.4 ~> 4.26.5]).

## [4.29.1] - 2024-02-26

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.26.3 ~> 4.26.4]).

## [4.29.0] - 2024-02-22

### Changed

- `DateRangeComparator` and `MonthDateRangeComparator` got new subcomponents `DateRangeComparator.Periods.Divider`, `DateRangeComparator.Periods.Column`, `DateRangeComparator.Periods.Options` and `DateRangeComparator.Periods.Controls` that allows customize comparators sidebars.
- `DateRangeComparator` and `MonthDateRangeComparator` apply and clear buttons default placement is changed from footer to sidebar.

## [4.28.4] - 2024-02-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.20.2 ~> 4.20.3], `@semcore/base-trigger` [4.26.1 ~> 4.26.2], `@semcore/button` [5.20.2 ~> 5.20.3], `@semcore/checkbox` [7.22.0 ~> 7.22.1], `@semcore/core` [2.17.2 ~> 2.17.3]).

## [4.28.3] - 2024-02-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/typography` [5.26.0 ~> 5.26.1], `@semcore/checkbox` [7.21.4 ~> 7.22.0]).

## [4.28.2] - 2024-02-19

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.26.0 ~> 4.26.1]).

## [4.28.1] - 2024-02-16

### Changed

- Version prepatch update due to children dependencies update (`@semcore/dropdown` [4.19.2 ~> 4.19.3]).

## [4.28.0] - 2024-02-14

### Changed

- Version preminor update due to children dependencies update (`@semcore/base-trigger` [4.25.1 ~> 4.26.0], `@semcore/icon` [4.25.0 ~> 4.26.0]).

## [4.27.2] - 2024-02-13

### Changed

- Version prepatch update due to children dependencies update (`@semcore/checkbox` [7.21.3 ~> 7.21.4]).

## [4.27.1] - 2024-02-09

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.20.1 ~> 4.20.2], `@semcore/base-trigger` [4.25.0 ~> 4.25.1], `@semcore/button` [5.20.1 ~> 5.20.2], `@semcore/icon` [4.24.1 ~> 4.25.0], `@semcore/checkbox` [7.21.2 ~> 7.21.3], `@semcore/core` [2.17.1 ~> 2.17.2]).

## [4.27.0] - 2024-02-07

### Changed

- Version preminor update due to children dependencies update (`@semcore/base-trigger` [4.24.1 ~> 4.25.0]).

## [4.26.1] - 2024-02-06

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.20.0 ~> 4.20.1], `@semcore/base-trigger` [4.24.0 ~> 4.24.1], `@semcore/button` [5.20.0 ~> 5.20.1], `@semcore/flex-box` [5.18.0 ~> 5.19.0], `@semcore/input` [4.20.0 ~> 4.20.1], `@semcore/checkbox` [7.21.0 ~> 7.21.2], `@semcore/core` [2.17.0 ~> 2.17.1]).

## [4.26.0] - 2024-02-01

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.19.1 ~> 4.20.0], `@semcore/base-trigger` [4.23.1 ~> 4.24.0], `@semcore/button` [5.19.1 ~> 5.20.0], `@semcore/checkbox` [7.20.1 ~> 7.21.0], `@semcore/core` [2.16.1 ~> 2.17.0]).

## [4.25.3] - 2024-02-01

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.19.0 ~> 4.19.1], `@semcore/base-trigger` [4.23.0 ~> 4.23.1], `@semcore/button` [5.19.0 ~> 5.19.1], `@semcore/checkbox` [7.20.0 ~> 7.20.1], `@semcore/core` [2.16.0 ~> 2.16.1]).

## [4.25.2] - 2024-01-29

### Fixed

- View of Apply/Reset buttons in Popper with empty `periods`.

## [4.25.1] - 2024-01-24

### Changed

- Version prepatch update due to children dependencies update (`@semcore/checkbox` [7.19.0 ~> 7.19.1]).

## [4.25.0-prerelease.10] - 2024-01-23

### Changed

- interaction with component - it'll open with `Enter`, `Space`, `ArrowDown` or `mouse click`.

## [4.24.0] - 2024-01-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.17.0 ~> 4.18.0], `@semcore/base-trigger` [4.21.0 ~> 4.22.0], `@semcore/button` [5.17.0 ~> 5.18.0], `@semcore/checkbox` [7.18.0 ~> 7.19.0], `@semcore/core` [2.14.0 ~> 2.15.0]).

## [4.23.0] - 2024-01-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/base-trigger` [4.20.2 ~> 4.21.0], `@semcore/button` [5.16.0 ~> 5.17.0], `@semcore/checkbox` [7.17.1 ~> 7.18.0], `@semcore/core` [2.13.1 ~> 2.14.0]).

## [4.22.2] - 2024-01-15

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.20.1 ~> 4.20.2], `@semcore/icon` [4.20.1 ~> 4.20.2]).

## [4.22.1] - 2023-12-29

### Fixed

- Disabled dates should not be available from the keyboard.
- Months should change when goes outside the current period.

## [4.22.0] - 2023-12-22

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.15.1 ~> 4.16.0], `@semcore/base-trigger` [4.19.1 ~> 4.20.0], `@semcore/button` [5.14.1 ~> 5.15.0], `@semcore/checkbox` [7.16.2 ~> 7.17.0], `@semcore/core` [2.12.1 ~> 2.13.0]).

## [4.21.1] - 2023-12-20

### Added

- `preselectedValue` and `onPreselectedValueChange` API to `DatePickerRange` and `MonthRangePicker` components for more control over.
- `preselectedValue`, `onPreselectedValueChange`, `preselectedCompare`, `onPreselectedCompareChange`, `compareToggle`, `onCompareToggleChange`, `focusedRange` and `onFocusedRangeChange` apis to `DateRangeComparator` and `MonthDateRangeComparator` components for more control over.

## [4.21.0] - 2023-12-07

### Added

- `preselectedValue` and `onPreselectedValueChange` API to `DatePickerRange` and `MonthRangePicker` components for more control over.
- `preselectedValue`, `onPreselectedValueChange`, `preselectedCompare`, `onPreselectedCompareChange`, `compareToggle`, `onCompareToggleChange`, `focusedRange` and `onFocusedRangeChange` apis to `DateRangeComparator` and `MonthDateRangeComparator` components for more control over.

## [4.21.0-prerelease.10] - 2023-12-07

### Added

- `preselectedValue` and `onPreselectedValueChange` API to `DatePickerRange` and `MonthRangePicker` components for more control over.
- `preselectedValue`, `onPreselectedValueChange`, `preselectedCompare`, `onPreselectedCompareChange`, `compareToggle`, `onCompareToggleChange`, `focusedRange` and `onFocusedRangeChange` apis to `DateRangeComparator` and `MonthDateRangeComparator` components for more control over.

## [4.20.2] - 2023-12-15

### Added

- Set `displayedPeriod` from current `value` for each open of `Calendar`.

## [4.20.1] - 2023-12-07

### Changed

- Version prepatch update due to children dependencies update (`@semcore/checkbox` [7.16.0 ~> 7.16.1]).

## [4.20.0] - 2023-12-06

### Changed

- Version preminor update due to children dependencies update (`@semcore/base-trigger` [4.18.0 ~> 4.19.0], `@semcore/button` [5.13.0 ~> 5.14.0], `@semcore/dropdown` [4.12.0 ~> 4.13.0], `@semcore/checkbox` [7.15.0 ~> 7.16.0], `@semcore/core` [2.11.0 ~> 2.12.0]).

## [4.19.0] - 2023-11-30

### Fixed

- Input trigger were not displaying date or date range when it is passed as number or string.

## [4.18.1] - 2023-11-30

### Fixed

- `DateRangeComparator` and `MonthDateRangeComparator` compare date input was not visually disabled during inaccessible state.

## [4.18.0] - 2023-11-28

### Added

- Added `DateRangeComparator` and `MonthDateRangeComparator` components.

## [4.17.0] - 2023-11-24

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.10.3 ~> 4.13.0], `@semcore/base-trigger` [4.16.1 ~> 4.17.0], `@semcore/button` [5.11.3 ~> 5.12.0], `@semcore/core` [2.9.2 ~> 2.10.0]).

## [4.16.2] - 2023-11-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.10.2 ~> 4.10.3], `@semcore/base-trigger` [4.16.0 ~> 4.16.1], `@semcore/button` [5.11.2 ~> 5.11.3], `@semcore/core` [2.9.1 ~> 2.9.2]).

## [4.16.1] - 2023-11-14

### Changed

- Version prepatch update due to children dependencies update (`@semcore/dropdown` [4.10.1 ~> 4.10.2]).

## [4.16.0] - 2023-11-13

### Changed

- Version preminor update due to children dependencies update (`@semcore/base-trigger` [4.15.2 ~> 4.16.0], `@semcore/icon` [4.15.0 ~> 4.16.0]).

## [4.15.4] - 2023-11-10

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.15.1 ~> 4.15.2], `@semcore/icon` [4.14.1 ~> 4.15.0]).

## [4.15.3] - 2023-11-09

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.10.1 ~> 4.10.2], `@semcore/base-trigger` [4.15.0 ~> 4.15.1], `@semcore/button` [5.11.0 ~> 5.11.1], `@semcore/core` [2.9.0 ~> 2.9.1]).

## [4.15.2] - 2023-11-06

### Fixed

- "Today" button wasn't disabling with DatePicker `disabled` prop.

## [4.15.0] - 2023-11-06

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.9.0 ~> 4.10.1], `@semcore/base-trigger` [4.14.0 ~> 4.15.0], `@semcore/button` [5.10.0 ~> 5.11.0], `@semcore/icon` [4.13.0 ~> 4.14.0], `@semcore/core` [2.8.0 ~> 2.9.0]).

## [4.14.0] - 2023-10-27

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.8.4 ~> 4.9.0], `@semcore/base-trigger` [4.13.0 ~> 4.14.0], `@semcore/button` [5.9.3 ~> 5.10.0], `@semcore/icon` [4.12.0 ~> 4.13.0], `@semcore/typography` [5.13.0 ~> 5.14.0], `@semcore/core` [2.7.7 ~> 2.8.0]).

## [4.13.0] - 2023-10-26

### Changed

- Version preminor update due to children dependencies update (`@semcore/base-trigger` [4.12.2 ~> 4.13.0], `@semcore/icon` [4.11.2 ~> 4.12.0]).

## [4.12.3] - 2023-10-24

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.8.3 ~> 4.8.4], `@semcore/base-trigger` [4.12.1 ~> 4.12.2], `@semcore/button` [5.9.2 ~> 5.9.3], `@semcore/core` [2.7.6 ~> 2.7.7]).

## [4.12.2] - 2023-10-16

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.8.2 ~> 4.8.3], `@semcore/base-trigger` [4.12.0 ~> 4.12.1], `@semcore/button` [5.9.1 ~> 5.9.2], `@semcore/core` [2.7.5 ~> 2.7.6]).

## [4.12.1] - 2023-10-13

### Changed

- Version prepatch update due to children dependencies update (`@semcore/button` [5.9.0 ~> 5.9.1]).

## [4.12.0] - 2023-10-10

### Changed

- Version preminor update due to children dependencies update (`@semcore/base-trigger` [4.11.0 ~> 4.12.0], `@semcore/button` [5.8.5 ~> 5.9.0], `@semcore/flex-box` [5.7.5 ~> 5.8.0]).

## [4.11.0] - 2023-10-09

### Added

- `nl` locale support.

## [4.10.5] - 2023-10-06

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.8.1 ~> 4.8.2], `@semcore/base-trigger` [4.10.1 ~> 4.10.2], `@semcore/button` [5.8.4 ~> 5.8.5], `@semcore/core` [2.7.4 ~> 2.7.5]).

## [4.10.4] - 2023-10-03

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.8.0 ~> 4.8.1], `@semcore/base-trigger` [4.10.0 ~> 4.10.1], `@semcore/button` [5.8.3 ~> 5.8.4], `@semcore/core` [2.7.3 ~> 2.7.4]).

## [4.10.3] - 2023-10-02

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.7.2 ~> 4.8.0], `@semcore/base-trigger` [4.9.2 ~> 4.10.0], `@semcore/button` [5.8.2 ~> 5.8.3], `@semcore/icon` [4.9.2 ~> 4.10.0], `@semcore/core` [2.7.2 ~> 2.7.3]).

## [4.10.2] - 2023-09-20

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.9.1 ~> 4.9.2], `@semcore/button` [5.8.1 ~> 5.8.2], `@semcore/core` [2.7.1 ~> 2.7.2]).

## [4.10.1] - 2023-09-20

### Fixed

- Fixed types for `value` and `onChange` in DateRangePicker. Trigger.

## [4.10.0] - 2023-09-19

### Changed

- Version preminor update due to children dependencies update (`@semcore/base-trigger` [4.8.3 ~> 4.9.0], `@semcore/icon` [4.8.3 ~> 4.9.0]).

## [4.9.0] - 2023-09-15

### Changed

- Version preminor update due to children dependencies update (`@semcore/typography` [5.9.0 ~> 5.10.0]).

## [4.8.5] - 2023-09-13

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.6.3 ~> 4.7.0], `@semcore/base-trigger` [4.8.2 ~> 4.8.3], `@semcore/button` [5.7.3 ~> 5.8.0], `@semcore/icon` [4.8.2 ~> 4.8.3], `@semcore/typography` [5.8.2 ~> 5.9.0], `@semcore/core` [2.6.3 ~> 2.7.0]).

## [4.8.4] - 2023-09-12

### Fixed

- Enforced input trigger line height to prevent visual break due to non `normal` line height on page.

## [4.8.3] - 2023-09-12

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.8.1 ~> 4.8.2], `@semcore/button` [5.7.2 ~> 5.7.3], `@semcore/core` [2.6.2 ~> 2.6.3]).

## [4.8.2] - 2023-09-08

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.6.1 ~> 4.6.2], `@semcore/base-trigger` [4.8.0 ~> 4.8.1], `@semcore/button` [5.7.1 ~> 5.7.2], `@semcore/core` [2.6.1 ~> 2.6.2]).

## [4.8.1] - 2023-09-08

### Fixed

- Navigation arrow in calendar that were navigating to the next month/year was visually displayed as a navigation arrow to the previous month/year.

## [4.8.0] - 2023-09-05

### Changed

- Version preminor update due to children dependencies update (`@semcore/base-trigger` [4.7.1 ~> 4.8.0], `@semcore/icon` [4.7.1 ~> 4.8.0], `@semcore/typography` [5.7.1 ~> 5.8.0]).

## [4.7.1] - 2023-09-05

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.7.0 ~> 4.7.1], `@semcore/button` [5.7.0 ~> 5.7.1], `@semcore/core` [2.6.0 ~> 2.6.1]).

## [4.7.0] - 2023-09-04

### Changed

- Version preminor update due to children dependencies update (`@semcore/base-trigger` [4.6.0 ~> 4.7.0], `@semcore/button` [5.6.0 ~> 5.7.0], `@semcore/core` [2.5.0 ~> 2.6.0]).

## [4.6.0] - 2023-08-28

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.4.1 ~> 4.5.0], `@semcore/base-trigger` [4.5.1 ~> 4.6.0], `@semcore/button` [5.5.1 ~> 5.6.0], `@semcore/core` [2.4.1 ~> 2.5.0]).

## [4.5.1] - 2023-08-24

### Changed

- Version prepatch update due to children dependencies update (`@semcore/utils` [4.4.0 ~> 4.4.1], `@semcore/base-trigger` [4.5.0 ~> 4.5.1], `@semcore/button` [5.5.0 ~> 5.5.1], `@semcore/input-mask` [5.5.0 ~> 5.6.0], `@semcore/core` [2.4.0 ~> 2.4.1]).

## [4.5.0] - 2023-08-23

### Changed

- Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

## [4.4.0] - 2023-08-23

### Fixed

- Fixed token for hover state of the range cell (`SCalendarUnit[selected]`).

## [4.3.3] - 2023-08-22

### Fixed

- MonthPicker default locale wasn't `en` and was based on the system locale.

## [4.3.1] - 2023-08-21

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.4.0 ~> 4.4.1], `@semcore/button` [5.3.0 ~> 5.3.1], `@semcore/core` [2.3.0 ~> 2.3.1]).

## [4.3.0] - 2023-08-18

### Changed

- Version preminor update due to children dependencies update (`@semcore/utils` [4.2.0 ~> 4.3.0], `@semcore/base-trigger` [4.3.2 ~> 4.4.0], `@semcore/button` [5.2.2 ~> 5.3.0], `@semcore/core` [2.2.1 ~> 2.3.0]).

## [4.2.2] - 2023-08-18

### Changed

- Version prepatch update due to children dependencies update (`@semcore/base-trigger` [4.3.1 ~> 4.3.2], `@semcore/button` [5.2.1 ~> 5.2.2], `@semcore/neighbor-location` [4.2.0 ~> 4.2.1]).

## [4.2.1] - 2023-08-14

### Changed

- Version minor update due to children dependencies update (`@semcore/core` [2.2.0 ~> 2.2.1]).

## [4.2.0] - 2023-08-07

### Changed

- Version minor update due to children dependencies update (`@semcore/utils` [4.0.0 ~> 4.1.0], `@semcore/base-trigger` [4.2.0 ~> 4.3.0], `@semcore/button` [5.1.0 ~> 5.2.0]).

## [4.1.1] - 2023-08-01

### Fixed

- Different calendar cells color for selected and highlighted states.

## [4.1.0] - 2023-07-27

### Changed

- Use `event.key` instead of `event.code` for better support of non QWERTY keyboard layouts.

## [4.0.1] - 2023-07-24

### Fixed

- `SingleDateInput` props strictness.

## [4.0.0] - 2023-07-17

### BREAK

- `DatePicker.Trigger` now represents input trigger (previously available as `DatePicker.InputTrigger`). Old and deprecated trigger still available as `.ButtonTrigger`.
- Strict, backward incompatible typings.

## [3.9.6] - 2023-06-30

## [3.9.5] - 2023-06-28

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.12.0 ~> 3.12.1], `@semcore/icon` [3.15.3 ~> 3.16.0]).

## [3.9.4] - 2023-06-26

### Fixed

- React warning about passing `null` to the input element.

## [3.9.2] - 2023-06-14

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.53.3 ~> 3.53.4], `@semcore/base-trigger` [3.11.1 ~> 3.11.2], `@semcore/button` [4.4.6 ~> 4.4.7]).

## [3.9.1] - 2023-06-13

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.11.0 ~> 3.11.1]).

## [3.9.0] - 2023-06-12

## [3.8.3] - 2023-06-12

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.53.2 ~> 3.53.3], `@semcore/base-trigger` [3.10.1 ~> 3.10.2], `@semcore/button` [4.4.5 ~> 4.4.6]).

## [3.8.2] - 2023-06-12

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.10.0 ~> 3.10.1]).

## [3.8.1] - 2023-06-09

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.53.1 ~> 3.53.2], `@semcore/base-trigger` [3.9.0 ~> 3.10.0], `@semcore/button` [4.4.4 ~> 4.4.5], `@semcore/icon` [3.14.16 ~> 3.15.0]).

## [3.8.0] - 2023-06-09

### Added

- Polish (`pl`) locale support.

## [3.7.0] - 2023-06-07

### Fixed

- Fixed browser focus cursor position after picking date with mouse.

## [3.6.46] - 2023-06-06

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.6.3 ~> 3.7.0]).

## [3.6.45] - 2023-05-31

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.52.0 ~> 3.53.0], `@semcore/base-trigger` [3.6.2 ~> 3.6.3], `@semcore/button` [4.4.2 ~> 4.4.3]).

## [3.6.44] - 2023-05-25

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.51.1 ~> 3.52.0], `@semcore/base-trigger` [3.6.1 ~> 3.6.2], `@semcore/button` [4.4.1 ~> 4.4.2]).

## [3.6.43] - 2023-05-24

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.51.0 ~> 3.51.1], `@semcore/base-trigger` [3.6.0 ~> 3.6.1], `@semcore/button` [4.4.0 ~> 4.4.1]).

## [3.6.42] - 2023-05-24

### Fixed

- Use en-dash symbol as range separator.

## [3.6.41] - 2023-05-22

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.50.7 ~> 3.51.0], `@semcore/base-trigger` [3.5.19 ~> 3.6.0], `@semcore/button` [4.3.24 ~> 4.4.0], `@semcore/input` [3.5.25 ~> 3.6.25]).

## [3.6.40] - 2023-05-11

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.50.6 ~> 3.50.7], `@semcore/base-trigger` [3.5.18 ~> 3.5.19], `@semcore/button` [4.3.23 ~> 4.3.24]).

## [3.6.39] - 2023-05-04

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.50.5 ~> 3.50.6], `@semcore/base-trigger` [3.5.17 ~> 3.5.18], `@semcore/button` [4.3.22 ~> 4.3.23], `@semcore/divider` [3.2.21 ~> 3.2.22]).

## [3.6.36] - 2023-04-28

## [3.6.35] - 2023-04-24

### Changed

- Improved date picker rendering performance.

## [3.6.34] - 2023-04-24

### Fixed

- Fixed issue with custom styles when using `shadow-loader` plugin.

## [3.6.33] - 2023-04-17

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.50.0 ~> 3.50.3], `@semcore/base-trigger` [3.5.14 ~> 3.5.15], `@semcore/button` [4.3.19 ~> 4.3.20], `@semcore/input` [3.5.18 ~> 3.5.20], `@semcore/input-mask` [4.4.19 ~> 4.5.0]).

## [3.6.31] - 2023-03-28

### Added

- Added default color (`--intergalactic-text-primary`) to the component.

## [3.6.30] - 2023-03-28

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.49.1 ~> 3.50.0], `@semcore/base-trigger` [3.5.13 ~> 3.5.14], `@semcore/button` [4.3.17 ~> 4.3.18]).

## [3.6.21] - 2023-03-10

### Fixed

- Fixed design token for selected period

## [3.6.20] - 2023-03-09

### Fixed

- Fixed broken interaction of deprecated button trigger.

## [3.6.19] - 2023-03-06

### Changed

- Version patch update due to children dependencies update (`@semcore/dropdown` [3.4.11 ~> 3.4.12]).

## [3.6.17] - 2023-03-01

## [3.6.16] - 2023-02-24

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.5.2 ~> 3.5.3], `@semcore/icon` [3.12.0 ~> 3.13.0]).

## [3.6.15] - 2023-02-22

## [3.6.14] - 2023-02-21

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.47.0 ~> 3.47.1], `@semcore/base-trigger` [3.5.0 ~> 3.5.1], `@semcore/button` [4.3.9 ~> 4.3.10]).

## [3.6.11] - 2023-02-13

## [3.6.10] - 2023-02-09

### Changed

- Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

## [3.6.9] - 2023-01-20

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.45.0 ~> 3.46.0], `@semcore/base-trigger` [3.4.8 ~> 3.4.9], `@semcore/button` [4.3.6 ~> 4.3.7], `@semcore/icon` [3.7.0 ~> 3.8.0]).

## [3.6.7] - 2023-01-19

### Fixed

- Fixed `DatePicker.InputTrigger` edited text highlight color.

## [3.6.6] - 2023-01-11

### Changed

- Version patch update due to children dependencies update (`@semcore/utils` [3.44.1 ~> 3.44.2], `@semcore/base-trigger` [3.4.3 ~> 3.4.4], `@semcore/button` [4.3.3 ~> 4.3.4]).

## [3.6.0] - 2022-12-14

### Added

- Added internationalization of aria attributes.

## [3.5.2] - 2022-12-13

### Changed

- Added `react-dom` to peer dependencies.

## [3.5.1] - 2022-12-12

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.3.0 ~> 3.3.1]).

## [3.5.0] - 2022-12-12

### Added

- Design tokens based theming.

## [3.4.14] - 2022-11-29

### Fixed

- Fixed InputTrigger subcomponent types.

## [3.4.13] - 2022-11-28

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.2.8 ~> 3.2.9]).

## [3.4.8] - 2022-11-05

### Fixed

- Fixed input trigger visual divergence from initial design.

## [3.4.7] - 2022-11-03

### Fixed

- Removed lock on fixed version of `@semcore/input`.

## [3.4.6] - 2022-11-03

### Changed

- Version patch update due to children dependencies update (`@semcore/input-mask` [4.3.3 ~> 4.3.4]).

## [3.4.1] - 2022-10-17

### Changed

- Reverting changes from version `3.3.12` as these changes are implemented in the `utils/lib/addonTextChildren`.

## [3.4.0] - 2022-10-10

### Changed

- Added support for React 18 🔥
- Extended version range for dependency `@semcore/icons`.

## [3.3.14] - 2022-10-10

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.0.24 ~> 3.1.0], `@semcore/button` [4.0.18 ~> 4.1.0]).

## [3.3.12] - 2022-10-04

### Changed

- Changed the way to check the contents of the trigger for `ButtonTrigger`

## [3.3.11] - 2022-10-04

### Changed

- Changed utils function for `ButtonTrigger`

## [3.3.10] - 2022-10-03

### Fixed

- Fixed unexpected margin of calendar grid cells in Safari browser.

## [3.3.9] - 2022-10-03

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.0.21 ~> 3.0.22], `@semcore/icon` [2.32.0 ~> 2.32.1]).

## [3.3.0] - 2022-08-22

### Added

- Added Turkish langauge support.

## [3.2.1] - 2022-08-19

### Changed

- Version patch update due to children dependencies update (`@semcore/button` [4.0.12 ~> 4.0.13]).

## [3.2.0] - 2022-08-18

### Changed

- Removed spaces around dash in formatted date.

## [3.1.4] - 2022-08-18

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.0.15 ~> 3.0.16], `@semcore/icon` [2.30.0 ~> 2.30.1]).

## [3.1.0] - 2022-07-29

### Added

- Added new button components `Apply` and `Reset` for `DateRangePicker` and `MonthRangePicker`.

## [3.0.13] - 2022-07-25

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.0.10 ~> 3.0.11], `@semcore/icon` [2.29.1 ~> 2.29.2]).

## [3.0.2] - 2022-05-19

### Fixed

- Updated Intergalactic internal dependencies to the latest.

## [3.0.1] - 2022-05-18

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [3.0.0 ~> 3.0.1], `@semcore/icon` [2.24.0 ~> 2.25.0]).

## [3.0.0] - 2022-05-17

### BREAK

- Updated styles according to the library redesign policy.
- Remove value "xl" for "size".

## [2.8.5] - 2022-05-16

### Changed

- Version patch update due to children dependencies update (`@semcore/base-trigger` [2.6.4 ~> 2.6.5], `@semcore/icon` [2.21.0 ~> 2.24.0]).

## [2.8.0] - 2021-03-04

### Added

- Disabled animation if reduce motion is preferred.

## [2.7.3] - 2022-02-24

### Added

- Added repository field to package.json file.

## [2.7.1] - 2022-01-18

### Changed

- Up version icons and use new icon.

## [2.5.6] - 2021-10-22

### Fixed

- Fixed clear highlighted data after close popup in `DataRangePicker`.

## [2.5.5] - 2021-9-21

### Changed

- Changed WeekDay styles from uppercase to capital case

## [2.5.4] - 2021-9-1

### Fixed

- Fixed change `displayedPeriod` after change `value` for family pickers.

## [2.5.3] - 2021-8-26

### Changed

- Add 'sideEffect=false' for more optimal build via webpack

## [2.5.2] - 2021-08-20

### Fixed

- [TS] added types for default values.
- Fixed set `displayedPeriod` for family pickers.

## [2.5.0] - 2021-07-13

### Fixed

- [TS] fixed types.
- Added styles for element `today` in Calendar.
- Fixed show title for `MonthRangePicker`.

## [2.4.1] - 2021-06-21

### Fixed

- Сorrect access to properties from getters function

## [2.4.0] - 2021-06-10

### Changed

- Version of dependence `@semcore/core` has been changed to `1.11`.
- Improved performance. Removed one component wrapper.
- The style processing system has been changed.
- Removed the ability to apply media styles via a plugin `babel-plugin-react-semcore`.
- Added support keydown arrows for choose date to calendar.

## [2.3.2] - 2021-05-05

### Fixed

- Fixed short display date for identity months for Trigger.

## [2.3.1] - 2021-02-24

### Fixed

- Fixed set `weekStart` for component `Calendar`. Now you can change `weekStart` for global object `Ls`.

## [2.3.0] - 2021-02-20

### Added

- Added support two languages `Korean, Vietnamese`.

## [2.2.1] - 2021-02-17

### Fixed

- Fixed display if one day is selected and if the same month of a different year is selected.

## [2.2.0] - 2021-02-16

### Added

- Added supported react@17.

## [2.0.8] - 2020-10-29

### Fixed

- Added the placeholder for ID style tag to improve collision protection.

## [2.0.7] - 2020-10-26

### Fixed

- Getting options from `dayjs` for current localization.

## [2.0.6] - 2020-10-14

### Fixed

- fixed wrong path for ES6 build

## [2.0.5] - 2020-10-09

### Fixed

- Add margin bottom for the block with periods

## [2.0.4] - 2020-09-08

### Fixed

- Fixed possible styles collisions between components with different versions, but same styles

## [2.0.3] - 2020-09-07

### Fixed

- Flag `sideEffects` now contain list of files with side effects

## [2.0.2] - 2020-09-03

### Fixed

- Added flag `sideEffects: false` to package.json

## [2.0.1] - 2020-07-14

### Changed

- Улучшена производительность. Теперь внутренние компоненты не перерендриваються из-за создания новых функций-хендлеров.

## [2.0.0] - 2020-06-19

### BREAK

- Изменения описаны в [migration guide](/internal/migration-guide)

### Changed

- изменили цвет по ховеру для дней в календаре, c 16% на 12%

## [1.5.0] - 2020-04-09

### Fixed

- Исправли поведение проставления дней недели в календаре, теперь она зависит от локали, которую вы выбираете. Для
локалолей `en, ja` началом недели будет воскресенье, для всех остальных - понедельник.

## [1.4.1] - 2020-02-18

### Fixed

- Обнуляем так же и милисекунды для всех компонентов использующих `new Date()`

## [1.4.0] - 2020-02-12

### Fixed

- Обнуляем текущее время для сегодняшней даты во всех компонентах использующих `new Date()`

### Added

- Добавили на каждый компонент `data-testid` атрибут с его именем

## [1.3.1] - 2019-12-17

### Fixed

- Исправлен транспайл цветовых переменных для стилей без префиксов (`build.css`)

## [1.3.0] - 2019-12-12

### Added

- Появилась возможность добавления различных стилистических тем через CSS переменные
- Появилась возможность оптицонально подключать адаптивноссть
- Появилась возможность изолировать стили даже в пределах одной страницы

### Changed

- Изменен алгоритм вставки стилей в head

### Removed

- Убраны относительные единицы измерения(rem), которые использовались для адаптивности

## [1.2.1] - 2019-11-25

### Fixed

- Исправлен тип методов `onChange` всех Picker'ов
- Исправлена ошибка при передаче значения `null` в `value` всех Picker'ов

## [1.2.0] - 2019-10-23

### Added

- Добавлена локализация для кнопок Apply/Reset

## [1.1.3] - 2019-10-14

### Added

- Добавлен `forwardRef` для `ButtonTrigger`

## [1.1.2] - 2019-10-09

### Changed

- Добавлен импорт `ButtonTrigger`

## [1.1.1] - 2019-10-07

### Changed

- Добавлена зависимость от `@semcore/base-trigger`

## [1.1.0] - 2019-10-04

### Added

- Добавлен свойство `unclearable`

## [1.0.3] - 2019-09-30

### Changed

- Нужные зависимости перенесены в `utils`, размер должен стать меньше

## [1.0.2] - 2019-09-27

### Fixed

- Исправлен дефолтный список периодов

## [1.0.1] - 2019-09-25

### Fixed

- Исправлена верствка кнопок `Apply`/`Reset`

## [1.0.0] - 2019-09-25

### Added

- Добавлен `MonthPicker`/`MonthRangePicker`

### Fixed

- Исправлены ошибки типизации `DatePicker` & `DateRangePicker`

## [1.0.0-6] - 2019-08-12

### Changed

- Обновлены `utils`
- Улучшена функция оборачивания в `Text`

## [1.0.0-5] - 2019-07-31

### Fixed

- Исправлена сборка для рендера CSS на сервере

## [1.0.0-4] - 2019-07-25

### Changed

- Исправлены ts типы

## [1.0.0-3] - 2019-07-25

### Added

- Добавлен правильный триггер-кнопка

## [1.0.0-1] - 2019-07-25

### Added

- Initial release
