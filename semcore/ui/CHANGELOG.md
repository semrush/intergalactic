## [18.3.1] - 2026-12-23

### @semcore/data-table

- **Added** Support for passing a `LimitsOverlay` component directly to
`renderOverlay` limit setting.
- **Changed** Increased the backdrop blur of restricted content from 6px to 14px.

### @semcore/core

- **Added** Support for sh: prefixed style modifiers.
- **Added** Support for typed React context in class components.

## [18.3.0] - 2026-12-17

### @semcore/textarea

- **Changed** Reduced focus outline from 2px to 1px.

### @semcore/pagination

- **Changed** Reduced the `PageInput` focus outline from 2px to 1px.

### @semcore/link

- **Changed** Use `rounded-extra-small` variable instead of 2px for the
border-radius.

### @semcore/input-tags

- **Changed** Reduced focus outline from 2px to 1px.

### @semcore/inline-input

- **Changed** Reduced focus outline from 2px to 1px.

### @semcore/input

- **Changed** Reduced focus outline from 2px to 1px.

### @semcore/date-picker

- **Changed** Reduced the date input focus outline from 2px to 1px.

### @semcore/color-picker

- **Changed** Added a 2px border-radius for the trigger focus outline.
- **Changed** Reduced the `InputColor` focus outline from 2px to 1px.

### @semcore/bulk-textarea

- **Changed** Reduced focus outline from 2px to 1px.

### @semcore/add-filter

- **Changed** Reduced the filter input focus outline from 2px to 1px.

### @semcore/feedback-form

- **Changed** Theme for `SubmitButton`: from `brand` to the default `info`.
- **Fixed** Illustration for the success state was changed to our `MailSent`
component.

### @semcore/data-table

- **Fixed** Performance issues when expanding/collapsing accordion rows, resizing
the table, and scrolling.
- **Fixed** Unnecessary rerenders of rows without accordion.

### @semcore/core

- **Added** LayoutScheduler for calculations and layout changes.

### @semcore/d3-chart

- **Added** `xAxisTitle` / `yAxisTitle` properties for axis titles in charts with
axes. Use `yAxisTitlePosition` (`left`, `right` or `both`) to set it's placement.
- **Added** `yAxisVerticalWritingMode` property to show the Y axis title as an
upright vertical column. Enabled by default for `zh` and `ja` locales.
- **Fixed** Missing white stroke on Bubbles.
- **Added** Venn chart redesign.

## [18.2.0] - 2026-11-30

### @semcore/input-tags

- **Changed** `InputTags.Value` fills the available space from the last tag to the
right border.

### @semcore/tooltip

- **Fixed** Arrow border in now thicker.

### @semcore/select

- **Fixed** Prevented open Select options from changing the value after the Select
becomes disabled.

### @semcore/pagination

- **Fixed** `Next` button theme.

### @semcore/button

- **Changed** styles for the `neighborLocation` property.

### @semcore/data-table

- **Fixed** Performance issue with fixed columns on scroll.

### @semcore/d3-chart

- **Added** Axis margins are now calculated automatically.
- **Added** Hovered ticks are highlighted on the axes.
- **Added** `Chart.Bubble` redesign: gradients, label margins, data highlighting
from the legend, its own grid, and axes that are always shown.
- **Added** `yAxisPosition` property for placement on the `left`, on the `right`,
or `both`.
- **Changed** `invertAxis` is now only available in `Chart.Bar`. It was removed from
`Chart.Histogram`.
- **Changed** `xScale` in `Chart.Bar` now only accepts `ScaleBand`.
- **Changed** Deprecated `marginX`/`marginY` (calculated automatically now).
- **Changed** Deprecated: `invertAxis`, `showXAxis`, `showYAxis`, `xTicksCount`,
`yTicksCount`, `axisXValueFormatter` in `BaseChartProps` (only
`AbstractAxisChart` has axes now).
- **Changed** Deprecated the low-level components `Plot`, `ResponsiveContainer`,
`XAxis`/`YAxis`, `Line`, `Area`, `StackedArea`, `Bar`, `HorizontalBar`,
`GroupBar`, `StackBar`, `CompactHorizontalBar`, `Bubble`, `ScatterPlot`,
`Donut`, `Radar`, `Venn`, `HoverLine`, `HoverRect`, `Tooltip` and
`ClipPath`. Use `Chart.*` instead.
- **Changed** Bubble chart styles.
- **Changed** Updated patterns to match the new styles and adjusted their order.
- **Changed** Updated symbols to align with the revised patterns.
- **Changed** Fixed the issue with the custom symbol not being passed to the
tooltip.
- **Added** New `ScoreBarChart` component with default and compact modes.
- **Added** Added `referenceLine` and `referenceArea` props to `Chart.Bar` (for
vertical bars only).
- **Added** Added `forecast` and `potential` data visualization and highlight
markers to vertical bars.
- **Changed** Bar chart design, including rounded corners, spacing between stacked
segments, and hover highlights.
- **Changed** Replaced compact horizontal bar chart documentation with ScoreBarChart
documentation.
- **Changed** Deprecated `Bar.Background`, `HorizontalBar.Background` and
`CompactHorizontalBar`.
- **Fixed** Missed `de` translation.
- **Added** New `Chart.ScoreDonut` component.
- **Changed** Hover states to match them with other charts' behaviour.
- **Changed** Added 2px border-radius to the segments.
- **Changed** Increased stroke between the segments to 2px.
- **Changed** BREAK! Changed `innerLabel` type. For now this is `[string, string]` -
Numeric label and secondary description. Both are required. Fixed styles
for both strings.
- **Changed** BREAK! No `active` property for the DonutPie anymore. Use
`transparent` for non-active pies.

### @semcore/core

- **Fixed** Issue in `LastInteractionType.handleKeyDown` to prevent errors related
to an undefined `e.key` when the event was triggered by an autocomplete
action.

## [18.1.0] - 2026-11-02

### @semcore/core

- **Fixed** `useScrollBarWidth` being stuck at 0 when the scrollbar appears after
mount.

### @semcore/color-picker

- **Changed** Default colors now resolve without the base token list attached.

### @semcore/mini-chart

- **Changed** Rework visual part of the components. New theme applied.

### @semcore/product-head

- **Added** `NSProductHead` namespace export.

### @semcore/inline-edit

- **Added** `NSInlineEdit` namespace export.

### @semcore/feedback-form

- **Fixed** `final-form-focus.default is not a function` error in SSR environments
with native ESM (e.g. Astro).
- **Added** `NSFeedbackRating` namespace export.

### @semcore/card

- **Fixed** `margin-bottom` of the Header from 12 to 0.

### @semcore/spin-container

- **Fixed** `inert` remained on the container after loading stopped for the
duration of the overlay disappearing animation.

### @semcore/icon

- **Changed** `GoogleDataStudio` icon.

### @semcore/flags

- **Added** Added `ESM` export.

### @semcore/dropdown-menu

- **Fixed** Shadow visual artifact.

### @semcore/select

- **Changed** values of the `OptionCheckbox`'s width and height: from raw to
variables.

### @semcore/radio

- **Changed** Value size from 16 to 20 for M size, from 20 to 24 for L size.

### @semcore/d3-chart

- **Changed** styles for Checkbox in `LegendItem`.
- **Changed** Changed `duration` and `ease` function for active Donut pie animation.
Now it's `duration=150` and `ease=easeCubicOut`.
- **Changed** Design of `Reference*` components in Charts.
- **Added** `referenceLine` and `referenceArea` properties to the `Chart.Line`.
- **Added** Marked all Reference* components as deprecated.
- **Fixed** Incorrect opacity value for Line.Area component.
- **Changed** Hovered tick is now hidden while another tick is focused.

### @semcore/checkbox

- **Changed** Value size from 16 to 20 for M size, from 20 to 24 for L size.

### @semcore/data-table

- **Fixed** Unnecessary rerenders of table rows; improved row calculation for
virtualization.
- **Fixed** Hydration errors when checking css.supports in srr mode.

## [18.0.0] - 2026-10-08

### @semcore/illustration

- **BREAK** New theme applied.

### @semcore/ellipsis

- **BREAK** New theme applied.

### @semcore/base-components

- **BREAK** **animation**: New theme applied.
- **BREAK** **breakpoints**: New theme applied.
- **BREAK** **flex-box**: New theme applied.
- **BREAK** **grid**: New theme applied.
- **BREAK** **hint**: New theme applied.
- **BREAK** **neighbor-location**: New theme applied.
- **BREAK** **outside-click**: New theme applied.
- **BREAK** **popper**: New theme applied.
- **BREAK** **portal**: New theme applied.
- **BREAK** **scroll-area**: New theme applied.

### @semcore/add-filter

- **BREAK** New theme applied.

### @semcore/wizard

- **Changed** Updated stepper layout, colors, typography, spacing, and completed
step icon alignment.
- **Changed** Changed navigation buttons to the muted tertiary theme.
- **BREAK** New theme applied.

### @semcore/widget-empty

- **Changed** Updated title and description colors to the new palette.
- **BREAK** New theme applied.

### @semcore/typography

- **Added** Added text size `350` (18px).
- **Changed** Updated text colors, heading margins, and formatted list indentation.
- **Changed** Deprecated `NSBlockquote.Component`, scheduled for removal in v19.
- **BREAK** New theme applied.

### @semcore/tooltip

- **Changed** Updated tooltip text, background, border, and shadow colors to the new
palette.
- **BREAK** New theme applied.

### @semcore/time-picker

- **Changed** Redesigned the format control and separator; updated field padding and
dropdown offsets for each size.
- **Fixed** Aligned format separator heights with the input controls.
- **Fixed** Disabled pointer interactions on the disabled picker container.
- **BREAK** New theme applied.

### @semcore/textarea

- **Changed** Set minimum heights to 32px for `m` and 44px for `l`; updated padding,
colors, and focus styling.
- **BREAK** New theme applied.

### @semcore/tag

- **Added** Added `invert` for displaying tags and their clear buttons on dark
backgrounds.
- **Changed** Updated primary, secondary, and additional tag appearances and clear
button borders.
- **BREAK** Restricted `color` to `theme="primary"`. Remove `color` from secondary
and additional tags or switch to the primary theme.
- **BREAK** New theme applied.

### @semcore/tab-panel

- **Changed** Updated tab colors, horizontal padding, and addon spacing; aligned
medium tab height with the shared 32px control token.
- **BREAK** New theme applied.

### @semcore/tab-line

- **Changed** Updated tab colors, item and addon spacing, and active indicator
styling.
- **Changed** Increased tab heights from 28px to 32px for `m` and from 40px to 44px
for `l`.
- **BREAK** New theme applied.

### @semcore/switch

- **Changed** Updated switch colors, handle dimensions, animation, and label
typography; enlarged the medium toggle from 20×12px to 28×16px.
- **Changed** Increased font size for text labels in all switch sizes.
- **Fixed** Passed the switch size to its value and toggle to apply size-specific
styling consistently.
- **BREAK** New theme applied.

### @semcore/spin-container

- **Changed** Changed the default theme from `dark` to `default` and updated overlay
colors; retained the legacy `dark` overlay selector.
- **BREAK** New theme applied.

### @semcore/spin

- **Changed** Redesigned the spinner animation.
- **Changed** Changed the default theme from `dark` to `default`; deprecated `dark`
and custom color themes in favor of `default` and `invert`.
- **BREAK** Restricted supported layout props to margins and `centered`. Use
`size` for spinner dimensions and a wrapper for other layout
customization.
- **BREAK** Replaced the SVG path with a circle. Update CSS overrides that target
the previous path or fill.
- **BREAK** New theme applied.

### @semcore/slider

- **Changed** Updated slider colors and option spacing; enlarged the knob on hover
and active interaction.
- **BREAK** New theme applied.

### @semcore/skeleton

- **Changed** Updated chart placeholders to use masks and theme-dependent colors.
- **BREAK** Changed the supported themes to `default` and `invert`, with `default`
selected by default. Migrate previous `invert` usage to `default` and
previous `dark` usage to `invert`.
- **BREAK** Removed `NSSkeleton.Ctx`, `SkeletonCtx`, and the `gradientUrl` context
value. Update custom skeleton rendering that depends on this context.
- **BREAK** New theme applied.

### @semcore/side-panel

- **Changed** Changed the header to a flex column and updated header, footer, and
close button spacing.
- **Changed** Deprecated `SidePanel.Back`. Use `ButtonLink` with appropriate design and behavior according to your case.
- **BREAK** New theme applied.

### @semcore/select

- **Added** Added `Select.Notice` for notifications inside the option list.
- **Changed** Updated checkbox indicators, addon spacing, and search input padding.
- **BREAK** New theme applied.

### @semcore/radio-cards

- **Added** Added `RadioCards` and `RadioCards.Item` for card-based single
selection.

### @semcore/radio

- **Changed** Updated radio colors and size-specific label spacing.
- **BREAK** New theme applied.

### @semcore/progress-bar

- **Added** Added the `brand` theme.
- **Changed** Changed the default theme from `invert` to `default`; updated track
colors and stripe gradients.
- **Changed** Deprecated custom themes on `ProgressBar.Value` in favor of predefined
themes.
- **Fixed** Stopped the value stripe animation after progress reaches 100%.
- **BREAK** Replaced the predefined `dark` theme with `invert`. Use `default`,
`invert`, or `brand`; `dark` no longer selects the previous built-in
appearance.
- **BREAK** New theme applied.

### @semcore/product-head

- **Changed** Updated title and supplementary text colors to the new palette.
- **BREAK** New theme applied.

### @semcore/pills

- **Changed** Redesigned pills as a segmented control with separators and an
animated selection indicator that adjusts to item resizing.
- **Changed** Changed `Pills.Item.Text` to use `Typography.Text`, including its
typography props.
- **BREAK** Removed `NeighborLocation` props, including `controlsLength`, from the
public API. Item grouping is now handled internally.
- **BREAK** Added item wrappers and a selection indicator to the DOM. Update
custom CSS that depends on direct child buttons.
- **BREAK** New theme applied.

### @semcore/pagination

- **Changed** Updated pagination colors and the last-page ButtonLink appearance.
- **Fixed** Corrected page input padding by adjusting its default neighboring
control count.
- **Fixed** Incorrect padding in input.
- **BREAK** New theme applied.

### @semcore/notice-bubble

- **Changed** Increased the default notice width from 300px to 320px; updated
padding, icon alignment, and spacing.
- **BREAK** New theme applied.

### @semcore/notice

- **Added** Added mutually exclusive `icon` and `illustration` props to `Notice`.
- **Changed** Updated notice colors, content spacing, icon alignment, and action
layout.
- **Changed** Deprecated `Notice.Label` and `NoticeSmart.label` in favor of the new
visual props.
- **BREAK** Removed custom color theme rendering. Use a predefined theme (`info`,
`danger`, `warning`, `success`, or `muted`) and theme tokens for
customization.
- **BREAK** New theme applied.

### @semcore/modal

- **Changed** Updated modal colors, increased title spacing before the close button,
and aligned close button dimensions with the new control sizes.
- **BREAK** New theme applied.

### @semcore/mini-chart

- **Added** Exported the `NSMiniChart` namespace for score and trend component
types.
- **Changed** Deprecated `SegmentColor` in favor of
`NSMiniChart.Score.Line.Segment.Color`.
- **Changed** Updated `ScoreLine` custom children typing to accept React nodes.
- **BREAK** New theme applied.
- **BREAK** Update `MiniChart.Score` typings to enforce either `value`/`color`
props or custom `children`, preventing unsupported prop combinations.

### @semcore/link

- **Added** Added `default`, `light`, `accent`, and `invert` themes; deprecated
`use` in favor of `theme`.
- **Added** Added external link detection, an external link icon, and a localized
screen reader description. Use `isExternal` to override detection or
mark external links during server rendering.
- **Added** Added `Link.ExternalIcon` for custom link content.
- **Changed** Detected external links now open in a new tab by default. Set
`isExternal={false}` to disable automatic external link treatment.
- **BREAK** Removed the deprecated `inline` prop. Use layout props such as
`display` when needed.
- **BREAK** New theme applied.

### @semcore/input-tags

- **Changed** Increased minimum heights from 28px to 32px for `m` and from 40px to
44px for `l`.
- **Changed** Centered tags vertically, updated container padding and tag margins,
and removed fixed value heights.
- **Changed** Updated the focus border and outline colors.
- **BREAK** New theme applied.

### @semcore/input-number

- **Changed** Updated increment and decrement control colors and hover states.
- **BREAK** New theme applied.

### @semcore/input-mask

- **Changed** Updated mask text and placeholder colors to the new palette.
- **BREAK** New theme applied.

### @semcore/input

- **Changed** Increased input heights from 28px to 32px for `m` and from 40px to
44px for `l`; updated value and addon padding.
- **Changed** Updated text, border, and focus colors.
- **Fixed** Corrected input value line height and alignment.
- **BREAK** New theme applied.

### @semcore/inline-input

- **Changed** Changed the default width to fit the content, capped at the parent
width; added content-based input sizing in supporting browsers.
- **Changed** Replaced the bottom border and invalid-state pattern with a dotted
text underline, hover background, and focus outline.
- **Changed** Hid confirm and cancel controls while the input is unfocused and not
loading.
- **BREAK** New theme applied.

### @semcore/inline-edit

- **Changed** Added rounded corners to the view state.
- **BREAK** New theme applied.

### @semcore/icon

- **Added** Added `DiffUp` and `DiffDown` icons in `m` and `l` sizes.
- **BREAK** New theme applied.

### @semcore/fullscreen-modal

- **Changed** Updated header padding and navigation control positioning; changed
titles to semibold and descriptions to 14px secondary text.
- **BREAK** New theme applied.

### @semcore/flags

- **Changed** Updated fallback flag backgrounds and country abbreviation colors to
the new palette.
- **BREAK** New theme applied.

### @semcore/feedback-form

- **Changed** Updated rating and checkbox button colors and interaction states.
- **BREAK** Moved `final-form`, `final-form-focus`, and `react-final-form` to peer
dependencies. Ensure your application provides compatible versions:
`^4.20.7`, `^1.1.2`, and `^6.5.9`, respectively.
- **Changed** Moved forms from dependencies to peer dependencies.
- **BREAK** New theme applied.

### @semcore/feature-popover

- **Changed** Updated accent and neutral popover colors and spot indicators;
switched to dedicated feature popover text and background tokens.
- **BREAK** New theme applied.

### @semcore/feature-highlight

- **Changed** Redesigned highlighted controls with the new feature highlight tokens;
replaced the notice gradient border with a solid background and
decorative pattern.
- **Changed** Preserved custom content support in `FeatureHighlight.Badge`
independently of the predefined `Badge` types.
- **Fixed** Applied feature highlight styles to the root `TabLine` component.
- **BREAK** New theme applied.

### @semcore/errors

- **Changed** Updated text colors and increased spacing above the error description.
- **BREAK** New theme applied.

### @semcore/dropdown-menu

- **Added** Added `DropdownMenu.Notice` for notifications inside a menu.
- **Changed** Updated item spacing and increased the default list maximum height to
246px for `m` and 306px for `l`.
- **BREAK** New theme applied.

### @semcore/dropdown

- **Added** Added `Dropdown.Notice` with a title, icon, text, and actions for
notifications inside a dropdown.
- **Changed** Updated item padding, selection indicators, checkbox alignment, and
status item spacing.
- **Fixed** Corrected sticky menu item background colors.
- **BREAK** New theme applied.

### @semcore/drag-and-drop

- **Changed** Updated drag handle and drop preview colors and the keyboard dragging
shadow.
- **BREAK** New theme applied.

### @semcore/dot

- **Changed** Updated default dot colors to the new palette.
- **BREAK** New theme applied.

### @semcore/divider

- **Changed** Changed secondary dividers from dashed to dotted and updated default
and inverted colors.
- **BREAK** New theme applied.

### @semcore/date-picker

- **Changed** Updated calendar colors, cell rounding, spacing, and comparison range
outlines.
- **Changed** Previous and next navigation button size from `l` to `m`.
- **Fixed** Corrected date input padding for the large size.
- **Fixed** Padding for month picker with size `l`.
- **Fixed** `Prev/Next` buttons alignment.
- **BREAK** New theme applied.

### @semcore/data-table

- **Added** Added `LinkAction` for a cell link with one or two adjacent button or
link actions.
- **Changed** Updated table colors and expanded-row indicators; emphasized sorted
column and group headings.
- **Fixed** Displayed sort indicators for sorted columns even when
`sortable` is disabled.
- **Fixed** Kept accordion content aligned with the visible table viewport during
horizontal scrolling and preserved expanded cell styling during collapse
animation.
- **BREAK** New theme applied.

### @semcore/d3-chart

- **Added** Added forecast and potential segments for line and area charts,
configured with `DATA_TYPE`, `FORECAST`, and `POTENTIAL`.
- **Added** Added highlighted data points configured with `HIGHLIGHT_DOT`, `GOOD`,
`BAD`, and `INSIGHTFUL`.
- **Added** Added percentage changes to supported chart tooltips with
`showDeltaPercentInTooltip`, custom `getPercentDelta`, and
`deltaPercentGrowthColor`.
- **Added** Added `locale` and `tooltipTitleFormatter`; axis value formatters now
accept React nodes, including links.
- **Added** Added `maxBarSize` to `Chart.Bar` to limit bar thickness.
- **Added** Added row-based layout in table legends for displaying legend with metrics.
- **Added** Added `hideTickHover` to hover components and tooltips.
- **Changed** Redesigned chart grids, axes, hover indicators, tooltips, and legends;
added end caps to reference lines and gradient fills to area charts.
- **Changed** Changed the default donut thickness to 12px. Set `innerRadius` explicitly when a specific
thickness is required.
- **Changed** Changed default tooltip formatting to localized dates and numbers,
with non-integer numbers rounded to one decimal place. Use custom
formatters to retain application-specific formatting.
- **Changed** Limited `Chart.Bar` thickness to 12px by default; histogram bars
retain their independent sizing.
- **Fixed** Preserved highlighted dots during hover and rendered hovered dots when
`showDots` is disabled.
- **Fixed** Kept tooltips visible when hovering the axis area below the plot.
- **BREAK** Removed the deprecated `colors` export. Use chart palette tokens or an
explicit `colorMap`.
- **BREAK** Changed `Chart.Area` to stacked mode by default. Set `stacked={false}`
explicitly for the previous unstacked behavior; the `stacked` prop is
deprecated.
- **BREAK** Removed `Line` and `Square` legend shapes. Use `Checkbox`, `Circle`,
`Pattern`, or a custom shape renderer.
- **BREAK** Made `multilineXTicks`, `multilineYTicks`, and axis ticks' `multiline`
ineffective; these props are deprecated.
- **BREAK** Narrowed `ObjectData` values from `unknown` to supported chart value
types. Update data typings that contain arbitrary objects or other
unsupported values.
- **Added** `maxBarSize` prop for `Chart.Bar`.
- **Added** `deltaPercentGrowthColor` prop to define color for delta growth.
- **BREAK** New theme applied.

### @semcore/counter

- **Changed** Updated default text and border colors to the new palette.
- **BREAK** New theme applied.

### @semcore/core

- **BREAK** Raised the `@semcore/theme` peer dependency requirement from `^2.2.0`
to `^2.4.0`.
- **BREAK** Renamed feature highlight CSS variables to the
`--intergalactic-feature-highlight-*` convention. Update custom themes
and overrides, for example
`--intergalactic-icon-primary-feature-highlight` to
`--intergalactic-feature-highlight-icon-primary`.
- **BREAK** New theme applied.

### @semcore/color-picker

- **Added** Added support for CSS token values in palette items and the default
trigger.
- **Changed** Enlarged palette swatches to 32px and updated palette spacing and the
custom color input layout.
- **BREAK** Changed the default palette from hexadecimal colors to CSS token names
such as `--blue-400`. Update code that compares or stores default
palette values as hex strings, or supply an explicit hex palette.
- **BREAK** New theme applied.

### @semcore/checkbox

- **Changed** Updated checkbox colors, checkmark assets, indeterminate indicators,
and label spacing.
- **BREAK** New theme applied.

### @semcore/carousel

- **Changed** Updated slide and preview rounding; redesigned active indicators with
wider shapes and animated transitions.
- **BREAK** New theme applied.

### @semcore/card

- **Changed** Removed the default card shadow and updated header and content
spacing.
- **Changed** Changed the default title to 18px semibold text.
- **BREAK** New theme applied.

### @semcore/button

- **Changed** Increased button heights from 28px to 32px for `m` and from 40px to
44px for `l`; made icon-only buttons square and updated addon spacing.
- **Changed** Updated button colors and interaction states; changed the secondary
`ButtonLink` underline from dashed to dotted.
- **BREAK** Changed the default theme for `use="tertiary"` from `info` to `muted`.
Set `theme="info"` explicitly to retain the previous theme.
- **Changed** Default theme for tertiary `button` is now `muted`.
- **BREAK** New theme applied.

### @semcore/bulk-textarea

- **Changed** Updated input padding, line indentation, and validation marker
alignment for both sizes.
- **BREAK** New theme applied.

### @semcore/breadcrumbs

- **Changed** Updated text colors and spacing between breadcrumb items and
separators.
- **BREAK** New theme applied.

### @semcore/base-trigger

- **Changed** Increased trigger heights from 28px to 32px for `m` and from 40px to
44px for `l`; updated padding and addon spacing.
- **Changed** Redesigned `FilterTrigger` with a shared outline and an animated
separator between the trigger and clear button.
- **Changed** `FilterTrigger.Addon` color.
- **BREAK** New theme applied.

### @semcore/badge

- **Added** Added `theme="light"` alongside the default and inverted appearances.
- **Changed** Increased badge height to 16px and font size to 12px; updated colors
and corner rounding.
- **BREAK** Made `type` required and removed custom `children`, `bg`, and `color`
props. Use a predefined badge type and its localized label.
- **BREAK** Replaced `inverted` with `theme="invert"`.
- **BREAK** New theme applied.
- **BREAK** Added new property `theme`: `default | light | invert`.
- **BREAK** Removed outdated flag `inverted`.

### @semcore/accordion

- **Changed** Redesigned primary items with rounded backgrounds, a selection
indicator, and a chevron on the right; updated secondary item spacing
and collapse padding.
- **Changed** Added DOM containers for the accordion, its items, and collapse
content. Review custom CSS and layouts that depend on the previous DOM
structure.
- **Fixed** Prevented change events bubbling from accordion content from
triggering the accordion's `onChange` callback.
- **BREAK** New theme applied.

## [17.6.0] - 2026-09-10

### @semcore/drag-and-drop

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSDragAndDrop` namespace.

### @semcore/inline-edit

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSInlineEdit` namespace.

### @semcore/ellipsis

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSEllipsis` namespace.

### @semcore/base-components

- **Changed** **animation**: Refactor component types. Deprecated atomic types. Atomic types are
part of `NSAnimation` namespace.
- **Changed** **flex-box**: Refactor component types. Deprecated atomic types. Atomic types are
part of `NSBox/NSFlex/NSInvalidStateBox/NSScreenReaderOnly` namespaces.
- **Changed** **grid**: Refactor component types. Deprecated atomic types. Atomic types are
part of `NSGrid` namespace.
- **Changed** **hint**: Refactor component types. Deprecated atomic types. Atomic types are
part of `NSHint` namespace.
- **Changed** **neighbor-location**: Refactor component types. Deprecated atomic types. Atomic types are
part of `NSNeighborLocation` namespace.
- **Changed** **outside-click**: Refactor component types. Deprecated atomic types. Atomic types are
part of `NSOutsideClick` namespace.
- **Changed** **popper**: Refactor component types. Deprecated atomic types. Atomic types are
part of `NSPopper` namespace.
- **Changed** **portal**: Refactor component types. Deprecated atomic types. Atomic types are
part of `NSPortal` namespace.
- **Changed** **scroll-area**: Refactor component types. Deprecated atomic types. Atomic types are
part of `NSScrollArea` namespace.

### @semcore/button

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSButton/NSButtonLink` namespaces.

### @semcore/bulk-textarea

- **Fixed** How NVDA announces errors without a common error message.
- **Fixed** Tooltip flashing when fixing an error or clearing a textarea.

### @semcore/input-mask

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSInputMask` namespace.

### @semcore/link

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSLink` namespace.

### @semcore/input-number

- **Added** `Number` as possible type for value.
- **Fixed** Display the value corresponding to the current one after backspace for
negative numbers.

### @semcore/product-head

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSProductHead/NSProductHeadTitle/NSProductHeadInfo` namespaces.

### @semcore/notice-bubble

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSNoticeBubble` namespace.

### @semcore/input-tags

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSInputTags` namespace.

### @semcore/wizard

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSWizard` namespace.

### @semcore/inline-input

- **Added** Missing translation for `InlineInput.NumberControls`.
- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSInlineInput` namespace.

### @semcore/textarea

- **Fixed** The aria-disabled attribute for the disabled state was missing.

### @semcore/feedback-form

- **Fixed** Incorrect illustration color.

### @semcore/core

- **Fixed** Style merging mechanism.
- **Fixed** Performance regression for `useScrollBarWidth` hook.

### @semcore/select

- **Fixed** The aria-invalod attribute for the invalid state was missing.

### @semcore/icon

- **Added** `SlackColored` icon
- **Fixed** Incorrect exported types for all icons.
- **Fixed** Prevent applying `color` when the corresponding CSS variable is
undefined.

### @semcore/slider

- **Fixed** Base background have become darker.
- **Fixed** Values for `progress-bar` and `chart-base-bg` variables have become
darker.

### @semcore/progress-bar

- **Fixed** Base background have become darker.

### @semcore/mini-chart

- **Fixed** Base background for Score Line and Donut have become darker.

### @semcore/d3-chart

- **Fixed** Update base background of the Chart.Bar and CompactHorizontalBar.
- **Fixed** Some states in the Cigarette with empty values.
- **Fixed** The cigarette tooltip displayed hardcoded text instead of the value
from the props.

### @semcore/time-picker

- **Fixed** Low selector specificity.
- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSTimePicker` namespace.

### @semcore/data-table

- **Fixed** Unnecessary scrolling during loading when interacting with the mouse.
- **Added** Setting limits for selected rows.
- **Fixed** Unnecessary rerenders for dataTable cells.
- **Fixed** Loading spinner for grouped headers and scroll inside table.
- **Fixed** Incorrect cells colors with expanded accordions.
- **Fixed** Position for loading spinner.

## [17.5.0] - 2026-07-30

### @semcore/core

- **Added** `instanceRef` property to all class components.

## [17.4.1] - 2026-07-24

### @semcore/carousel

- **Fixed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSCarousel` namespace.

### @semcore/feature-highlight

- **Changed** Refactor component types.

### @semcore/feature-popover

- **Changed** Refactor component types. Deprecated atomic types. Atomic types are
part of `NSFeaturePopover` namespace.

### @semcore/bulk-textarea

- **Fixed** Non-working keyboard interactions.
- **Fixed** `ErrorsNavigation` buttons didn't change the size following parent.
- **Changed** Refactor component's types. Deprecated atomic types. Atomic types are
part of `NSBulktextarea` namespace.

### @semcore/select

- **Fixed** indeterminate state had incorrect appearance when Select size was
undefined

### @semcore/time-picker

- **Fixed** Incorrect initialization of the meridian.

## [17.4.0] - 2026-07-10

### @semcore/side-panel

- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSSidePanel` namespace.

### @semcore/input

- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSInput` namespace.

### @semcore/feedback-form

- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSFeedbackForm` namespace.

### @semcore/modal

- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSModal` namespace.

### @semcore/notice

- **Fixed** Rewrite componenst to TS. Deprecate atomic types. Atomic types are
part of `NSNotice/NSNoticeSmart` namespaces.

### @semcore/carousel

- **Fixed** Focus was lost after zooming out.

### @semcore/breadcrumbs

- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSBreadcrumbs` namespace.

### @semcore/time-picker

- **Fixed** Incorrect `aria-invalid` for invalid state.
- **Fixed** React warning about readonly input without onChange.

### @semcore/badge

- **Fixed** Refactor component's types. Deprecated atomic types. Atomic types are
part of `NSBadge` namespace.

### @semcore/textarea

- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSTextarea` namespace.

### @semcore/select

- **Added** `AutoSuggest` component.

### @semcore/inline-input

- **Fixed** Pressing the `Escape` on buttons worked as if it were submitting
changes.
- **Changed** The `onBlurBehavior` function will no longer work when interacting
with the keyboard.

### @semcore/add-filter

- **Fixed** Refactor component's types. Deprecated atomic types. Atomic types are
part of `NSAddFilter` namespace.

### @semcore/input-number

- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSInputNumber` namespace.
- **Fixed** Aligned typed, incremented, and decremented value precision with the
configured step precision.

### @semcore/wizard

- **Changed** Left Sidebar color.

### @semcore/skeleton

- **Changed** Fill color.

### @semcore/dropdown-menu

- **Fixed** `preventFocusByClick` handler - skip draggable elements.

### @semcore/fullscreen-modal

- **Fixed** More specific css-selectors.

## [17.3.0] - 2026-06-26

### @semcore/wizard

- **Fixed** Incorrect processing of oklch values.
- **Added** New `StepTitle` component.

### @semcore/widget-empty

- **Fixed** Incorrect processing of oklch values.
- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSWidgetEmpty/NSWidgetEmptyNoData/NSWidgetEmptyError` namespaces.

### @semcore/typography

- **Fixed** Incorrect processing of oklch values.

### @semcore/tooltip

- **Fixed** Incorrect processing of oklch values.

### @semcore/time-picker

- **Fixed** Incorrect processing of oklch values.

### @semcore/textarea

- **Fixed** Incorrect processing of oklch values.

### @semcore/tag

- **Fixed** Incorrect processing of oklch values.

### @semcore/tab-panel

- **Fixed** Incorrect processing of oklch values.

### @semcore/tab-line

- **Fixed** Incorrect processing of oklch values.

### @semcore/switch

- **Fixed** Incorrect processing of oklch values.

### @semcore/spin-container

- **Fixed** Incorrect processing of oklch values.
- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSSpinContainer` namespace.

### @semcore/spin

- **Fixed** Incorrect processing of oklch values.

### @semcore/slider

- **Fixed** Incorrect processing of oklch values.

### @semcore/skeleton

- **Fixed** Incorrect processing of oklch values.

### @semcore/side-panel

- **Fixed** Incorrect processing of oklch values.

### @semcore/select

- **Fixed** Incorrect processing of oklch values.
- **Added** New `StatusItem` component.

### @semcore/progress-bar

- **Fixed** Incorrect processing of oklch values.

### @semcore/product-head

- **Fixed** Incorrect processing of oklch values.

### @semcore/pills

- **Fixed** Incorrect processing of oklch values.

### @semcore/notice

- **Fixed** Incorrect processing of oklch values.

### @semcore/modal

- **Fixed** Incorrect processing of oklch values.

### @semcore/mini-chart

- **Fixed** Incorrect processing of oklch values.

### @semcore/link

- **Fixed** Incorrect processing of oklch values.

### @semcore/input-tags

- **Fixed** Incorrect processing of oklch values.

### @semcore/input-number

- **Fixed** Incorrect processing of oklch values.

### @semcore/input-mask

- **Fixed** Incorrect processing of oklch values.

### @semcore/inline-edit

- **Fixed** Incorrect processing of oklch values.

### @semcore/fullscreen-modal

- **Fixed** Incorrect processing of oklch values.
- **Fixed** Incorrect processing of oklch values.
- **Fixed** Incorrect processing of oklch values.

### @semcore/flags

- **Fixed** Incorrect processing of oklch values.

### @semcore/feature-popover

- **Fixed** Incorrect processing of oklch values.

### @semcore/feature-highlight

- **Fixed** Incorrect processing of oklch values.

### @semcore/errors

- **Fixed** Incorrect processing of oklch values.

### @semcore/ellipsis

- **Fixed** Incorrect processing of oklch values.

### @semcore/dropdown-menu

- **Fixed** Incorrect processing of oklch values.
- **Added** New `StatusItem` component.

### @semcore/dropdown

- **Fixed** Incorrect processing of oklch values.
- **Added** New `StatusItem` component.

### @semcore/drag-and-drop

- **Fixed** Incorrect processing of oklch values.

### @semcore/dot

- **Fixed** Incorrect processing of oklch values.

### @semcore/divider

- **Fixed** Incorrect processing of oklch values.

### @semcore/data-table

- **Fixed** Incorrect processing of oklch values.

### @semcore/counter

- **Fixed** Incorrect processing of oklch values.

### @semcore/carousel

- **Fixed** Incorrect processing of oklch values.

### @semcore/card

- **Fixed** Incorrect processing of oklch values.

### @semcore/button

- **Fixed** Incorrect processing of oklch values.
- **Fixed** `Loading` didn't force `disabled`.

### @semcore/breadcrumbs

- **Fixed** Incorrect processing of oklch values.

### @semcore/base-trigger

- **Fixed** Incorrect processing of oklch values.

### @semcore/badge

- **Fixed** Incorrect processing of oklch values.

### @semcore/add-filter

- **Fixed** Incorrect processing of oklch values.

### @semcore/pagination

- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSPagination` namespace.
- **Fixed** Incorrect processing of oklch values.

### @semcore/notice-bubble

- **Fixed** Bubble disappeared on a timer when interacting with it via the
keyboard.
- **Fixed** Incorrect processing of oklch values.

### @semcore/d3-chart

- **Fixed** Outdated dependecies.
- **Added** Responsive container for all charts by default.
- **Fixed** Incorrect processing of oklch values.
- **Fixed** Incorrect data-ui-name in Radar.Tooltip component.

### @semcore/core

- **Fixed** Outdated dependecies.
- **Fixed** Update `usePreventScroll` to handle `hidden` and `clip` overflow
values on `body`.
- **Fixed** Incorrect processing of oklch values.

### @semcore/radio

- **Fixed** Outline has a shimmering black color.
- **Fixed** Incorrect processing of oklch values.

### @semcore/input

- **Fixed** Outline has a shimmering black color.
- **Fixed** Incorrect processing of oklch values.

### @semcore/inline-input

- **Fixed** Outline has a shimmering black color.
- **Fixed** Incorrect processing of oklch values.

### @semcore/bulk-textarea

- **Fixed** Outline has a shimmering black color.
- **Fixed** Incorrect processing of oklch values.
- **Fixed** Incorrect work in StrictMode.

### @semcore/feedback-form

- **Fixed** Outline has a shimmering black color.
- **Fixed** Incorrect processing of oklch values.

### @semcore/base-components

- **Fixed** **flex-box**: Outline has a shimmering black color.
- **Fixed** **popper**: Outline has a shimmering black color.
- **Fixed** **flex-box**: Removed `tag` prop for `BoxProps`.
- **Fixed** **outside-click**: Checking `node.contains` because in d3-chart a node may not be an
HTMLElement.
- **Fixed** **animation**: Incorrect processing of oklch values.
- **Fixed** **breakpoints**: Incorrect processing of oklch values.
- **Fixed** **flex-box**: Incorrect processing of oklch values.
- **Fixed** **grid**: Incorrect processing of oklch values.
- **Fixed** **hint**: Incorrect processing of oklch values.
- **Fixed** **neighbor-location**: Incorrect processing of oklch values.
- **Fixed** **outside-click**: Incorrect processing of oklch values.
- **Fixed** **popper**: Incorrect processing of oklch values.
- **Fixed** **portal**: Incorrect processing of oklch values.
- **Fixed** **scroll-area**: Incorrect processing of oklch values.

### @semcore/date-picker

- **Fixed** Outline has a shimmering black color.
- **Fixed** Incorrect processing of oklch values.

### @semcore/color-picker

- **Fixed** Outline has a shimmering black color.
- **Fixed** Incorrect processing of oklch values.

### @semcore/checkbox

- **Fixed** Outline has a shimmering black color.
- **Fixed** Incorrect processing of oklch values.
- **Fixed** `onChange` prop typing for `Checkbox.Value`.

### @semcore/accordion

- **Fixed** Outline has a shimmering black color.
- **Fixed** Incorrect processing of oklch values.

## [17.2.0] - 2026-06-05

### @semcore/icon

- **Added** Flag to define `Icon` components.

### @semcore/core

- **Added** Flag to define `Icon` components.
- **Fixed** FeatureHighlight tokens didn't work in color variables.
- **Fixed** Update internal core types.

### @semcore/wizard

- **Added** Links to the API and examples in the docs.
- **Fixed** SR did not read Stepper content aloud on small screens.

### @semcore/typography

- **Added** Links to the API and examples in the docs.

### @semcore/tooltip

- **Added** Links to the API and examples in the docs.

### @semcore/textarea

- **Added** Links to the API and examples in the docs.

### @semcore/tag

- **Added** Links to the API and examples in the docs.
- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSTag` namespace.

### @semcore/tab-panel

- **Added** Links to the API and examples in the docs.

### @semcore/tab-line

- **Added** Links to the API and examples in the docs.

### @semcore/switch

- **Added** Links to the API and examples in the docs.
- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSSwitch` namespace.

### @semcore/spin-container

- **Added** Links to the API and examples in the docs.

### @semcore/spin

- **Added** Links to the API and examples in the docs.
- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSSpin` namespace.

### @semcore/slider

- **Added** Links to the API and examples in the docs.
- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSSlider` namespace.

### @semcore/skeleton

- **Added** Links to the API and examples in the docs.

### @semcore/select

- **Added** Links to the API and examples in the docs.

### @semcore/radio

- **Added** Links to the API and examples in the docs.

### @semcore/progress-bar

- **Added** Links to the API and examples in the docs.

### @semcore/product-head

- **Added** Links to the API and examples in the docs.

### @semcore/pills

- **Added** Links to the API and examples in the docs.

### @semcore/pagination

- **Added** Links to the API and examples in the docs.

### @semcore/notice-bubble

- **Added** Links to the API and examples in the docs.
- **Fixed** Issue with `replace last item` and `initialAnimation=false`.

### @semcore/notice

- **Added** Links to the API and examples in the docs.

### @semcore/modal

- **Added** Links to the API and examples in the docs.
- **Fixed** `Modal` lost focus when clicking on the overlay.

### @semcore/mini-chart

- **Added** Links to the API and examples in the docs.

### @semcore/link

- **Added** Links to the API and examples in the docs.
- **Added** Calculate `Text` width based on the number of added `Icons` as Addons.

### @semcore/input-tags

- **Added** Links to the API and examples in the docs.

### @semcore/input-number

- **Added** Links to the API and examples in the docs.

### @semcore/input-mask

- **Added** Links to the API and examples in the docs.

### @semcore/input

- **Added** Links to the API and examples in the docs.

### @semcore/inline-input

- **Added** Links to the API and examples in the docs.

### @semcore/inline-edit

- **Added** Links to the API and examples in the docs.

### @semcore/feedback-form

- **Added** Links to the API and examples in the docs.
- **Fixed** The form wouldn't close when using `Escape` with an error field.

### @semcore/feature-popover

- **Added** Links to the API and examples in the docs.

### @semcore/feature-highlight

- **Added** Links to the API and examples in the docs.
- **Fixed** Unnecessary line breaks in `Notice` styles.

### @semcore/ellipsis

- **Added** Links to the API and examples in the docs.
- **Fixed** Values ​​with asynchronous initialization are not displayed in text
with ellipses.

### @semcore/dropdown-menu

- **Added** Links to the API and examples in the docs.

### @semcore/drag-and-drop

- **Added** Links to the API and examples in the docs.

### @semcore/dot

- **Added** Links to the API and examples in the docs.

### @semcore/divider

- **Added** Links to the API and examples in the docs.

### @semcore/date-picker

- **Added** Links to the API and examples in the docs.

### @semcore/d3-chart

- **Added** Links to the API and examples in the docs.

### @semcore/counter

- **Added** Links to the API and examples in the docs.
- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSCounter` namespace.

### @semcore/color-picker

- **Added** Links to the API and examples in the docs.
- **Fixed** Rewrite component to TS. Deprecate atomic types. Atomic types are part
of `NSColorPicker/NSPaletteManager` namespaces.

### @semcore/checkbox

- **Added** Links to the API and examples in the docs.

### @semcore/carousel

- **Added** Links to the API and examples in the docs.

### @semcore/card

- **Added** Links to the API and examples in the docs.

### @semcore/button

- **Added** Links to the API and examples in the docs.

### @semcore/bulk-textarea

- **Added** Links to the API and examples in the docs.
- **Fixed** The value wasn't cleared by the `clearAll` button when using only
`defaultValue`.
- **Fixed** Error in processing styles by PostCSS plugins.

### @semcore/breadcrumbs

- **Added** Links to the API and examples in the docs.

### @semcore/base-trigger

- **Added** Links to the API and examples in the docs.

### @semcore/add-filter

- **Added** Links to the API and examples in the docs.
- **Fixed** Added filters were opening without animation.

### @semcore/accordion

- **Added** Links to the API and examples in the docs.

### @semcore/widget-empty

- **Changed** Removed unnecessary width/height of the image.
- **Added** Links to the API and examples in the docs.

### @semcore/time-picker

- **Fixed** Converting issues in 24-hours format
- **Added** Links to the API and examples in the docs.

### @semcore/dropdown

- **Fixed** It was impossible to focus the last dropdown item using the `Up` arrow
when the first item disabled.
- **Added** Links to the API and examples in the docs.

### @semcore/side-panel

- **Changed** Replaced css-ellipsis with our `Ellipsis` in `Text`.
- **Added** Links to the API and examples in the docs.

### @semcore/fullscreen-modal

- **Changed** Replaced css-ellipsis with our `Ellipsis` in `Text`.
- **Added** Links to the API and examples in the docs.

### @semcore/data-table

- **Fixed** The focus disappears and lost when focus not active sorting icon and
hover it.
- **Added** Links to the API and examples in the docs.

### @semcore/base-components

- **Added** **flex-box**: New props: `bg`, `border`, `borderRadius`.
- **Changed** **flex-box**: Added export for types.
- **Added** **breakpoints**: Links to the API and examples in the docs.
- **Added** **flex-box**: Links to the API and examples in the docs.
- **Added** **hint**: Links to the API and examples in the docs.
- **Added** **neighbor-location**: Links to the API and examples in the docs.
- **Added** **outside-click**: Links to the API and examples in the docs.
- **Added** **popper**: Links to the API and examples in the docs.
- **Added** **portal**: Links to the API and examples in the docs.
- **Added** **scroll-area**: Links to the API and examples in the docs.

### @semcore/badge

- **Added** New `unavailable` type.
- **Added** Links to the API and examples in the docs.

## [17.1.2] - 2026-05-13

### @semcore/base-components

- **Added** **animation**: New brand theme.
- **Added** **breakpoints**: New brand theme.
- **Added** **grid**: New brand theme.
- **Added** **flex-box**: New brand theme.
- **Added** **neighbor-location**: New brand theme.
- **Added** **popper**: New brand theme.
- **Added** **portal**: New brand theme.
- **Added** **outside-click**: New brand theme.
- **Added** **scroll-area**: New brand theme.

## [17.1.0] - 2026-05-13

### @semcore/wizard

- **Added** New brand theme.

### @semcore/widget-empty

- **Added** New brand theme.

### @semcore/typography

- **Added** New brand theme.

### @semcore/tooltip

- **Added** New brand theme.

### @semcore/time-picker

- **Added** New brand theme.

### @semcore/textarea

- **Added** New brand theme.

### @semcore/tag

- **Added** New brand theme.

### @semcore/tab-panel

- **Added** New brand theme.

### @semcore/tab-line

- **Added** New brand theme.

### @semcore/switch

- **Added** New brand theme.

### @semcore/spin-container

- **Added** New brand theme.

### @semcore/spin

- **Added** New brand theme.

### @semcore/slider

- **Added** New brand theme.

### @semcore/skeleton

- **Added** New brand theme.

### @semcore/side-panel

- **Added** New brand theme.

### @semcore/select

- **Added** New brand theme.

### @semcore/radio

- **Added** New brand theme.

### @semcore/progress-bar

- **Added** New brand theme.

### @semcore/product-head

- **Added** New brand theme.

### @semcore/pills

- **Added** New brand theme.

### @semcore/pagination

- **Added** New brand theme.

### @semcore/notice-bubble

- **Added** New brand theme.

### @semcore/notice

- **Added** New brand theme.

### @semcore/modal

- **Added** New brand theme.

### @semcore/mini-chart

- **Added** New brand theme.

### @semcore/link

- **Added** New brand theme.

### @semcore/input-tags

- **Added** New brand theme.

### @semcore/input-number

- **Added** New brand theme.

### @semcore/input-mask

- **Added** New brand theme.

### @semcore/input

- **Added** New brand theme.

### @semcore/inline-input

- **Added** New brand theme.

### @semcore/inline-edit

- **Added** New brand theme.

### @semcore/fullscreen-modal

- **Added** New brand theme.

### @semcore/flags

- **Added** New brand theme.

### @semcore/feedback-form

- **Added** New brand theme.

### @semcore/feature-popover

- **Added** New brand theme.

### @semcore/feature-highlight

- **Added** New brand theme.

### @semcore/errors

- **Added** New brand theme.

### @semcore/ellipsis

- **Added** New brand theme.

### @semcore/dropdown-menu

- **Added** New brand theme.

### @semcore/dropdown

- **Added** New brand theme.

### @semcore/drag-and-drop

- **Added** New brand theme.

### @semcore/dot

- **Added** New brand theme.

### @semcore/divider

- **Added** New brand theme.

### @semcore/date-picker

- **Added** New brand theme.

### @semcore/data-table

- **Added** New brand theme.

### @semcore/d3-chart

- **Added** New brand theme.

### @semcore/counter

- **Added** New brand theme.

### @semcore/core

- **Added** New brand theme.

### @semcore/color-picker

- **Added** New brand theme.

### @semcore/checkbox

- **Added** New brand theme.

### @semcore/carousel

- **Added** New brand theme.

### @semcore/card

- **Added** New brand theme.

### @semcore/button

- **Added** New brand theme.

### @semcore/bulk-textarea

- **Added** New brand theme.

### @semcore/breadcrumbs

- **Added** New brand theme.

### @semcore/base-trigger

- **Added** New brand theme.

### @semcore/badge

- **Added** New brand theme.

### @semcore/add-filter

- **Added** New brand theme.

### @semcore/accordion

- **Added** New brand theme.

## [17.0.2] - 2026-04-30

### @semcore/radio

- **Fixed** Deprecated atomic types. Atomic types are part of `NSRadio` namespace.

### @semcore/d3-chart

- **Fixed** Vulnerabilities were discovered in the `rollup` version.

### @semcore/bulk-textarea

- **Fixed** Vulnerabilities were discovered in the `dompurify` version.

### @semcore/accordion

- **Fixed** Deprecated atomic types. Atomic parts are part of `NSAccordion`
namespace.

### @semcore/pills

- **Fixed** Deprecated atomic types. Atomic parts are part of `NSPills` namespace.

### @semcore/progress-bar

- **Fixed** Deprecated atomic types. Atomic parts are part of `NSProgressBar`
namespace.

### @semcore/typography

- **Fixed** Rewrite component to TS.

### @semcore/divider

- **Fixed** Deprecated atomic types. Atomic parts are part of `NSDivider`
namespace.

### @semcore/dot

- **Fixed** Deprecated atomic types. Atomic parts are part of `NSDot` namespace.

### @semcore/card

- **Fixed** Deprecated atomic types. Atomic parts are part of `NSCard` namespace.

### @semcore/errors

- **Fixed** Deprecated atomic types. Atomic parts are part of
`NSErrors/NSAccessDenied/NSMaintenance/NSPageError/NSPageNotFound/NSProjectNotFound`
namespaces.

### @semcore/base-components

- **Fixed** **flex-box**: Incorrect handling of styles for focus ring offset values.

### @semcore/checkbox

- **Fixed** Deprecated atomic types. Atomic parts are part of `NSCheckbox`
namespaces.

### @semcore/skeleton

- **Fixed** Rewrite component to TS.

### @semcore/tab-panel

- **Fixed** Rewrite component to TS.

### @semcore/tab-line

- **Fixed** Rewrite component to TS.

### @semcore/side-panel

- **Fixed** Header height doesn't increase as content increases.

### @semcore/data-table

- **Fixed** Lags when scrolling and header sticks
- **Fixed** Checkbox with fixed column - body cell with checkbox is not fixed.
- **Fixed** Incorrect value in css-selectors.

### @semcore/input-mask

- **Fixed** Incorrect paddings with `neighborLocation=right`.

### @semcore/date-picker

- **Fixed** Incorrect input trigger width calculation.

## [17.0.1] - 2026-04-16

### @semcore/core

- **Fixed** Build processing to correct extract styles.

## [17.0.0] - 2026-04-15

### @semcore/d3-chart

- **Changed** Refined a11y module invocation logic
- **BREAK** Removed 2px border-radius for Bars.

### @semcore/core

- **BREAK** New major version.
- **BREAK** Removed `WithI18n`. Use `useI18n`.
- **BREAK** Removed `WithCSS`. Use `useCss`.
- **BREAK** Removed `WithAutoFocus` and `autoFocusEnhance`.
- **BREAK** Removed `WithKeyboardFocus`. Just don't use.
- **BREAK** Removed `WithRef`. Use `useForkRef`.

### @semcore/widget-empty

- **BREAK** New major version.
- **BREAK** Removed unnecessary `margin-bottom` for the widget container.

### @semcore/tooltip

- **BREAK** New major version. Deprecated `Tooltip.Hint`.

### @semcore/textarea

- **BREAK** New major version.

### @semcore/tag

- **BREAK** New major version.

### @semcore/tab-panel

- **BREAK** New major version.

### @semcore/tab-line

- **BREAK** New major version.

### @semcore/switch

- **BREAK** New major version.

### @semcore/spin-container

- **BREAK** New major version.

### @semcore/spin

- **BREAK** New major version.

### @semcore/slider

- **BREAK** New major version.

### @semcore/skeleton

- **BREAK** New major version.

### @semcore/side-panel

- **BREAK** New major version.

### @semcore/select

- **BREAK** New major version.
- **Added** `Select.Option.Text` component. Use it if you have an options that should be ellipsized.

### @semcore/product-head

- **BREAK** New major version.

### @semcore/pagination

- **BREAK** New major version.

### @semcore/notice-bubble

- **BREAK** New major version.

### @semcore/modal

- **BREAK** New major version.

### @semcore/input-tags

- **BREAK** New major version.

### @semcore/input-number

- **BREAK** New major version.

### @semcore/input-mask

- **BREAK** New major version.

### @semcore/inline-input

- **BREAK** New major version.

### @semcore/inline-edit

- **BREAK** New major version.

### @semcore/flags

- **BREAK** New major version.

### @semcore/feedback-form

- **BREAK** New major version.

### @semcore/feature-popover

- **BREAK** New major version.

### @semcore/ellipsis

- **BREAK** Deprecated component. Use the new `ellipsis` prop that's built into various components.

### @semcore/drag-and-drop

- **BREAK** New major version.

### @semcore/date-picker

- **BREAK** New major version.

### @semcore/data-table

- **BREAK** New major version.

### @semcore/color-picker

- **BREAK** New major version.

### @semcore/carousel

- **BREAK** New major version.

### @semcore/breadcrumbs

- **BREAK** New major version.

### @semcore/badge

- **BREAK** New major version. Added property `type`. Deprecated `color` and `bg`.

### @semcore/add-filter

- **BREAK** New major version.

### @semcore/wizard

- **BREAK** New major version.
- **Changed** WizardStep type to number only.

### @semcore/typography

- **BREAK** New major version.
- **Added** `ellipsis` property to crop the text out of the box.
- **Fixed** margins for native `p` and lists.

### @semcore/time-picker

- **BREAK** New major version.
- **Changed** Rewrite component to TS
- **Changed** `onChange` format to `HH:mm`

### @semcore/input

- **BREAK** New major version.
- **Changed** Addon right padding for L size.

### @semcore/fullscreen-modal

- **BREAK** New major version.
- **Changed** Header styles, for the correct text behaviour and design ofc ✨

### @semcore/counter

- **BREAK** New major version.
- **Changed** value names for `size` property to match the whole size system in DS:
'm', 'l', 'xl' -> 's', 'm', 'l'.

### @semcore/dropdown-menu

- **Fixed** Border-radius for shadow under sticky group.
- **Fixed** Overscroll "bounce" effect for sticky groups.
- **BREAK** New major version.

### @semcore/mini-chart

- **Fixed** TrendBar and TrendHistogram `displayName`
- **BREAK** New major version.

### @semcore/bulk-textarea

- **Fixed** Fixed types for `Bulktextarea.InputField`.
- **BREAK** New major version.

### @semcore/feature-highlight

- **Fixed** Updated `NoticeFH` to be compatible with `NoticeSmart`.
- **BREAK** New major version.

### @semcore/notice

- **Added** Added `text` prop to `NoticeSmart`.
- **BREAK** New major version.

### @semcore/dot

- **Fixed** Rewrite component to TS.
- **BREAK** New major version.

### @semcore/divider

- **Fixed** Rewrite component to TS.
- **BREAK** New major version.

### @semcore/card

- **Fixed** Rewrite component to TS.
- **BREAK** New major version.

### @semcore/errors

- **Fixed** Rewrite component to TS.
- **BREAK** New major version.

### @semcore/accordion

- **Fixed** Rewrite component to TS.
- **BREAK** New major version.

### @semcore/checkbox

- **Fixed** Rewrite component to TS.
- **BREAK** New major version.

### @semcore/pills

- **Fixed** Rewrite component to TS.
- **BREAK** New major version.

### @semcore/radio

- **Fixed** Rewrite component to TS.
- **BREAK** New major version.

### @semcore/progress-bar

- **Fixed** Rewrite component to TS.
- **BREAK** New major version.

### @semcore/dropdown

- **Fixed** Set default size for `Dropdown.Group`.
- **BREAK** New major version.

### @semcore/base-components

- **BREAK** **breakpoints**: New major version.
- **BREAK** **grid**: New major version.
- **BREAK** **flex-box**: New major version.
- **BREAK** **neighbor-location**: New major version.
- **BREAK** **popper**: New major version.
- **BREAK** **portal**: Removed using `getNodeByRef`. Use `React.RefObject` instead.
- **BREAK** **outside-click**: Removed using `getNodeByRef`. Use `React.RefObject` instead.
- **BREAK** **scroll-area**: Removed using `getNodeByRef`. Use `React.RefObject` instead.

### @semcore/link

- **BREAK** This is now an inline element. The inline property is no longer applicable.
- **BREAK** `noWrap` is now false by default.
- **BREAK** `hintPlacement` property added.
- **BREAK** Link.Text is now a Text element; all text customization should be done within it. Link is simply a container.
- **BREAK** New major version.

### @semcore/button

- **BREAK** Removed old implementation for the `ButtonLink`. This is a wrapper for the `Link` but in tag `button` now.
- **BREAK** New major version.
- **Fixed** Adjusted `ButtonLink` baseline.

### @semcore/base-trigger

- **BREAK** Removed old implementation for the `LinkTrigger`. This is a wrapper for the `ButtonLink` now.
- **BREAK** New major version.
- **Changed** `Dot` component replaced by `Counter` for `FilterTrigger.Counter`.

## [16.15.0] - 2026-04-01

### @semcore/feedback-form

- **Fixed** `Star` SVG alignment for `FeedbackRating` component.

### @semcore/inline-input

- **Fixed** Some non-working properties marked as deprecated.

### @semcore/bulk-textarea

- **Added** Added `autoFocus` prop for `BulkTextarea.InputField`

### @semcore/icon

- **Changed** `Semrush` icon.

### @semcore/d3-chart

- **Fixed** Bubble chart plot size calculation.
- **Added** `percentFormatter` for Cigarette.
- **Added** Added `cursor:pointer` for `Bubble` chart in case bubbles are
clickable.
- **Added** `minimalBarWidth` for `Cigarette` chart.

### @semcore/base-components

- **Added** **box**: Add `hoverCursor` to `Box`.
- **Added** `inset` property for the Box component.

### @semcore/core

- **Changed** Moved css-variables to separate package - `@semcore/theme`.
- **Fixed** Prevent `body` pollution in `usePreventScroll`.

### @semcore/data-table

- **Fixed** Scroll issue in virtualized tables in Firefox.
- **Added** New structure `SelectableRows` to handle selected rows in reactive
way.
- **Fixed** Impossible to navigate by keyboard when sorting was clicked by mouse.
- **Fixed** Impossible to navigate cells near the merger when accordion collapsed.
- **Fixed** Sorted column remains visually selected after sorting another column
via mouse when sorted was focused

## [16.14.0] - 2026-02-10

### @semcore/dropdown-menu

- **Fixed** Amount of prepared items for back scroll when `VirtualList` is used.

### @semcore/feature-highlight

- **Added** Advanced mode for `Notice`.

### @semcore/feedback-form

- **Added** `illustrationElement`, `NoticeComponent` for `FeedbackRating`
component.

### @semcore/date-picker

- **Fixed** Propagated value when `Reset` button is clicked for date range
pickers. Before: `[undefined, undefined]`, now: `[]`.

### @semcore/modal

- **Fixed** Added conditional logic for displaying `aria-label` based on
`aria-labelledby` prop.

### @semcore/data-table

- **Fixed** `CellRenderProps` type wasn't exported.
- **Fixed** `Selectable` property for merged rows.
- **Fixed** React error about keys for multiple merged columns.

### @semcore/d3-chart

- **Added** `showPercentValueInTooltip` prop for Cigarette chart.
- **Fixed** Fixed types by removing unsupported `showTotalInTooltip` prop from
certain chart components.
- **Fixed** Fixed `Annotation` overflow in `CompactHorizontalBar`.

## [16.13.2] - 2026-01-19

### @semcore/notice-bubble

- **Fixed** `containerNode` property type. Added the ability to specify the null
type.

### @semcore/data-table

- **Fixed** Merging rows and colums at the same time.
- **Fixed** `accordionMode="toggle"` no longer works for nested tables

### @semcore/icon

- **Fixed** `Copy` icon

## [16.13.1] - 2025-12-18

### @semcore/notice-global

- **Changed** Package is deprecated.

### @semcore/data-table

- **Fixed** Non-working virtual scroll with rows with unknown height.
- **Fixed** `columns.name` property description to have information about
valid/invalid characters.

### @semcore/carousel

- **Fixed** Enabled `overflow-hidden` for `Indicator` for `border-radius` to apply
correctly.
- **Fixed** Moved default width and height for indicators with preview to CSS for
more convenient styling.
- **Fixed** Added `aria-roledescription="carousel"` to the root element.
- **Fixed** Added translations for `aria-roledescription` in the root element and
indicators with preview.

### @semcore/wizard

- **Fixed** Missing translations

### @semcore/tag

- **Fixed** Missing translations

### @semcore/dropdown-menu

- **Fixed** Missing translations
- **Fixed** Virtual scroll issues.
- **Fixed** Required customData property changed to optional.

### @semcore/date-picker

- **Fixed** Missing translations

### @semcore/d3-chart

- **Fixed** Missing translations

### @semcore/color-picker

- **Fixed** Missing translations

### @semcore/base-trigger

- **Fixed** Missing translations

### @semcore/add-filter

- **Fixed** Missing translations

## [16.13.0] - 2025-12-01

### @semcore/checkbox

- **Fixed** Unchecked themed `Checkbox` should remain gray.

### @semcore/base-components

- **Fixed** The "Popper" with focus or hover interaction opens after moving to the
trigger from the popper using the Tab key.

### @semcore/d3-chart

- **Fixed** `ticks` state var isn't re-calculated for `children` render prop.
- **Fixed** Removed `LegendItem` checkbox theme behavior, since it's been
implemented within `Checkbox` component.

### @semcore/data-table

- **Fixed** Unnecessary autofocus to the table after loading.
- **Added** Logic for selecting multiples rows using Shift

### @semcore/dropdown

- **Fixed** Disabled first item receives focus.

### @semcore/time-picker

- **Fixed** UI focus issue for size `l`.

### @semcore/notice-bubble

- **Added** `containerNode` property to set one common container for all notices
on the page from different applications.

### @semcore/dropdown-menu

- **Added** Virtualization.
- **Fixed** Disabled first item receives focus.

## [16.12.0] - 2025-11-17

### @semcore/base-trigger

- **Added** `data-ui-name` for Inner container.
- **Fixed** `font-family` style for the `LinkTrigger` wasn't inherited.

### @semcore/button

- **Added** `data-ui-name` for Inner container.

### @semcore/color-picker

- **Fixed** Issue with `svg` in `ColorPicker.Trigger` and `ColorPicker.Item`.
- **Fixed** `size` property didn't apply for the `PaletteManager.InputColor`.
- **Fixed** Incorrect types for `PaletteManager`.
- **Fixed** Validation issues in `PaletteManager.InputColor`.
- **Fixed** "Blocked aria-hidden on an element" accessibility error for `ChevronDownM`.
- **Fixed** `PaletteManager`'s add button active/hover states.

### @semcore/d3-chart

- **Added** The ability to use multiple synchronized tooltips on multiple charts.
- **Fixed** `onClick` handler in child components overrides root `onClick` and called on mount.

### @semcore/data-table

- **Fixed** The focus did not move to the trigger via `Escape` when opening the accordion with the mouse.
- **Fixed** SR didn't pronounce all items selecting/deselecting on table with pagination.
- **Fixed** Keyboard interaction after mouse clicking in cell with few interactive elements.

### @semcore/date-picker

- **Fixed** Space key interactions in Date Picker (unable to switch months, apply Today, keep selected date, etc.)

### @semcore/dropdown

- **Changed** Canceled default behavior for `Arrow Up` `Arrow Down` keys.
- **Added** Foundation to handle scroll ending.
- **Added** `stopPropagation` when the `tab` key is pressed in an open dropdown with `click` interaction.

### @semcore/dropdown-menu

- **Changed** Focus behavior if `Popper` already has a focus inside.
- **Fixed** "scroll to element" animation for keyboard interactions.

### @semcore/ellipsis

- **Changed** `innerHTML` to `textContent` in the calculation of ellipsis size.

### @semcore/feature-highlight

- **Fixed** Switching between highlighted Pills items left animation artifacts.

### @semcore/feedback-form

- **Fixed** `margin-bottom` of the `Email` illustration in the form success state.

### @semcore/icon

- **Changed** Set `pointer-events: none` for path's in interactive svg.

### @semcore/input-tags

- **Fixed** `disabled` state for `InputTags/InputTags.Tag`.

### @semcore/tag

- **Fixed** Font for tags in non-interactive state.

### @semcore/wizard

- **Fixed** Unnecessary scroll in small mode with long text in sidebar step.
- **Fixed** Disabled `Wizard.Stepper` in `Sidebar` can be focused and activated by keyboard.

## [16.11.1] - 2025-10-30

### @semcore/data-table

- **Fixed** Non-working `Accordion` for the cell with the skeleton when loading.

## [16.11.0] - 2025-10-29

### @semcore/base-components

- **Fixed** Mouse interaction with elements inside a `ScrollArea.Container` when the container has focus-visible.

### @semcore/core

- **Fixed** Unnecessary calculations in `sstyled` wrapper.

### @semcore/d3-chart

- **Added** New `multiline` property for `XAxis.Ticks/YAxis.Ticks` and `multilineXTicks/multilineYTicks` for `Chart`.
- **Fixed** Chart content remains visible after unchecking single legend item in Bar, Horizontal Bar, Histogram, and Stacked Horizontal Bar charts.
- **Fixed** Chart content remains visible after unchecking single legend item in Bar, Horizontal Bar, Histogram, and Stacked Horizontal Bar charts.
- **Fixed** Clicking on pattern icons in legend items with checkboxes has no effect despite interactive cursor.
- **Fixed** Improve interaction handling for `Chart.Legend` items (custom shapes, child components, etc.)

### @semcore/data-table

- **Fixed** Low performance when opening an accordion with a large number of rows.
- **Fixed** Keyboard interaction after mouse clicking in Safari.
- **Fixed** Background color in expanded state when a theme is applied to a single cell.
- **Fixed** Limited mode doesn't prevent interaction with accordion.

### @semcore/feature-highlight

- **Сhanged** Types for `NoticeFH`.
- **Сhanged** Pills addon logic to determine whether to display stars or numeric value.

### @semcore/feature-popover

- **Fixed** `autoFocus` property on Popper didn't work.

### @semcore/inline-input

- **Fixed** `onConfirm` behaviour to query latest input updates.

### @semcore/pagination

- **Fixed** The `id` property wasn't passed to `Pagination.PageInput.Value` in advanced mode.

### @semcore/tooltip

- **Fixed** The tooltip popper content is not announced by screen readers in Chrome.

### @semcore/wizard

- **Changed** Improve types, added `WizardContentProps` with `noSidebar` property, component rewritten in TypeScript.
- **Changed** `z-index` value for `Stepper` in `hover` state.

## [16.10.0] - 2025-10-06

### @semcore/base-components

- **Changed** Styles for `:focus-visible` in Box and ScrollArea.
- **Changed** Border-radius for invalid pattern in InvalidStateBox.
- **Added** Ability to use two tags in `tag` property. First for some logic like `Ellipsis` or `Select.Trigger` and second for real `html` tag.
- **Changed** Don't open popper `onFocus` if last interaction was with mouse.

### @semcore/bulk-textarea

- **Changed** Styles for `:focus`.

### @semcore/card

- **Fixed** Info icon vertical align in Card Title.

### @semcore/checkbox

- **Changed** Styles for `:focus-visible`.

### @semcore/core

- **Changed** Values for `keyboard-focus` tokens.
- **Changed** Inverted outline token moved from keyboard-focus group to keyboard-focus-invert group: `keyboard-focus-outline-invert` changed to `keyboard-focus-invert-outline` for consistency.
- **Changed** Grouping for `keyboard-focus` tokens in the design json files.
- **Added** Ability to use two tags in `tag` property. First for some logic like `Ellipsis` or `Select.Trigger` and second for real `html` tag.
- **Changed** Prevent scroll on focus by mouse interaction.

### @semcore/d3-chart

- **Changed** Focus styles for `Plot`.
- **Fixed** Error with `display` property on html element in the `Dots` component.

### @semcore/data-table

- **Added** Limited mode support.
- **Added** Render accordion and checkbox in one row together.
- **Fixed** Render table with expanded rows after changing page.
- **Fixed** Render grouped header in some cases.

### @semcore/date-picker

- **Changed** Styles for `:focus` and `:focus-visible`.
- **Changed** Styles for highlighted `CalendarUnit`.

### @semcore/drag-and-drop

- **Fixed** Unnecessary background-color on hovered draggable elements.
- **Fixed** Non-working dragging in scrollable containers.

### @semcore/dropdown

- **Changed** Styles for `:focus`.

### @semcore/feature-highlight

- **Changed** Styles for `:focus-visible`.

### @semcore/format-text

- **Changed** Styles for `:focus` of the `a` element.

### @semcore/inline-input

- **Changed** Styles for `:focus-visible`.

### @semcore/input

- **Changed** Styles for `:focus-visible`.

### @semcore/mini-chart

- **Added** Initial animation for `ScoreDonut` and `ScoreSemiDonut`.
- **Changed** `ScoreDonut` and `ScoreSemiDonut` visual value can't be greater than 100.

### @semcore/notice-bubble

- **Fixed** Display a hint on the close button after mouse interaction to open bubble.

### @semcore/radio

- **Changed** Styles for `:focus-visible`.
- **Changed** Border color for checked Checkbox in `focus` state.

### @semcore/side-panel

- **Fixed** Display a hint on the close button after mouse interaction to open panel.

### @semcore/slider

- **Changed** Styles for `:focus-visible`.

### @semcore/switch

- **Changed** Styles for `:focus-visible`.

### @semcore/typography

- **Changed** Styles for `:focus` of the `a` element.

## [16.9.1] - 2025-09-24

### @semcore/data-table

- **Fixed** Cell display in the accordion was changed to `block`.
- **Fixed** Styles for cells in accordion in different variants.
- **Fixed** Laggy animation in accordions.
- **Fixed** `renderCell` not working for accordion's cells.

### @semcore/tag

- **Fixed** The following `InputTags.Tag` properties: `addonLeft`, `addonRight` and `active`.

## [16.9.0] - 2025-09-17

### @semcore/base-trigger

- **Fixed** The Close `Hint` not closed by pressing `ESC` in `FilterTrigger.ClearButton`.
- **Added** `aria-label` and `title` properties to `FilterTrigger.ClearButton` to change hint text.

### @semcore/button

- **Fixed** Typo in `ButtonLink` size defaults.

### @semcore/core

- **Added** New group of tokens for our `Illustration` component.

### @semcore/data-table

- **Fixed** Render grouped header in some cases.
- **Added** `variant` property. Adapts the table styling to different usage contexts, such as in a `Card`.
- **Added** Export for `ColumnGroupConfig` and `ColumnItemConfig` types.
- **Fixed** Bottom border for cell with empty data.
- **Fixed** Table performance with accordions.

### @semcore/input-tags

- **Fixed** Typed text is lost when new text is pasted afterwards.

## [16.8.0] - 2025-09-05

### @semcore/core

- **Added** New tokens for secondary button from the `feature-highlight` package.
- **Fixed** Some inconsistencies and missing tokens/descriptions in `dark.json`.

### @semcore/feature-highlight

- **Changed** Secondary button styles: now secondary button has gradient background, border, and text.
- **Changed** Notice styles: `Notice.Label` now has `icon-primary-feature-highlight` color by default.
- **Fixed** Styles: replaced some hardcoded color values with variables.

### @semcore/icon

- **Added** New `Monitoring` icon.

## [16.7.0] - 2025-08-29

### @semcore/base-components

- **Changed** Type description for `PopperPopperProps`/`PopperProps`/`ScrollAreaProps`/`ScrollBarProps`/`BoxProps`.

### @semcore/base-trigger

- **Changed** Type description for `FilterTriggerProps`.

### @semcore/breadcrumbs

- **Changed** Type description for `BreadcrumbsProps` & `BreadcrumbsItemProps`.

### @semcore/bulk-textarea

- **Added** Controlled mode for errors.
- **Added** `onImmediatelyChange` internal property.
- **Fixed** Incorrect paddings for line numbers starting from 1000 lines.
- **Changed** Type description for `BulkTextareaProps`.

### @semcore/carousel

- **Changed** Type description for `CarouselProps`.

### @semcore/checkbox

- **Changed** Type description for `CheckboxProps`.

### @semcore/core

- **Changed** FocusLock work when popper opened without focus and trigger has few focusable elements.
- **Added** New tokens for FeaturePopover's new theme styles: `feature-popover-bg`, `feature-popover-bg-neutral`, `feature-popover-dot-neutral`, `feature-popover-dot-neutral-outer-border`.

### @semcore/d3-chart

- **Changed** Type description for `PlotProps`/`ReferenceLineProps`/`AreaChartProps`/`BarChartProps`/`BubbleChartProps`/`CigaretteChartProps`/`DonutChartProps`/`HistogramChartProps`/`LineChartProps`/`RadialTreeProps`/`ScatterPlotChartProps`/`VennChartProps`/`CompactHorizontalBarChartProps`.

### @semcore/data-table

- **Added** `Data` type to `cellRender` function.
- **Fixed** Unnecessary re-render when data was updated but old values were still used.
- **Fixed** Shadows remain after resizing table width.
- **Fixed** `onSortChange` is called twice when click is on a sort icon.
- **Fixed** Hover behaviour for sort icon in case the content is justified to the right.
- **Changed** Type description for `DataTableProps`/`CellRenderProps`.
- **Changed** `AccordionToggle`'s `margin-left`.
- **Changed** `DataTable` display to `block` & `DataTable.Header` display to `grid` when `data` is empty.

### @semcore/date-picker

- **Changed** Type description for `CalendarProps`.

### @semcore/drag-and-drop

- **Changed** Type description for `DragAndDropProps`.

### @semcore/dropdown

- **Changed** Type description for `DropdownProps`.

### @semcore/dropdown-menu

- **Changed** Type description for `DropdownMenuContext`/`DropdownMenuProps`.

### @semcore/errors

- **Changed** Type description for `ProjectNotFoundProps`.
- **Fixed** Support link is rendered incorrectly.

### @semcore/feature-highlight

- **Fixed** React forward ref error for Sparkle component.

### @semcore/feature-popover

- **Changed** Tokens for default `FeaturePopover` theme.
- **Changed** Type description for `FeaturePopoverPopperProps`.

### @semcore/feedback-form

- **Changed** Type description for `FeedbackFormProps`/`FeedbackRatingProps`.

### @semcore/format-text

- **Changed** Type description for `FormatTextProps`.

### @semcore/fullscreen-modal

- **Changed** Type description for `FullscreenModalHeaderProps`.

### @semcore/icon

- **Added** New `LinkExternalAlt` icon.
- **Added** New `Note` icon.
- **Changed** Type description for `IconProps`.

### @semcore/inline-edit

- **Changed** Type description for `InlineEditProps`.

### @semcore/inline-input

- **Changed** Type description for `InlineInputProps`.

### @semcore/input-mask

- **Changed** Type description for `InputMaskValueProps`.

### @semcore/input-tags

- **Changed** Type description for `InputTagsProps`.

### @semcore/modal

- **Changed** Type description for `ModalProps`.

### @semcore/notice

- **Changed** Type description for `NoticeProps`.

### @semcore/notice-bubble

- **Changed** Type description for `NoticeBubbleContainerProps`.

### @semcore/notice-global

- **Changed** Type description for `NoticeGlobalProps`.

### @semcore/pagination

- **Changed** Type description for `PaginationProps`.

### @semcore/pills

- **Fixed** The focus outline on the left pill is not visible when hovering over the next pill.

### @semcore/product-head

- **Changed** Type description for `InfoItemProps`/`HeaderTitleProps`.

### @semcore/progress-bar

- **Changed** Type description for `ValueProps`.

### @semcore/select

- **Changed** Type description for `SelectProps`/`SelectOptionCheckboxProps`.

### @semcore/side-panel

- **Changed** Type description for `SidePanelPanelProps`.

### @semcore/skeleton

- **Changed** Type description for `SkeletonProps`/`LineChartSkeletonProps`/`AreaChartSkeletonProps`/`BarChartSkeletonProps`/`HistogramChartSkeleton`.

### @semcore/slider

- **Changed** Type description for `SliderProps`.

### @semcore/spin

- **Changed** Type description for `SpinProps`.

### @semcore/tag

- **Changed** Type description for `TagProps`.
- **Fixed** Focus disappeared when deleting a tag from the list with correct react keys.

### @semcore/time-picker

- **Changed** Type description for `TimePickerProps`.

### @semcore/widget-empty

- **Changed** Type description for `WidgetNoDataProps`.

### @semcore/wizard

- **Changed** Type description for `WizardProps`/`WizardStepperProps`/`WizardStepBackProps`/`WizardStepNextProps`.
- **Fixed** Left borders of Wizard.Content component are not rounded if the Wizard doesn't have Sidebar

## [16.6.0] - 2025-08-07

### @semcore/base-components

- **Added** `text-align` CSS property to `Box` component.

### @semcore/d3-chart

- **Fixed** Legend hides for single item even when `showLegend=true`.

### @semcore/data-table

- **Added** `accordionMode` property to only one accordion is open at a time.
- **Added** `onAccordionToggle` to listen for open/close accordion events.
- **Added** Ability to render multiple columns under one single-level column header.
- **Added** RawData to `CellRenderProps`.
- **Added** `line-height` for `Head.Column` items.
- **Added** `overflow=hidden` for `CellWrapper`.
- **Added** `textAlign` property to all column cells.
- **Added** `renderCellOverlay` method for rendering an overlay over table cells.
- **Fixed** Rendering table with selectedRows without data.
- **Fixed** `z-index` of expanded accordions and spinner container.
- **Fixed** Usage of `changeSortSize` property with multiple columns.
- **Fixed** Accordion content expands with visual issues when clicking on a merged cell.
- **Fixed** Incorrect type for `selectedRows/onSelectedRowsChange` when `uniqueRowKey` type is not a string.
- **Fixed** Hover styles aren't applied to themed cells.
- **Fixed** Types for `CellRenderProps` - added ability to compare props.columnName with `ACCORDION` symbol.
- **Fixed** Sticky header with `width` property doesn't work.
- **Changed** Width for column with checkboxes to use `min-content` value.
- **Changed** `rowProps` and `renderCell` will not be called when rendering an empty table.

### @semcore/ellipsis

- **Fixed** Ellipsis with `trim=middle` cut off text at the end.
- **Fixed** Incorrect cropping with different font-size.

### @semcore/fullscreen-modal

- **Changed** Updated styles to reflect internal `Modal` changes preventing unexpected closing during scrollbar interaction.

### @semcore/icon

- **Added** New `AISEOToolkit`, `CollapseList`, `Canva`, `Claude`, `ClaudeColored`, `GoogleGenerativeAIColored`, `Perplexity`, `PerplexityColored` icons.
- **Changed** Updated `GoogleGenerativeAI` icon.
- **Fixed** Removed fill from `TextItalic` size M icon.
- **Fixed** Minified and removed fill from `BracketsCode` size L icon.

### @semcore/modal

- **Fixed** `Modal` hides after scrollbar interaction.

### @semcore/pagination

- **Fixed** Focus loss in Safari when navigating to first/last page with pagination buttons.

### @semcore/typography

- **Added** `formatTags` property for the Text component for enable tags formatting's inside a Text component.

## [16.5.0] - 2025-07-23

### @semcore/base-trigger

- **Changed** Inconsistent border color in disabled state for `neighborLocation=left`.

### @semcore/bulk-textarea

- **Fixed** Missing type names for `InputFieldProps` on API page for Bulk Textarea due to ESLint fixes.

### @semcore/core

- **Added** `featureHighlight` tokens to dark.json.
- **Added** `newInstance` method for create new component instances from the existing.

### @semcore/d3-chart

- **Added** `onClickArea` handler for `Chart.Area`.
- **Added** `onClickBubble` handler for `Chart.Bubble`.
- **Added** `onClickPie` handler for `Chart.Donut`.
- **Added** `onClickLine` handler for `Chart.Line`.
- **Added** `onClickRadar` handler for `Chart.Radar`.
- **Added** `onClickScatterItem` handler for `Chart.ScatterPlot`.
- **Added** `onClickVennItem` handler for `Chart.Venn`.
- **Added** `onClick` handlers for `Area`, `Bubble`, `Donut`, `Dots`, `Line`, `Radar`, `ScatterPlot`, `Venn`.
- **Fixed** Tooltip in Compact Horizontal Bar always shows data from the first bar.
- **Fixed** Donut chart hover issues when paddingAngle is set without innerRadius.

### @semcore/data-table

- **Added** Transition for the table header's `top` attribute.
- **Added** New header prop `animationDuration`.
- **Fixed** Row hover effect for empty state.
- **Fixed** Incorrect 'Select all' checkbox behavior with pagination.
- **Fixed** Header glitches in loading state with sticky header.

### @semcore/errors

- **Changed** Mobile breakpoint from 320px to 648px and other minor CSS changes to eliminate any implicit intermediate states.
- **Changed** Added `flex-wrap` to `Error.Controls` for better layout on small screens.
- **Changed** Default URL for the "Support Team" link from an email to "/company/contacts" in `ProjectNotFound`.
- **Changed** Slightly changed the grammar in the English text in `ProjectNotFound`.

### @semcore/icon

- **Added** New icons: `TextBold`, `TextItalic`, `TextQuotes` and `TextUnderline`.
- **Changed** `Text` icon to visually match new text format icons.
- **Changed** `MathPlus` icon.
- **Added** New `Gift` icon.

### @semcore/inline-input

- **Fixed** Inline input and its actions are focusable even when disabled.

### @semcore/input

- **Fixed** Focus is lost when user activates Close button with `Space` key.

### @semcore/slider

- **Fixed** `Slider` didn't respond to Home and End keyboard keys.

### @semcore/tooltip

- **Fixed** Error with `CREATE_COMPONENT` symbol and different core versions for Popper and Tooltip packages.

## [16.4.1] - 2025-07-04

### @semcore/core

- **Added** `useScrollBarWidth` hook.
- **Added** Container focus if there aren't focusable children while `autoFocus='enforced'`
- **Added** `focusVisible` option to `setFocus` util method with value from last interaction type.

### @semcore/d3-chart

- **Fixed** a11y error - "SVG element missing accessible name".

### @semcore/dropdown-menu

- **Fixed** Missing focus outline in Safari during mixed mouse and keyboard interaction.

### @semcore/feature-highlight

- **Added** Feature highlight implementation.

### @semcore/fullscreen-modal

- **Fixed** Modal rendered duplicate Close buttons when `closable = true`.

### @semcore/icon

- **Changed** `Close` and `Check`. We made them a bit smaller so they will look a bit more elegant and align better with other icons from the same semantic group. We also tweaked thickness of the `Close` icon with M size a little bit.

### @semcore/modal

- **Fixed** Modal doesn't close on ESC key press when no element inside is focused.

### @semcore/tooltip

- **Fixed** Page layout appeared shifted due to width/height changes.

### @semcore/widget-empty

- **Changed** Text align for `WidgetEmpty.Title` to be always centered.

## [16.4.0] - 2025-06-23

### @semcore/base-components

- **Added** New properties - `shadowSize` and `shadowTheme` for customize Shadows.

### @semcore/core

- **Added** Tokens form basic palette to themed .css files.
- **Changed** Value for `--intergalactic-sidebar-nav-control-hover` token (was updated to match gray palette) and fixed lightness for `--intergalactic-violet-dusty-50` token.

### @semcore/data-table

- **Added** Ability to set initial sort value as undefined.
- **Added** Ability to set `width` as `100%` and don't skip this value in scrollDirection calculation.
- **Added** Property `name` to a column group type.
- **Added** Export for `DataTableProp` and `DataTableChangeSort` types.
- **Added** `null` as possible value for `DataRowItem`.
- **Added** `uniqueRowKey` property to define unique key in each row. `UNIQ_ROW_KEY` symbol was deprecated.
- **Changed** Types for `defaultGridTemplateColumnWidth` set to string - any `grid-template-column` css value.
- **Changed** `selectedRows` from indexes to `UNIQ_ROW_KEY` values.
- **Changed** Width of accordion is always `100%` instead of dynamic calculation.
- **Fixed** Table scrolls up a bit on every interaction in header.
- **Fixed** Interact with the table using the keyboard after clicking the mouse in a certain cell.

### @semcore/dropdown

- **Added** `sticky` property for Dropdown.Group.
- **Change** Clear highlightedIndex after closing popover to correct default value depend on type - `0` for DropdownMenu and `null` for Select.

### @semcore/dropdown-menu

- **Changed** Use parameterized ScrollArea instead of custom styles for shadows.
- **Fixed** Issue where users couldn't navigate to nested items with the keyboard when the parent item was hovered with the mouse.

### @semcore/flags

- **Added** `EU` (European Union) to the list of ISO2 codes.

### @semcore/input-number

- **Fixed** Allowed entering non-numeric characters after in numeric input.

### @semcore/mini-chart

- **Fixed** Rendering issues in ScoreDonut and ScoreSemiDonut when value is 0.
- **Fixed** ScoreLine rendered segments with zero value, causing unnecessary visual elements.

### @semcore/select

- **Fixed** Issue where users navigate to the second option in select after opening.
- **Fixed** Focus after selecting some option(s) in multiselect was on popper instead of trigger.

## [16.3.0] - 2025-06-16

### @semcore/add-filter

- **Added** Controlled mode for visibleFilters.

### @semcore/base-components

- **Added** ResizeObserver for the `Wrapper` component in the `ScrollArea`.
- **Changed** `keyboardFocus` to `focus` event for popper triggers with `hover` interaction.

### @semcore/d3-chart

- **Fixed** Legend for `Bubble` chart.
- **Added** New `Bubble` child component (`Bubble.Circle`) which incapsulates all the inner logic of how to draw a circle.
- **Fixed** Legend item behavior when the it's in unchecked state but the chart line dedicated to it behaves as active.
- **Fixed** Animation for `Dots` with pattern.
- **Fixed** Unsupported attributes on DOM nodes in `Area` chart.

### @semcore/data-table

- **Fixed** Incorrect `aria-sort` attribute on Column item.
- **Fixed** Incorrect `aria-controls` attribute on Accordion button.

### @semcore/divider

- **Fixed** Divider styles for for `theme='invert'` & `use='primary'`.

### @semcore/dropdown

- **Fixed** Keyboard interaction.

### @semcore/dropdown-menu

- **Changed** Deprecated `highlighted` property for `DropdownMenu.Item`.
- **Changed** Supported changing handlers in `Popper` with interaction `focus`.

### @semcore/errors

- **Changed** Left and right paddings for messages wider than 768px are now `(--intergalactic-spacing-6x), 24px` instead of `0`.

### @semcore/i18n-unplugin

- **Fixed** Vite plugin.

### @semcore/mini-chart

- **Fixed** Score donut dissapears when value between 98 - 99 is passed.

### @semcore/select

- **Fixed** An issue with rendering custom child element in a trigger with `Text` or `Value` child element.

### @semcore/slider

- **Fixed** Slider knob did not move to max value or decrease when entering a value greater than max in the input, focusing the knob, and pressing the Left Arrow key.

## [16.2.0] - 2025-05-30

### @semcore/data-table

- **Fixed** Animation for accordions in table.

### @semcore/icon

- **Added** New `ChartVenn` icon.

## [16.1.0] - 2025-05-22

### @semcore/icon

- **Added** New `PRToolkit` icon.

## [16.0.1] - 2025-05-21

### @semcore/data-table

- **Fixed** Property `sideIndents`.
- **Fixed** Calculation of sorted columns width on the first render.
- **Added** Support for using `Accordion` on merged rows.

## [16.0.0] - 2025-05-20

### Components structure changes (new packages)

- New `semcore/base-components` package combines packages: `animation` ,`breakpoints` , `flex-box` , `grid` , `neighbor-location` , `outside-click` , `popper` , `portal` , `scroll-area`.
- `semcore/core` package combines: `semcore/core` and `semcore/utils` packages.

### Deprecations and removals

- Marked as deprecate (we’ll delete those packages in Major v17) `format-text` , `sticky` , `InputMask`.
- Replaced FormatText with Text from semcore/typography.
- Delete the email package and documentation → use Dionysus (Quazar docs, recording of the presentation, Figma library). You can direct all questions about emails and their templates to the #wire-team channel.
- Removed ‘External’ pack of icons (like FacebookClick, linkedinLike, PinterestSend, etc.) that are not used.

### Focus

- Switch from custom keyboardFocus logic to :focus-visible for all component packages

### Minor (but major) changes

- Fixed wrong paddings in Wizard.Stepper.
- Updated Addon and Circle styles in Tag, so that Circle and Addon can be displayed together with correct indents.
- Moved outline keyboard-focus tokens inside their "parent" tokens. Removed `keyboard-focus-invert-outline` , added `keyboard-focus-invert`.

### New Data-table

- Data-tables are based on Grid.
- API is changed.
- No elements except table header and table rows can be direct children of the table, all custom elements should be placed in cells or outside of the table (except when `aria-busy` is enabled).
- Basic tables (without multi-level header, interactive elements as buttons, checkboxes) now work in SSR out of the box.
- Virtualization works out of the box (also for the rows with unknown height).
- Accordion is now built-in (without the `accordion` package) (use `[ACCORDION]` key in data).
- displaying checkboxes and selecting rows (`selectedRows` and `onSelectRow`).
- enlarged 20px left/right paddings (`sideIndents="wide"`).
- built-in empty state based on `WidgetEmtpy`, which displays automatically when the data is empty. Use the `renderEmptyData` prop to render your own empty state.
- built-in loading state based on `SpinContainer` (`loading` prop).

### Table performance

- The table with interactive elements inside the cell does not re-render on hover-actions.
- Improved the data table performance: our tests on the basic tables with 50/100 rows and tooltips inside show 2-4 times faster speed [depends on browser].

### Tooltip

- Changed Tooltip.Popper initialization process - the popper container is not added to the DOM before the tooltip is shown the first time.

## [15.131.0] - 2025-05-13

### @semcore/format-text

- **Added** Esm-build by vite.

### @semcore/utils

- **Added** `CSSinJS` to the exports.

## [15.130.0] - 2025-05-09

### @semcore/icon

- **Added** New `EnterpriseSolutions` icon.

### @semcore/utils

- **Fixed** Extraction styles for production build.
- **Added** `createUUID` util to the exports list.

## [15.129.0] - 2025-04-11

### @semcore/icon

- **Added** New `AIToolkit` icon.
- **Changed** `SEOToolkit` icon a little bit.

## [15.128.0] - 2025-04-04

### @semcore/bulk-textarea

- **Added** New type for value/onChange. It could be `string` or `string[]`, depends on type of `value` property. `string` by default.
- **Fixed** Error if after processing the inserted value it will be empty array.
- **Fixed** Error with empty `utf` characters in `onChange` / `lineProcessing`.
- **Fixed** Cursor position after focusing a non-empty field.
- **Fixed** Blinking previous error after clicking on another line with error.

### @semcore/feedback-form

- **Changed** Email in FeedbackRating error notice as a link.
- **Changed** Star icons in Slider component.
- **Changed** Close feedback form behavior - the rating value is cleared.
- **Changed** It is impossible to open a form with an empty rating.

### @semcore/illustration

- **Added** Exports in `package.json` for correct ESM build.

### @semcore/outside-click

- **Fixed** Closing in some rare cases.

### @semcore/select

- **Fixed** Double call of `onChange` in InputSearch component.

### @semcore/utils

- **Added** `setRef` and `getDisplayName` utils to the exports list.

## [15.127.0] - 2025-03-28

### @semcore/button

- **Added** New `brand` theme. `warning` theme was deprecated.

## [15.126.1] - 2025-03-20

### @semcore/date-picker

- **Fixed** `dayjs` external setting in vite config.

### @semcore/icon

- **Added** Exports to package.json.

### @semcore/utils

- **Added** `color` and `if` utils to the exports list.

## [15.126.0] - 2025-03-14

### @semcore/accordion

- **Added** Build for ESM.
- **Added** `inert` and `aria-hidden` to collapsed Accordion.Item with preserveNode property to prevent focus and reading of hidden elements.

### @semcore/add-filter

- **Added** Build for ESM.

### @semcore/animation

- **Added** Build for ESM.

### @semcore/badge

- **Added** Build for ESM.

### @semcore/base-trigger

- **Added** Build for ESM.

### @semcore/breadcrumbs

- **Added** Build for ESM.

### @semcore/breakpoints

- **Added** Build for ESM.

### @semcore/bulk-textarea

- **Added** Build for ESM.
- **Fixed** Tooltip issues when using bulk-textarea without common error message.
- **Added** White background for both light and dark themes.

### @semcore/button

- **Added** Build for ESM.

### @semcore/card

- **Added** Build for ESM.

### @semcore/carousel

- **Added** Build for ESM.

### @semcore/checkbox

- **Added** Build for ESM.

### @semcore/color-picker

- **Added** Build for ESM.

### @semcore/core

- **Added** Build for ESM.

### @semcore/counter

- **Added** Build for ESM.

### @semcore/d3-chart

- **Added** Build for ESM.

### @semcore/data-table

- **Added** Build for ESM.

### @semcore/date-picker

- **Added** Build for ESM.
- **Added** `DisabledDates` type to describe the type of disabled dates in the application code.

### @semcore/divider

- **Added** Build for ESM.

### @semcore/dot

- **Added** Build for ESM.

### @semcore/drag-and-drop

- **Added** Build for ESM.

### @semcore/dropdown

- **Added** Build for ESM.
- **Added** Animation for scrolling to the highlighted node to hide the delay after opening.
- **Added** Support for virtual list.

### @semcore/dropdown-menu

- **Added** Build for ESM.
- **Added** Support for virtual list.

### @semcore/ellipsis

- **Added** Build for ESM.

### @semcore/errors

- **Added** Build for ESM.

### @semcore/feature-popover

- **Added** Build for ESM.

### @semcore/feedback-form

- **Added** Build for ESM.

### @semcore/flex-box

- **Added** Build for ESM.

### @semcore/fullscreen-modal

- **Added** Build for ESM.

### @semcore/grid

- **Added** Build for ESM.

### @semcore/icon

- **Changed** Name for Traffic & Market toolkit icon to `TrafficMarketToolkit`.
- **Added** Group of platform icons.
- **Added** Build for ESM.

### @semcore/inline-edit

- **Added** Build for ESM.

### @semcore/inline-input

- **Added** Build for ESM.

### @semcore/input

- **Added** Build for ESM.

### @semcore/input-mask

- **Added** Build for ESM.
- **Fixed** Setting the cursor to the end of input even if the character in the middle was deleted.

### @semcore/input-number

- **Added** Build for ESM.
- **Fixed** `locale` property type. Moved from `InputNumber.Value` to `InputNumber`.

### @semcore/input-tags

- **Added** Build for ESM.

### @semcore/link

- **Added** Build for ESM.

### @semcore/mini-chart

- **Added** Build for ESM.

### @semcore/modal

- **Added** Build for ESM.

### @semcore/neighbor-location

- **Added** Build for ESM.
- **Added** Build for ESM.

### @semcore/notice

- **Added** Build for ESM.

### @semcore/notice-bubble

- **Added** Build for ESM.
- **Fixed** Types for correct display in documentation.

### @semcore/notice-global

- **Added** Build for ESM.

### @semcore/outside-click

- **Added** Build for ESM.

### @semcore/pagination

- **Added** Build for ESM.

### @semcore/pills

- **Added** Build for ESM.

### @semcore/popper

- **Added** Build for ESM.

### @semcore/portal

- **Added** Build for ESM.

### @semcore/product-head

- **Added** Build for ESM.

### @semcore/progress-bar

- **Added** Build for ESM.

### @semcore/radio

- **Added** Build for ESM.

### @semcore/scroll-area

- **Added** Build for ESM.

### @semcore/select

- **Added** Build for ESM.
- **Added** Using `defaultHighlightedIndex` prop to set defaultHighlightedIndex after select opening.

### @semcore/side-panel

- **Added** Build for ESM.

### @semcore/skeleton

- **Added** Build for ESM.

### @semcore/slider

- **Added** Build for ESM.

### @semcore/spin

- **Added** Build for ESM.

### @semcore/spin-container

- **Added** Build for ESM.

### @semcore/sticky

- **Added** Build for ESM.

### @semcore/switch

- **Added** Build for ESM.

### @semcore/tab-line

- **Added** Build for ESM.

### @semcore/tab-panel

- **Added** Build for ESM.

### @semcore/tag

- **Added** Build for ESM.

### @semcore/textarea

- **Added** Build for ESM.

### @semcore/time-picker

- **Added** Build for ESM.

### @semcore/tooltip

- **Added** Build for ESM.
- **Added** Build for ESM.

### @semcore/typography

- **Added** Build for ESM.

### @semcore/utils

- **Added** Build for ESM.
- **Added** `Exports` to the package.json for esm builds.
- **Added** New tokens for the new `violet-dusty` color with all the necessary shades from 50 to 800. New tokens for main Semrush header: `header-bg`, `header-border-primary`, `header-border-secondary`. New tokens for Semrush sidebar navigation: `sidebar-nav-control-hover`, `sidebar-nav-control-active`, `sidebar-nav-control-text-normal`, `sidebar-nav-control-text-active`, `sidebar-nav-control-icon-normal`, `sidebar-nav-control-icon-active`. New tokens for floating control: `box-shadow-float-control`, `box-shadow-float-control-hover`.
- **Added** Build for ESM.

### @semcore/widget-empty

- **Added** Build for ESM.
- **Added** `text-wrap: balance` for Description, to display long descriptions in a better, trendy, and modern way. No orphans left hanging.

### @semcore/wizard

- **Added** Build for ESM.

## [15.125.0] - 2025-02-07

### @semcore/bulk-textarea

- **Fixed** Incorrect filename for module entry point.

### @semcore/pagination

- **Added** `size` property: `l` and `m` (default).

## [15.124.1] - 2025-02-05

### @semcore/flex-box

- **Changed** Fixed ESM build.

### @semcore/utils

- **Changed** Fixed ESM build.

## [15.124.0] - 2025-02-05

### @semcore/button

- **Fixed** `background-color` token name for primary button with `neighborLocation` enabled.

### @semcore/icon

- **Added** New `Copilot` icon.

### @semcore/notice

- **Added** Required dependency `@semcore/typeography`.

## [15.123.0] - 2025-02-03

### @semcore/add-filter

- **Added** AddFilter component.

### @semcore/bulk-textarea

- **Added** New BulkTextArea component.

### @semcore/counter

- **Fixed** Width shrinking in Flex containers.

### @semcore/data-table

- **Fixed** Handle table cell focus for any interactions. Now works only for keyboard.

### @semcore/date-picker

- **Added** `inputmode=numeric` for the DatePicker inputs.

### @semcore/feedback-form

- **Added** `notificationTitle` prop to `FeedbackRating`.
- **Added** type `email` for config in `FeedbackRating.Item`.

### @semcore/input-number

- **Changed** Set `inputMode` to `numeric` if `step` is an integer, otherwise to `decimal`.

### @semcore/popper

- **Added** `popperMargin` property to set maxSize (width or height) of popper to height from the content minus this margin.

### @semcore/spin-container

- **Changed** Remove `inert` attribute after the animation of Spin ends.

### @semcore/time-picker

- **Added** `inputmode=numeric` for inputs.

### @semcore/utils

- **Added** `plural`, `selectordinal` and others Intl formatting for translations.
- **Added** `inputMode` and `autoComplete` as an item of default input props.

## [15.122.0] - 2025-01-21

### @semcore/data-table

- **Fixed** Incorrect calculation sizes for fixed (in right place) columns.

### @semcore/drag-and-drop

- **Changed** Consider only elements with `draggable` attribute in calculations indexes.
- **Added** `stopPropagation` for keydown events with `Arrow-*` as a `e.key`.

### @semcore/dropdown

- **Fixed** styles for use with DnD.

### @semcore/ellipsis

- **Changed** `white-space` property to `pre` for preserve spacing.

### @semcore/feedback-form

- **Added** `aria-describedby`, that refers to ScreenRiderOnly text, `aria-labelledby` referring to the notice text, `aria-valuetext` to SliderRating.
- **Added** `role="image"` and `aria-label` for SliderRating's readonly mode
- **Added** `role="none"` to SVGs in SliderRating.
- **Added** `aria-labelledby` for the FeedbackRating's modal container, that refers to Header of it
- **Added** autofocus to first checkbox. Moved from `textarea`.
- **Added** `aria-describedby`, that connects privacy-description text and related form control in FeedbackRating form.
- **Added** same visual feedback for keyboard interactions to SliderRating same as on hover.
- **Changed** color of privacy-description text to the `text-secondary` token in FeedbackRating form.
- **Changed** `FeedbackRating.Header` as optional, when specifying FeedbackRating's `header` prop.
- **Removed** `title` attribute from FeedbackRating form.
- **Removed** `<ul><li>` structure from checkboxes, leaving only `div role="group"` in FeedbackRating form.
- **Removed** unnecessary tooltip around `input[type="hidden"]`.
- **Removed** `line-height` from privacy-description text in FeedbackRating form.
- **Removed** `aria-invalid` from checkbox's parent elements.
- **Removed** `aria-haspop` from tooltip of field controls

### @semcore/icon

- **Added** New `ChatGPT` icon.
- **Added** New `VideoList`, `VideoStreaming` icons.

### @semcore/notice

- **Added** `Notice.Title` and `Notice.Text` components.
- **Added** `title` props to `NoticeSmart`.

### @semcore/skeleton

- **Removed** `aria-busy` attribute as unnecessary.

### @semcore/spin

- **Removed** `aria-busy` attribute as unnecessary.
- **Added** `role="img"` for correct recognition by assistive technology and to avoid double reading.

### @semcore/spin-container

- **Removed** `aria-busy` attribute as unnecessary.

## [15.121.0] - 2024-12-30

### @semcore/breadcrumbs

- **Changed** Active breadcrumb tag to `span`.

### @semcore/carousel

- **Added** Keyboard handler for zoom data in carousel by `enter` or `space`.

### @semcore/d3-chart

- **Added** `aria-hidden="true"` to `PatternSymbol` inside `LegendItem` to improve A11Y.
- **Removed** `aria-labelledby` from `LegendItem` with shapes other, than checkbox.
- **Changed** `aria-labelledby` value in `LegendItem` to unique id.
- **Fixed** Animation of points on ScatterPlot was on every render.
- **Added** `outilne=none` for Hover rect and line.
- **Added** `aria-*` attributes for svg from parent group for all simple charts (Chart.*).
- **Added** `aria-label=Chart` by default for all advanced charts (Plot...).

### @semcore/data-table

- **Fixed** Table remained inert after clicking on sort icon.
- **Fixed** Keyboard navigation on table with virtual scroll.
- **Fixed** `aria-colindex` was set for each Head.Cell components, even for a group.
- **Changed** Hide scrollbars from Screen Readers in Table.Head and Table.Body.

### @semcore/date-picker

- **Removed** Unnecessary `role=combobox` for all inputs from popper in any Comparator.

### @semcore/dropdown

- **Added** `menuitemcheckbox` and `menuitemradio` roles for DropdownMenu.Item.
- **Fixed** Items lost highlighting after filtering the list.

### @semcore/dropdown-menu

- **Added** `menuitemcheckbox` and `menuitemradio` roles for DropdownMenu.Item.
- **Changed** Removed tabIndex on Menu Items in advanced mode.

### @semcore/feedback-form

- **Added** `tabindex` for the `FeedbackFrom.Success` component with `outline=none`.

### @semcore/illustration

- **Added** `aria-hidden=true` by default for all illustrations.

### @semcore/input-tags

- **Fixed** `aria-describedby` for editable tags.

### @semcore/link

- **Fixed** Render hint's popper on Link with addonLeft as props and no children.

### @semcore/notice

- **Removed** `aria-live` from all items.
- **Removed** `aria-label` from "muted" theme.
- **Added** Log with recommendation to provide aria-labels that help distinguish different types of notices.

### @semcore/notice-bubble

- **Added** autofocus to the Notice with focusable elements.
- **Fixed** Notice didn't close by `escape` key.

### @semcore/outside-click

- **Fixed** users cant compose `Modal` inside the `DropdownMenu.Item`.

### @semcore/skeleton

- **Added** Role `img` for the Skeleton components.

### @semcore/tooltip

- **Changed** `aria-haspopup` on trigger can be set from props.

### @semcore/utils

- **Fixed** Attribute `onAuxClick` was not applying to components.

## [15.119.0] - 2024-11-29

### @semcore/accordion

- **Removed** Unnecessary `aria-disabled` on disabled `Toggle` component.
- **Changed** Set `aria-controls` to expanded `Toggle` only.

### @semcore/base-trigger

- **Removed** Default tag `button` from FilterTrigger and ButtonTrigger to reduce code duplication.
- **Changed** Default tag for BaseTrigger to `button` as part of a11y improvement.
- **Fixed** Added `Hint` to the `FilterTrigger.ClearButton`.
- **Fixed** Remove redundant `aria-label` & `aria-labelledby` from `FilterTrigger.ClearButton`.
- **Fixed** Added `role` combobox to the `FilterTrigger.TriggerButton`.
- **Fixed** Added `count` prop to `FilterTrigger.Counter`, along with screenreader only `selected` text.
- **Fixed** `placeholder` text is now `aria-hidden` for triggers because of `aria-label` and double pronouncing.

### @semcore/button

- **Removed** Unnecessary `aria-disabled` on disabled button.

### @semcore/d3-chart

- **Added** `aria-labelledby` for `LegendItem` checkbox.
- **Added** New type of charts - `StackGroupBar`.

### @semcore/data-table

- **Fixed** Keyboard access after changing data in the Table (only if focus outside a Table).

### @semcore/date-picker

- **Fixed** Blinking when opening `DateRangeComparators`.

### @semcore/dropdown

- **Fixed** Click handler was called for disabled Item.
- **Fixed** Dropdown didn't close when the trigger was clicked for the second time.
- **Fixed** Handlers were not called for `Dropdown.Item` in a controlled `DropdownMenu` after it was closed and opened again.
- **Fixed** Double call of `onVisibleChange` handler.

### @semcore/dropdown-menu

- **Fixed** Handlers were not called for `Dropdown.Item` in a controlled `DropdownMenu` after it was closed and opened again.

### @semcore/feedback-form

- **Fixed** There was always `aria-errormessage` in FeedbackItem, even if there was no message popup.

### @semcore/flex-box

- **Added** `ScreenReaderOnly` component from `Root` component from `core` package.

### @semcore/inline-edit

- **Fixed** Focus didn't return to the View element after edit.

### @semcore/input-number

- **Removed** Unnecessary role changes on keypress.

### @semcore/input-tags

- **Fixed** Difference in text size in tags with and without Addons.
- **Fixed** Advanced rendering of child elements doesn't display tags at all.
- **Fixed** Unnecessary `clickable` announcement by VO on not editable tags.

### @semcore/mini-chart

- **Added** `role=img` to all svg charts.

### @semcore/notice-bubble

- **Added** `replaceLast` method to the Manager to display the next bubble on over the last one.
- **Fixed** Warning about `Hint` title about `title` and `Hint.Popper` at the same time.
- **Fixed** Unnecessary counter resetting with each mount of `NoticeBubble` component.

### @semcore/select

- **Added** Logic for showing/hiding highlight for an option depending on whether the Trigger is in focus or not.
- **Fixed** set `aria-activedescendant` for Trigger only if there is available option with current highlightedIndex.
- **Fixed** The first option is highlighted, event if it is disabled.
- **Added** `placeholder` and `aria-label` for input in `InputSearch` component.

### @semcore/utils

- **Added** Internal method for extract some children by the displayName from the `Children` entity.
- **Changed** Marked `ScreenReaderOnly` as deprecated component, use it now from `flex-box` package.

## [15.118.0] - 2024-11-22

### @semcore/base-trigger

- **Fixed** HTML element of `LinkTrigger` from `div` to `button` as part of a11y improvements. The change allows to use 'LinkTrigger' with `label` properly

### @semcore/card

- **Changed** Description for `innerHint` and `hintAfter` properties.

### @semcore/checkbox

- **Fixed** `aria-label` property moved from the root component to the `Input.Value` component.

### @semcore/dropdown

- **Fixed** `onMouseEnter` in Dropdown.Item was not bubbling the event.

### @semcore/errors

- **Removed** `role='alert'` from `<Error>` component.
- **Removed** `aria-hidden` from `Error.Image`.
- **Changed** Empty `alt=""` for `Error.Image`.
- **Changed** Padding and colors in examples in documentation.

### @semcore/feedback-form

- **Added** `modalWidth` property for the FeedbackRating component.

### @semcore/input-tags

- **Changed** Moved `InputTags.Value` from `ul`.
- **Changed** Added calculated accessible name from `InputTags.Value` as `aria-label` for `ul` group.

### @semcore/mini-chart

- **Fixed** Cropping in `SemiDonut` chart.

### @semcore/popper

- **Fixed** Call `onKeyboardFocus` for poppers inside poppers.

### @semcore/utils

- **Fixed** `findAllComponents` method. Now it correctly searches in descendants of merged components.

## [15.117.0] - 2024-11-18

### @semcore/date-picker

- **Changed** Aria-label for date presets listbox.
- **Added** Translations for aria-label for date presets listbox.

### @semcore/ellipsis

- **Fixed** Custom `visible` and `onVisibleChange` properties to Ellipsis.

### @semcore/feature-popover

- **Added** Possibility to set `aria-labelledby` to the `Popper`.

### @semcore/input-number

- **Removed** Not working `aria-valuemin` and `aria-minmax`, because of type `text` for input in InputNumber.

### @semcore/input-tags

- **Changed** `Addon` component to the Addon from `TagContainer.Tag`. IMPORTANT - you should use Addon in `InputTags.Tag.Text` for correct rendering.

### @semcore/pagination

- **Added** `Intl.NumberFormat` for total pages.
- **Change** `Input` to `NumberInput` for `Pagination.PageInput` component.
- **Fixed** Formatted value displaying - correct thousands' separator depending on locale.

### @semcore/tag

- **Fixed** Display of tags with TagContainer and `Addon` / `Circle` in the `InputTags` component.
- **Fixed** Display of tags with TagContainer and addons.

### @semcore/tooltip

- **Added** `max-content` width for Tooltip by default.

## [15.116.0] - 2024-11-08

### @semcore/color-picker

- **Fixed** Display `Hint` on focused `Color.Item`.

### @semcore/dropdown

- **Fixed** Double click event on DropDownMenu.Items.
- **Added** Export for `DropdownPopperAriaProps` type.

### @semcore/dropdown-menu

- **Fixed** Unexpected focus on actions in DropdownMenu.Item.
- **Added** `DropdownPopperAriaProps` type for DropdownMenu.Popper props.

### @semcore/feature-popover

- **Changed** A11y improvements: added role="dialog" and autofocus for the popover, made an aria-label or aria-labelledby a required attribute. Disabled aria-haspopup and changed the default interaction to "none" for the trigger.

### @semcore/mini-chart

- **Added** `baseBgColor` option to specify pass second color as background for TrendLine and ScoreDonut

### @semcore/select

- **Fixed** The `Option` not being highlighted by default when opening `Select` by `focus` interaction.

### @semcore/tooltip

- **Added** `role=status` to TooltipPopper Wrapper.

### @semcore/utils

- **Fixed** Hooks order in focusLock hook.
- **Added** `left` and `top` properties with `-1` value to `ScreenReaderOnly` container for prevent impact on layout of application.

## [15.115.0] - 2024-11-01

### @semcore/button

- **Fixed** Disabled state is not applied to ButtonLink.

### @semcore/d3-chart

- **Fixed** Fix unpredictable behavoir of charts with pattern fill, when interacting with chart's legend

### @semcore/data-table

- **Fixed** Unexpected focusing on the first element of table after first clicking on some interactive element inside it.

### @semcore/ellipsis

- **Fixed** Logic of showing tooltip with one line text and float width value.

### @semcore/icon

- **Added** New `PopupAlt` icon.

### @semcore/input-number

- **Added** Possibility to press both `.` and `,` as a decimal separator.

### @semcore/modal

- **Changed** Added selector specificity for modal close button.

### @semcore/utils

- **Added** `display: contents` for ThemeProvider element by default.
- **Fixed** Types for ThemeProvider: added all `JSX.IntrinsicElements['div']` types.
- **Changed** Code cleanup - removed unnecessary promise in focus handler for focusBorders.

## [15.114.0] - 2024-10-28

### @semcore/ellipsis

- **Fixed** Logic of showing tooltip for trimmed in the middle texts - show only for cropped.

### @semcore/popper

- **Fixed** Returning focus to trigger for focusable interaction popovers.

### @semcore/utils

- **Changed** Focus lock logic. For now, we add focus borders in every trap node instead of one instance for whole document.

## [15.113.0] - 2024-10-23

### @semcore/d3-chart

- **Added** Function type for `hideHoverLine` property in the `Hover` component.

## [15.112.0] - 2024-10-18

### @semcore/carousel

- **Fixed** Types for enhances.

### @semcore/color-picker

- **Fixed** Types for enhances.

### @semcore/d3-chart

- **Fixed** Handle onClick on ChartLegend items.
- **Fixed** `onChangeVisibleItem` handler on ChartLegend component.
- **Fixed** Keyboard control in NVDA form mode for Legend checkbox items.
- **Fixed** Each checkbox in the Legend rendered as 3 elements for NVDA.
- **Added** Required `aria-*` attributes for the Legend.
- **Fixed** Types for enhances.

### @semcore/drag-and-drop

- **Changed** Improve accessibility for component.

### @semcore/dropdown-menu

- **Added** New `DropdownMenu.Item.Text` for wrapping text if used with addons.

### @semcore/ellipsis

- **Added** `line-height` value to temporary element size calculation.

### @semcore/feedback-form

- **Fixed** Types for enhances.

### @semcore/icon

- **Added** New `ShopifyColored`, `WooCommerceColored`, `MetaColored`, `WhatConvertsColored`, `CallTrackingMetricsColored`, `GoogleDisplayVideoAds`, `PipedriveColored`, `CampaignMonitorColored`, `ConstantContactColored`,`Yext`, `BirdeyeColored`, `InstagramColored` icons.
- **Added** New `Tack` and `TackNo` icons.

### @semcore/pagination

- **Changed** Disable input field if total number of pages is one.

### @semcore/switch

- **Fixed** Animations in some popovers (for example in dropdown menu items).

### @semcore/utils

- **Added** Internal type for transform enhances types to the `asProps` type.
- **Fixed** Display values for design tokens with modifications.

## [15.111.0] - 2024-10-11

### @semcore/base-trigger

- **Fixed** Interaction with non-interactive icons (with `aria-hidden`) in Addons.

### @semcore/button

- **Fixed** Interaction with non-interactive icons (with `aria-hidden`) in Addons.

### @semcore/icon

- **Added** New `Recent` icon.

### @semcore/link

- **Fixed** Interaction with non-interactive icons (with `aria-hidden`) in Addons.

### @semcore/switch

- **Fixed** Interaction with non-interactive icons (with `aria-hidden`) in Addons.

### @semcore/utils

- **Fixed** Update focusLock version.

## [15.110.0] - 2024-10-04

### @semcore/button

- **Fixed** `hasChildren` condition to only display full Button or Addon only.

### @semcore/data-table

- **Fixed** Preventing defaults and propagation for pressing Enter on TableCell with focusable elements.

### @semcore/date-picker

- **Changed** Calendars aria attributes and roles now makes it to be represented and announced as grid to make it accessible for screen readers.
- **Changed** Calendar navigation arrows now get specific aria labels like "Previous month" and "Next month" instead of "Previous period" and "Next period".
- **Changed** Popper aria role changed from "region" to "dialog".
- **Changed** Input trigger got combobox role.

### @semcore/dropdown

- **Added** `AbstractDropdown` internal class. It's needed to create DropdownMenu and Select.
- **Added** `Dropdown.Item` with styles for DropdownMenu.Item and Select.Item.
- **Added** `Dropdown.Group` with styles for wrap DropdownMenu.Item and Select.Item into groups.

### @semcore/dropdown-menu

- **Changed** Refactored to `AbstractDropdown` and `Dropdown.Item`.

### @semcore/input-mask

- **Changed** Now all `aria-*` attributes are passed to the input field.
- **Added** `inputRole` prop.

### @semcore/link

- **Fixed** `hasChildren` condition to only display full text link or Addon only.

### @semcore/select

- **Changed** `aria-haspopup` set to `dialog` if select has some additional buttons in popover.
- **Changed** Refactored to `AbstractDropdown` and `Dropdown.Item`.

### @semcore/side-panel

- **Fixed** Using Button close with only icon.

### @semcore/utils

- **Added** Method for get accessible name of element.
- **Fixed** Click outside utility was considering all clicks inside of shadow root as clicks outside.
- **Changed** Internal apis extending.

### @semcore/wizard

- **Fixed** Switching wizard steps with arrows.

## [15.109.0] - 2024-09-27

### @semcore/icon

- **Added** New `Ahrefs`, `Microsoft`, `Moz`, `Shapchat`, `Amazon`, `CallRailColored`, `MailChimp`, `Matomo`, `LinkedInColored`, `TikTokColored`, `TikTokColoredInvert`, `Salesforce` icons.

### @semcore/side-panel

- **Changed** Removed weird animation delay on `SidePanel` close that was causing animation fragmenting.

### @semcore/utils

- **Fixed** Moving focus in an iframe didn't remove visible focus from elements in the focus-locked container.
- **Fixed** Attribute `suppressHydrationWarning` was not appling to components.

## [15.108.0] - 2024-09-20

### @semcore/button

- **Added** Component `ButtonLink`.

### @semcore/card

- **Changed** Render hints in header with `ButtonLink` component.

### @semcore/carousel

- **Fixed** Carousel controls are not focusable and available to be navigated to each control by screen readers.

### @semcore/data-table

- **Added** Keyboard navigation.

### @semcore/inline-input

- **Changed** Render confirm/cancel buttons with `ButtonLink` component.

### @semcore/input-tags

- **Changed** Tags remove button now follow tag in the DOM.
- **Changed** Added aria description to editable tags.

### @semcore/pagination

- **Changed** Render total pages button with `ButtonLink` component.

### @semcore/side-panel

- **Changed** Render back button with `ButtonLink` component.

### @semcore/tag

- **Changed** Remove button aria-label from "Remove" to "Delete".
- **Fixed** `interactive` prop passing from `TagContainer` to `Tag`.
- **Added** `TagContainer.Circle` and `TagContainer.Addon` components.
- **Changed** Remove button aria-label from "Remove" to "Delete".
- **Fixed** `interactive` prop passing from `TagContainer` to `Tag`.

### @semcore/utils

- **Fixed** Hidden elements might be considered as focusable. It was breaking "Skip to content after plot" feature in d3-chart in some cases.

### @semcore/wizard

- **Added** `Wizard.StepBack` and `Wizard.StepNext` buttons.
- **Added** Autofocus on wizard content after step change.
- **Changed** Correct `tab` and `tabpanel` roles connecting of wizard steps and content.

## [15.107.0] - 2024-09-06

### @semcore/color-picker

- **Fixed** `role` and `aria-*` attributes on Trigger, Popper and Color items.
- **Fixed** Description for delete colors from custom palette.

### @semcore/data-table

- **Added** Properties to enable changing size of sortable columns (by default, `false`). `changeSortSize` for columns that could be can be increased for the sort icon and `sortSizeRecalculation` for column due to which there may be an increase. By default, for sortSizeRecalculation used column with maximum width.

### @semcore/dropdown

- **Added** `aria-haspopup=dialog` in Trigger.

### @semcore/dropdown-menu

- **Fixed** In combobox patterns users needed double click outside to unfocus the input.
- **Changed** Accessibility pattern `aria-activedescendant` to `row-in-tabindex`.
- **Changed** Added possibility to add some actions for menu item (as submenu).
- **Changed** Refactored Nesting menu.
- **Changed** Now DropdownMenu with `interaction="hover"` has `timeout={[0, 100]}` (0 for showing, 100 for hiding) by default.

### @semcore/icon

- **Fixed** Strange viewBox issue in `CursorMove` icon.

### @semcore/popper

- **Changed** Internal `ignoreFocus` logic on focusable trigger.

### @semcore/select

- **Changed** Using old version of DropdownMenu component.

### @semcore/tooltip

- **Fixed** In some rare cases, tooltip wasn't appearing.

### @semcore/utils

- **Added** Internal api for understanding what (mouse or keyboard) caused focus change.
- **Added** New `--intergalactic-form-control-s` token for Button with `s` size. Use it for small interactive addons. Avoid using it with the main actions.
- **Fixed** Now focus lock is preventing focus from falling into iframes.

## [15.106.0] - 2024-08-23

### @semcore/dropdown

- **Fixed** Focusing in popover.
- **Changed** Enforce role (`combobox` or `button`) to trigger by its tag.

### @semcore/dropdown-menu

- **Fixed** Disable `autoFocus` to popper.

### @semcore/feature-popover

- **Changed** Close icon replaced with button.

### @semcore/icon

- **Added** New `TikTok` icon.
- **Fixed** Browser error about trying to focus on the svg element with `aria-hidden` (in Button, for example).

### @semcore/mini-chart

- **Added** API to render custom segments in Score.Line.
- **Changed** Styles for Bar and Donut mini charts.

### @semcore/notice-global

- **Changed** Close icon to button.
- **Changed** Content is now centered vertically by default.

### @semcore/popper

- **Removed** Default `role` from trigger.

### @semcore/radio

- **Fixed** Display of invalid state.

### @semcore/tooltip

- **Fixed** Loosing focus in Description.Tooltip.
- **Fixed** Enforce role `button` to DescriptionTooltip trigger.

## [15.105.0] - 2024-08-17

### @semcore/data-table

- **Fixed** Sort icon behavior.
- **Fixed** Columns width (min-width) calculation.

### @semcore/feedback-form

- **Changed** Using `Notice.Close` instead of `Notice.CloseIcon`.
- **Fixed** Using `theme` property for Notice.

### @semcore/inline-edit

- **Changed** Updated translations.

### @semcore/notice

- **Changed** Close icon to `Button` component.

### @semcore/time-picker

- **Changed** Updated translations.

## [15.104.1] - 2024-08-13

### @semcore/accordion

- **Added** `alignItems=center` property by default to the ToggleButton.

### @semcore/dropdown-menu

- **Fixed** Clear the role of Menu popper.

### @semcore/input-number

- **Added** Handler for `onWheel` property on `Input.Value`.

## [15.104.0] - 2024-08-12

### @semcore/d3-chart

- **Changed** Radial tree radian line wasn't applying provided color.
- **Changed** Venn chart was rendering `0` data with minSize (not it's not rendered at all).

### @semcore/fullscreen-modal

- **Changed** Close icon to `Button` component.

### @semcore/illustration

- **Added** New `Configuration` illustration.

### @semcore/inline-input

- **Changed** Confirm and cancel controls now focusable and accessible from keyboard to satisfy formal A11y requirements.
- **Removed** Keyboard hint aria label.

### @semcore/pills

- **Changed** Removed `aria-posinset` as it wasn't improving component accessibility.

### @semcore/popper

- **Fixed** Passing undefined to `zIndex` prop was removing default `zIndex` value.

### @semcore/side-panel

- **Changed** Color and margins for the Close button.

### @semcore/tooltip

- **Fixed** `z-index` was too high (default value changed 1500 -> 800).

## [15.103.0] - 2024-08-05

### @semcore/button

- **Changed** Changed `loading` set spinner color setting. Instead of palette, hardcoded to `theme` and `use` props, color of text in button is used. Default color of this state visually preserved.

### @semcore/dropdown

- **Added** Role `dialog` to the popper.

### @semcore/dropdown-menu

- **Changed** Hidden scrollbars inside of listbox from screen readers to comply formal a11y requirements.

### @semcore/feedback-form

- **Fixed** View for close icon as a `Button` component.
- **Fixed** React errors in console about `validationOnBlur` property.

### @semcore/modal

- **Changed** Close icon to `Button` component.

### @semcore/popper

- **Added** Runtime check of required label in `Popper` component with role `dialog`.

### @semcore/scroll-area

- **Add** Context to hide scrollbars from screen readers.

### @semcore/select

- **Fixed** Depending on css reset, a small visual gap might appear between `Select.InputSearch` right border and outer container.

### @semcore/time-picker

- **Changed** Fixed reading of dropdowns by Screen readers.
- **Changed** Removed unnecessary `aria-hidden` props.
- **Changed** Text in some `aria-label`.

### @semcore/tooltip

- **Changed** Runtime check of required label in `DescriptionTooltip` popper moved to `Popper` component.

### @semcore/utils

- **Fixed** In firefox focus lock with a single focusable element was allowing user focus to get our of the web page.

## [15.102.1] - 2024-07-30

### @semcore/button

- **Fixed** Tokens for `Button` with `use="primary"` and `theme="warning"`: from `--intergalactic-icon-primary-warning` and `--intergalactic-icon-primary-warning-hover-active` to `--intergalactic-control-primary-brand`, `--intergalactic-control-primary-brand-hover` and `--intergalactic-control-primary-brand-active`.

### @semcore/notice-bubble

- **Fixed** Component `z-index`.

### @semcore/utils

- **Fixed** `z-index` stacking for class components.

## [15.102.0] - 2024-07-26

### @semcore/d3-chart

- **Added** `minRadius` property to Venn.Chart.
- **Added** `index` to children render function of `CompactHorizontalBar` subcomponents.
- **Added** Gaps between bars in StackBar chart.

### @semcore/divider

- **Added** Support for design tokens in `theme` prop.

### @semcore/modal

- **Changed** Enabled `z-index` stacking.

### @semcore/notice-bubble

- **Changed** Enabled `z-index` stacking.

### @semcore/popper

- **Changed** Enabled `z-index` stacking.

### @semcore/scroll-area

- **Added** Property `observeParentSize` to enable recalculation if the parent of ScrollArea is resized. Default value is `false`.

### @semcore/side-panel

- **Changed** Enabled `z-index` stacking.

### @semcore/tooltip

- **Changed** Enabled `z-index` stacking.

### @semcore/utils

- **Added** Internal apis to control nested `z-index` stacking.

## [15.101.0] - 2024-07-19

### @semcore/d3-chart

- **Added** `CompactHorizontalBar` chart.

### @semcore/popper

- **Fixed** Popper not opening a second time with interaction `focus`.

### @semcore/scroll-area

- **Fixed** Glitches if the parent of scrollArea has a decimal height or width value.

### @semcore/skeleton

- **Added** `CompactHorizontalBarChartSkeleton` component.

### @semcore/slider

- **Changed** `margin-top` for Slider options.

## [15.100.0] - 2024-07-17

### @semcore/data-table

- **Fixed** View of ScrollArea shadows in table body.

### @semcore/notice-bubble

- **Fixed** Close button shape wasn't square.
- **Fixed** Warning notices announcement was read twice by NDVA.
- **Fixed** Warning notices wasn't announced as alert by Voice Over.
- **Added** Close button tooltip.

### @semcore/tooltip

- **Added** `aria-controls` to `DescriptionTooltip.Trigger`.
- **Added** `arrowBgColor` and `arrowShadowColor` properties for Tooltip.Popper.

## [15.99.0] - 2024-07-13

### @semcore/accordion

- **Added** `use` prop.

### @semcore/data-table

- **Fixed** View of Bottom horizontal scroll in table body.

### @semcore/dropdown-menu

- **Fixed** Styles of ScrollContainer inner shadows.

### @semcore/i18n-unplugin

- **Fixed** Plugin working with `intergalactic` package.

### @semcore/icon

- **Added** New `AdMiddle` and `PositionMiddle` icons.
- **Fixed** A small positioning fix in `AdBottom` and `AdTop` icons (only size M).

### @semcore/illustration

- **Added** `primaryColor` and `secondaryColor` prop that allow to change primary color of illustrations.
- **Fixed** Illustration components typings.

### @semcore/side-panel

- **Changed** Added `role="dialog"`, `aria-label` or `aria-labelledby` are required from now.
- **Changed** Close icon is wrapped into Button with localized aria-label.
- **Changed** `SidePanel.Back` is button now.
- **Changed** `SidePanel.Header` and `SidePanel.Footer` are using semantic `header` and `footer` correspondingly.

### @semcore/skeleton

- **Added** `observeParentSize` property to observe changes in parent element.

### @semcore/slider

- **Changed** Container tag changed to `button`, so now it may be referenced by `label` tag.

### @semcore/utils

- **Fixed** Colors of tokens `--intergalactic-table-td-cell-hover` and `--intergalactic-table-td-cell-active` were different from the designed ones.

## [15.98.2] - 2024-07-09

### @semcore/input-number

- **Fixed** Editing after removing decimal part.

### @semcore/notice

- **Fixed** Notice only with `danger` theme has aria-label "Critical Notification" (`warning` theme gets "Notification" as all other themes).

## [15.98.1] - 2024-07-08

### @semcore/input-number

- **Fixed** Display correct value with different decimal values.

## [15.98.0] - 2024-07-05

### @semcore/accordion

- **Changed** `Accordion.Item.Toggle` can have only `h*` tag, `h3` tag is default.
- **Added** Flex component `Accordion.Item.ToggleButton` with role `button`.

### @semcore/breadcrumbs

- **Fixed** Incorrect focus of the last item in Breadcrumbs.

### @semcore/carousel

- **Changed** Border radius to token instead of hardcoded value.

### @semcore/data-table

- **Fixed** `SortIcon` usage - removed unused prop `active`.
- **Added** Types for `scrollContainerRef` in `Datatable.Body`.

### @semcore/icon

- **Changed** Type for each Icon to `Intergalactic.Component<'svg', IconProps>`.
- **Added** New `Power` icon.

### @semcore/input-number

- **Fixed** Display the correct value after pressing `0` after the decimal separator.

### @semcore/popper

- **Fixed** Fixed edge case when popper trigger contains multiple focusable elements and navigation between them was causing popper to close until browser focus wasn't moved out of trigger.

### @semcore/skeleton

- **Changed** Removed inner `foreignObject` element with `aria-live` element as it doesn't work properly with the newest screen readers.

### @semcore/spin

- **Changed** Removed inner `foreignObject` element with `aria-live` element as it doesn't work properly with the newest screen readers.

### @semcore/tooltip

- **Fixed** `max-width` size in line with figma design.

## [15.97.0] - 2024-06-26

### @semcore/breadcrumbs

- **Fixed** `box-shadow` displaying on focused item.

### @semcore/d3-chart

- **Added** `onClick` handler for `HoverRect.Tooltip`.
- **Added** `onClickHoverRect` and `onClickBar` handlers for `Chart.Bar`.
- **Added** `barIndex` and `barKey` values for `onClick` handler for `Bar` and `HorizontalBar`.

### @semcore/data-table

- **Added** `catch` for errors in animation promises in headers.
- **Added** Possibility to pass `scrollContainerRef` property to `Datatable.Body` and set it to a real table body container - `Scroll.Containter`.

### @semcore/dropdown-menu

- **Fixed** `highlightedIndex` type wasn't accepting `null`.

### @semcore/ellipsis

- **Fixed** Incorrect calculation of text width with font settings: `font-feature-settings` or `font-variant-numeric`.

### @semcore/icon

- **Changed** `Report`, `PopularProducts`, `AddressPack`, `ChatQuestion` icons according to our icon design guidelines.
- **Added** New `OrganicCarousel`, `PopularStores` and `QuestionsAnswers` icons.

### @semcore/notice

- **Changed** Notice with `warning` and `danger` themes now has aria-label "Critical Notification" (other teams has "Notification" as before).
- **Added** `muted` theme support.

### @semcore/notice-bubble

- **Added** Notice bubble manager `.add()` method now returns `ref` and `focus()`.

### @semcore/notice-global

- **Changed** Notice with `warning` and `danger` themes now has aria-label "Critical Notification" (other teams has "Notification" as before).
- **Changed** Close button aria-label now is "Close Notification" instead of "Close".

### @semcore/pagination

- **Changed** Hide `Addon` with confirmation icon in pagination input.

### @semcore/skeleton

- **Fixed** Error about `foreignObject` on elements other than `svg`.

### @semcore/utils

- **Added** Utility type `RequireAtLeastOne` in Intergalactic namespace.

## [15.96.1] - 2024-06-14

### @semcore/dropdown

- **Fixed** Dropdown with any `interaction` except `none` should be opened by pressing `Enter` or `Space`.
- **Fixed** Dropdown with `interaction='none'` shouldn't be opened by pressing `Enter` or `Space`.

### @semcore/popper

- **Added** Possibility to open `focusable` popper by click on it (if the trigger is already focused).

## [15.96.0] - 2024-06-13

### @semcore/counter

- **Fixed** Using `theme` property with typed values instead of CSS-variables.

### @semcore/data-table

- **Fixed** Incorrect display of `ScrollArea.Bar` after reducing the parent size.

### @semcore/date-picker

- **Fixed** Show popover with error message only for opened or focused `DatePicker`.

### @semcore/feature-popover

- **Changed** style for `FeaturePopover.Spot` background-color from `--intergalactic-bg-highlight-results` to `--intergalactic-feature-popover-dot-outer-border`.

### @semcore/notice

- **Fixed** Now `string` is not an allowed value for theme prop.

### @semcore/notice-global

- **Changed** Role from `status` to `region`.
- **Fixed** Now `string` is not an allowed value for theme prop.

### @semcore/utils

- **Changed** value for `--intergalactic-feature-popover-dot-outer-border` token.

## [15.95.0] - 2024-06-12

### @semcore/carousel

- **Fixed** Display of zoomed item after transition from the last item to the first one in the cyclic scroll.

### @semcore/dropdown-menu

- **Fixed** DropdownMenu was getting unexpected autofocus if nothing else on page is focused.

### @semcore/feedback-form

- **Fixed** `aria-label` for the `Notice` in `FeedbackRating`.

### @semcore/icon

- **Changed** `Facebook` icon according to the latest Facebook logo guidelines.

### @semcore/notice-bubble

- **Fixed** Fixed case when `NoticeBubble` was resized and mouse left it without any mouse move so `NoticeBubble` didn't hide automatically.

### @semcore/switch

- **Changed** Set as deprecated `hidden` property on Switch.Addon to avoid use two `Addons` in `Switch`.
- **Removed** `aria-checked` from Switch.Value.
- **Removed** `aria-labelledby` from Switch.Value.
- **Removed** `aria-hidden` from Switch.Addon.

### @semcore/utils

- **Fixed** errors in imports with `intergalactic/utils/lib/*`.

## [15.94.1] - 2024-06-10

### @semcore/scroll-area

- **Fixed** Auto resizing for `ScrollArea` should work only if pass prop `wMax` or `hMax` to the container.

## [15.94.0] - 2024-06-07

### @semcore/breadcrumbs

- **Changed** Added `nav` tag for breadcrumbs container.
- **Changed** Added default `a` tag for breadcrumb item.
- **Changed** Wrapped breadcrumb items in an `ol` list.

### @semcore/button

- **Added** `Hint` for Button with addon and without text.

### @semcore/card

- **Changed** `Tooltip` to `DescriptionTooltip` for hints in card title.

### @semcore/carousel

- **Fixed** Button styles because DOM for `Button` with only addons has been changed.

### @semcore/d3-chart

- **Added** `ReferenceStripes` component.
- **Added** `ReferenceBackground` component (previously `ReferenceLine.Background`).
- **Changed** `ReferenceLine.Background` deprecated in favor of `ReferenceBackground`.

### @semcore/feedback-form

- **Fixed** Children type for `FeedbackForm.Item`.

### @semcore/fullscreen-modal

- **Changed** Tag for `FullscreenModal.Section` is `section` instead of `div`.

### @semcore/input

- **Fixed** Type definition for Input's `placeholder` prop.

### @semcore/input-number

- **Fixed** Incorrect increment/dicrement in formatted Number Inputs.
- **Fixed** Removed onChange handler call for the value that ends with `-` and `.` as in native input with `type="number"`.

### @semcore/link

- **Added** `Hint` for Link with addon and without text.

### @semcore/popper

- **Fixed** Programmatically opened popper were getting `tabIndex={0}` even without focusable elements inside.

### @semcore/scroll-area

- **Added** Auto resizing for `ScrollArea` if the parent element changes its size.

### @semcore/tooltip

- **Fixed** Merging tooltip with Button component was breaking the button styles.
- **Fixed** Removed `aria-haspopup` and `role` from triggers of `Hint` and `Tooltip`.
- **Fixed** Removed `interaction` property from types of `Hint`.
- **Fixed** Removed warning theme from types of `Hint`.
- **Changed** `aria-haspopup` of `DescriptionTooltip` changed to `dialog`.
- **Fixed** `DescriptionTooltip` default children.

## [15.93.0] - 2024-05-31

### @semcore/feedback-form

- **Added** Max width for feedback rating modal by default to `320px`.

### @semcore/inline-input

- **Added** Beautiful number formatting in `InlineInput.NumberValue`.

### @semcore/input-number

- **Fixed** Internal API to make it usable in `InlineInput`.

### @semcore/popper

- **Fixed** Combobox pattern wasn't working out of the box with mouse interactions.

## [15.92.1] - 2024-05-30

### @semcore/date-picker

- **Fixed** Some dates might shift the month when entered in the input trigger.

## [15.92.0] - 2024-05-28

### @semcore/d3-chart

- **Fixed** Donut chart animation glitching on data change.

### @semcore/popper

- **Fixed** Closing popper with `Esc` and `interaction=focus` might cause immediate reopen.

### @semcore/tooltip

- **Fixed** `Tooltip` (`DescriptionTooltip` and `Hint` as well) with click interactions wasn't opening by keyboard interaction if trigger was not a button or icon.

### @semcore/utils

- **Fixed** `getNodeByRef` issue that was causing errors in console when clicking on `Chart.Bubble`.

## [15.91.0] - 2024-05-27

### @semcore/d3-chart

- **Changed** `Line.Area` got an option `autoInterpolate` that allows to disable auto interpolation of all missing values.
- **Changed** `Line.Area` data now accepts `interpolateValue` symbol that allows spot interpolation of values if `autoInterpolate` set to `false`.

### @semcore/popper

- **Fixed** Switching popper trigger was causing a glitch during the close animation.

## [15.90.2] - 2024-05-27

### @semcore/popper

- **Fixed** Focusing popper might break next popper opening.

## [15.90.1] - 2024-05-27

### @semcore/skeleton

- **Fixed** Dependency on `@semcore/portal` when Skeleton installed as a separate package.

## [15.90.0] - 2024-05-24

### @semcore/date-picker

- **Fixed** Range pickers with disabled dates were throwing an error in console after selecting a range.

### @semcore/popper

- **Fixed** In some cases the second open of any popper was breaking the positioning engine.

## [15.89.0] - 2024-05-23

### @semcore/skeleton

- **Added** Live region "Loading…" announcement for assistive technologies.
- **Added** "Loading…" aria-label.
- **Added** `locale` prop.
- **Changed** `aria-atomic` attribute moved to inner `foreignObject` element.

### @semcore/spin

- **Added** Live region "Loading…" announcement for assistive technologies.
- **Added** "Loading…" aria-label.
- **Added** `locale` prop.

### @semcore/spin-container

- **Changed** Content inside of loading container is unavailable for interacting now.

### @semcore/utils

- **Changed** `ScreenReaderOnly` now passed all props to the inner `span` element as DOM attributes.

## [15.88.0] - 2024-05-22

### @semcore/feedback-form

- **Added** New `FeedbackRating` component.

### @semcore/utils

- **Added** New design tokens: `--intergalactic-slider-rating-normal` and `--intergalactic-slider-rating-hover-active`.

## [15.86.0] - 2024-05-17

### @semcore/breadcrumbs

- **Fixed** Line height, changed from `lh-100` to `lh-200` (from 133% to 142%).

### @semcore/date-picker

- **Fixed** `RangeCalendar` customized children rendering layout.
- **Fixed** `MonthDateRangeComparator` trigger was formatting dates in trigger as dd/mm/yyyy instead of mm/yyyy.
- **Fixed** `disabledErrorText={null}` wasn't hiding error tooltip.
- **Fixed** In range pickers it was still possible to select range with disabled date.
- **Fixed** Hours and minutes of dates, selected from input trigger was containing current time instead of 00:00.
- **Fixed** `disabled` prop types.
- **Fixed** Unchecking "Compare to" checkbox in date range comparators wasn't clearing a date range to compare.
- **Added** Exports for `DateRangeComparatorValue` and `DateRangeComparatorFocusRange` types.

### @semcore/utils

- **Fixed** `ThemeProvider` wasn't working with Storybook.

## [15.85.0] - 2024-05-17

### @semcore/animation

- **Changed** Added fallback for `onAnimationEnd` callback to be triggered even if the environment doesn't support animations.

### @semcore/dropdown-menu

- **Changed** Added mechanism to return focus to the trigger after closing the dropdown menu after item's interaction.

### @semcore/select

- **Changed** Removed mechanism that returns focus to the trigger after items selecting as it was moved to underlying `DropdownMenu`.

### @semcore/utils

- **Fixed** `ThemeProvider` wasn't working.
- **Fixed** In some cases focus was not returned after focus lock was released.

## [15.84.0] - 2024-05-16

### @semcore/popper

- **Fixed** Using singleton popper with a visibility delay set was causing popper to change position trigger with a delay.

## [15.83.1] - 2024-05-16

### @semcore/data-table

- **Changed** If sorted column is too narrow to fit sorting item, the column slightly increases it's width.

### @semcore/date-picker

- **Added** `showError` property to `*Comparator.ValueDateRange` and `*Comparator.CompareDateRange` components.
- **Added** Render children in `MonthDateRangeComparator.RangeCalendar`.

### @semcore/input

- **Fixed** `disabled` input was not loosing focused styles when it was disabled.
- **Changed** `disabled` prop was deprecated on `Input.Value` to avoid confusion with `disabled` prop on `Input` component.

### @semcore/input-number

- **Fixed** Controlled mode.

### @semcore/popper

- **Fixed** Poppers with `interaction=hover` were not opening on touch devices.
- **Fixed** Page resizing was causing popper to move to the wrong position.

### @semcore/tab-line

- **Removed** Unnecessary `aria-posinset` attribute on each tab.

### @semcore/tab-panel

- **Removed** Unnecessary `aria-posinset` attribute on each tab.

## [15.80.0] - 2024-04-22

### @semcore/accordion

- **Fixed** Pressing `Space` on focused `Accordion.Item.Toggle` was causing the page to scroll.

### @semcore/d3-chart

- **Fixed** `duration` prop on `Chart` component.
- **Changed** Plot `eventEmitter` prop now is strongly typed.
- **Added** `PlotEventEmitter` class that allows to create typed event emitter for imperative control over chart tooltip.
- **Fixed** stroke color for ReferenceLine from `--intergalactic-chart-grid-x-axis` to `--intergalactic-chart-grid-y-accent-hover-line`.

### @semcore/data-table

- **Fixed** Warning in console about invalid value of `tabIndex` attribute.

### @semcore/drag-and-drop

- **Fixed** Focus ring styles.
- **Fixed** Dropzone was draggable by keyboard.
- **Fixed** Screen readers were announcing wrong items' position.
- **Fixed** There were a visual glitch right after item drop.
- **Changed** Removed additional padding that was added to the draggable element.
- **Changed** Keyboard arrows navigation better works with built-in arrows navigation of base components and better works with items grid placement.

### @semcore/dropdown-menu

- **Fixed** It was loosing browser focus with DragAndDrop component integration.

### @semcore/ellipsis

- **Changed** `cursorAnchoring` added to the list of props that are passed to the build-in tooltip.

### @semcore/link

- **Changed** Disabled link now will always have empty href attribute.
- **Changed** Removed `aria-disabled` and `disabled` DOM attributes from Link as it was violating the specs.

### @semcore/popper

- **Added** `cursorAnchoring` prop that allows to make popper appear near the cursor if trigger is bigger than popper.
- **Added** Low level `explicitTriggerSet` API for more granular control over which element will be used as popper trigger.

### @semcore/slider

- **Changed** Slider options text now has secondary color and smaller font size by default.

### @semcore/textarea

- **Fixed** `minRows` prop behavior.

### @semcore/tooltip

- **Changed** Renamed types `HintProps` to `TooltipHintProps` and `HintPopperProps` to `TooltipHintPopperProps`. Old names are preserved and deprecated.

### @semcore/typography

- **Changed** Renamed types `HintProps` to `TypographyHintProps`. Old name is preserved and deprecated.

### @semcore/utils

- **Added** New token for the color of stripes in the diagonal chart grid pattern: `--intergalactic-chart-grid-period-pattern`.
- **Fixed** Typings of event emitter util.

### @semcore/widget-empty

- **Changed** Added role `status`.

## [15.79.0] - 2024-04-16

### @semcore/date-picker

- **Added** Input trigger placeholder now is localized out of the box based on `locale` prop.
- **Fixed** Added missing translations for input trigger error tooltip.
- **Fixed** Input trigger text was little trimmed at the end.
- **Fixed** Component display in dark mode.
- **Fixed** Input trigger referencing `label` tag support.
- **Fixed** Default `aria-label` for the second input of date range trigger.

### @semcore/input-mask

- **Added** `inputW` prop to override the width of the input field.

### @semcore/input-number

- **Added** Beautiful number formatting.

### @semcore/popper

- **Changed** The default trigger `role` is `combobox` if an input is used as the trigger, and button otherwise.

### @semcore/utils

- **Fixed** Date picker related design tokens in dark mode.

## [15.78.0] - 2024-04-15

### @semcore/base-trigger

- **Added** composition API for `FilterTrigger`.

### @semcore/d3-chart

- **Added** `Cigarette` chart.
- **Fixed** Dot's size for line, aria and bar charts.
- **Fixed** background color for Bar chart from `--intergalactic-chart-palette-order-other-data` to `--intergalactic-chart-grid-bar-chart-base-bg`.

### @semcore/data-table

- **Changed** Table body focus ring top border got little offset to prevent overlapping with fixed (sticky) header.

### @semcore/date-picker

- **Changed** Input trigger now resizes to fit the content on mount and on blur.
- **Fixed** On some locale in which formatted dates are longer than the input trigger, date text was overflowing the input container.

### @semcore/pagination

- **Fixed** Component was loosing browser focus after reaching the last of first page with keyboard navigation.

### @semcore/radio

- **Fixed** Type of `value` in `Radio` item component.

### @semcore/scroll-area

- **Added** `focusRingTopOffset`, `focusRingRightOffset`, `focusRingBottomOffset` and `focusRingLeftOffset` props.

### @semcore/spin-container

- **Changed** Allowed to use `SpinContainer.Overlay` without `SpinContainer.Content`.

### @semcore/utils

- **Added** API in internal mechanism for recursive search of child elements.

## [15.77.1] - 2024-04-12

### @semcore/popper

- **Fixed** In some cases popper mouseenter was unexpectedly ignored.

## [15.77.0] - 2024-04-12

### @semcore/dropdown-menu

- **Fixed** DropdownMenu with input in the trigger was not highting current items when focus comes to input with mouse click.

### @semcore/select

- **Fixed** Multiselect interactions were not annotated properly by screen readers when select was used with `options` prop.

### @semcore/tag

- **Fixed** Focused tag was rendering focus ring even if it wasn't marked as interactive.

## [15.76.1] - 2024-04-10

### @semcore/date-picker

- **Added** Missing `@semcore/tooltip` dependency in `@semcore/date-picker` package.

### @semcore/ellipsis

- **Fixed** Very longs words were not wrapped in multiline ellipsis.
- **Fixed** Rendering `Ellipsis` with tag `Link` wasn't displayed correctly.
- **Fixed** Attempting to render `Link tag={Ellipsis}` was causing empty node rendered.

### @semcore/select

- **Fixed** `Select.InputSearch.Value` was undefined.

### @semcore/utils

- **Fixed** Fixed internal mechanism of converting React nodes into text string of it's content.

## [15.76.0] - 2024-04-09

### @semcore/d3-chart

- **Added** API to customize A11Y module values and titles formatting, see <https://developer.semrush.com/intergalactic/data-display/d3-chart/d3-chart-code#a11y-formatting> for details.

### @semcore/date-picker

- **Changed** Error tooltip appears on user attempt to input disabled date in date input.
- **Added** `disabledErrorText` prop to control error in tooltip.
- **Fixed** Types of `disabled` prop of `DateRangeComparator` and `MonthDateRangeComparator`.

### @semcore/dropdown-menu

- **Added** `DropdownMenu.Nesting.Item` for more granular control over nested dropdown menus.
- **Fixed** Menu item was displaying highlighted ring when dropdown is opened by mouse interaction.

### @semcore/popper

- **Fixed** Holding mouse over a place where popper appear was preventing popper from disappear back.
- **Fixed** Fast keyboard navigation over multiple closely placed poppers was causing multiple poppers to stay open.
- **Fixed** Select and similar components with disabled portal were not working properly being wrapped into `label` tag.
- **Fixed** Holding mouse over a place where popper appear was preventing popper from disappear back.
- **Fixed** Fast keyboard navigation over multiple closely placed poppers was causing multiple poppers to stay open.
- **Fixed** Select with `disabpledPortal` inside a label was opening second time after selecting the option.

### @semcore/textarea

- **Fixed** Copying a textarea node with computed styles for calculating rows.

### @semcore/utils

- **Added** Added option `keyboardFocusEnhance` to control should the enhance make components focusable.

## [15.75.2] - 2024-03-29

### @semcore/data-table

- **Fixed** Displaying elements with `position=relative` in table with fixed columns.
- **Fixed** Made Table.Header unfocusable.

## [15.75.1] - 2024-03-27

### @semcore/tooltip

- **Fixed** Added missing portal component dependency.

## [15.75.0] - 2024-03-27

### @semcore/utils

- **Fixed** Lot of disallowed attributes were appling to DOM nodes.
- **Fixed** Little (~10%) render performance improvement.

## [15.74.0] - 2024-03-26

### @semcore/date-picker

- **Added** `DateRangeComparator` and `MonthDateRangeComparator` missing translations.

### @semcore/dropdown-menu

- **Fixed** After second reopen of dropdown menu, the second item was highlighted instead of the first one.

### @semcore/illustration

- **Changed** `DeletedPage` illustration was updated according to new style.

### @semcore/notice

- **Changed** `role` was changed from `status` to `region`.
- **Added** Default `aria-label` ("Notification" in English and translated for other locales accordingly).

### @semcore/popper

- **Fixed** Focus lock with `disablePortal` prop.

### @semcore/portal

- **Added** API to get know if the portal is mounted (`onMount` prop).
- **Fixed** Portal hydration errors in nextjs and astro.

### @semcore/utils

- **Fixed** Attribute `inert` was not appling to components.
- **Fixed** Focus order for poppers opened from other poppers.

## [15.73.0] - 2024-03-22

### @semcore/d3-chart

- **Fixed** Errors in children render functions.
- **Changed** `DotCircle` size in Tooltip from 12px to 8px.

### @semcore/icon

- **Added** New `ChartBarStackedColumn` icon.

### @semcore/illustration

- **Added** `AccessLogIn` illustration.

### @semcore/tooltip

- **Fixed** Error about `zIndex` in DOM element.

## [15.72.0] - 2024-03-19

### @semcore/data-table

- **Fixed** `data-table` layout shift on the first render
- **Changed** Keyboard navigation in table with fixed columns.

### @semcore/dropdown-menu

- **Fixed** `Enter` or `Space` keypress on focusable element inside of DropdownMenu was causing last highlighted item to be clicked.

### @semcore/input-tags

- **Fixed** It wasn't possible to move focus back from the empty input-tags container with `Shift+Tab`.

### @semcore/notice-bubble

- **Fixed** Enforced that close button now uses `button` tag by default.

### @semcore/pagination

- **Fixed** Values in Input after keyboard navigation.

### @semcore/popper

- **Changed** Popper focus ring is rounded now.

### @semcore/scroll-area

- **Added** Feature `offset`.

### @semcore/select

- **Fixed** `Select.Option.Checkbox` visual displaying.

### @semcore/tooltip

- **Removed** `undefined` role from `Tooltip.Trigger`.
- **Fixed** Removed `aria-live` from trigger and added it to popper.

### @semcore/typography

- **Changed** `List.Item` is `block` element by default.

### @semcore/widget-empty

- **Fixed** Added widget empty image default width and height.
- **Fixed** Widget empty image alt set to empty string to hide it from screen readers.

## [15.71.0] - 2024-03-15

### @semcore/carousel

- **Changed** The whole Carousel is focusable and prev/next buttons not focusable.

### @semcore/d3-chart

- **Changed** Improved `Chart.Bubble` plot scaling to better fit bubbles and reduce plot empty space.

### @semcore/dropdown-menu

- **Changed** Highlight initially selected item after opening dropdown.

### @semcore/icon

- **Added** New `ShareAlt` icon.

### @semcore/notice-bubble

- **Changed** Close button now uses `button` tag (instead of `div` before).

### @semcore/tooltip

- **Added** Alongside `Tooltip` component, `Hint` and `InformationDropdown` components were added to better handle A11Y specific cases.
- **Fixed** Tooltips `z-index` was lower than `z-index` of all other floating elements..

### @semcore/utils

- **Fixed** `useUID` hook was producing different ids on SSR and client. Now it uses `React.useId` if it's available.

## [15.70.0] - 2024-03-12

### @semcore/d3-chart

- **Added** Feature to render custom components (in foreignObject) as axis tick value.

### @semcore/data-table

- **Added** `withScrollBar` prop to enable scrolling in `DataTable.Head`.
- **Added** `renderRows` prop to `DataTable.Body` for low level control over rows rendering. Especially it allows to use custom virtual rendering.

## [15.69.0] - 2024-03-11

### @semcore/base-trigger

- **Added** ButtonTrigger got `chevron` prop that controls display of chevron icon.

### @semcore/date-picker

- **Changed** Selected date range now is immediately represented in input trigger even before clicking the apply button.
- **Changed** While typings date range in input trigger, the calendar changes displayed period to a typed one.
- **Fixed** In month date range pickers the second calendar was not usable from the keyboard.

### @semcore/scroll-area

- **Fixed** Unexpected scroll in some corner cases.

## [15.68.1] - 2024-03-08

### @semcore/data-table

- **Changed** Don't focus hidden DataTable.Head.

### @semcore/scroll-area

- **Fixed** Unexpected scroll after mouse clicks.

## [15.68.0] - 2024-03-07

### @semcore/base-trigger

- **Fixed** Behavior in forms was broken.

### @semcore/popper

- **Fixed** In controlled mode popper was infinitely returning focus to trigger on close attempt.

## [15.67.1] - 2024-03-07

### @semcore/animation

- **Fixed** `Collapse` animation was not working with `preserveNode` prop.

### @semcore/d3-chart

- **Added** Logic to define X and Y axis for A11Y summary in Bar charts.

### @semcore/date-picker

- **Fixed** Rolled back change format of `date` property in children render function of `MonthPicker` and `MonthRangePicker` components.

### @semcore/scroll-area

- **Added** Check that focused element is outside scroll area container before scroll to them.

## [15.67.0] - 2024-03-06

### @semcore/base-trigger

- **Changed** Tag for `ButtonTrigger` is `button` instead of `div`.
- **Fixed** In some rare cases `FilterTrigger` may share it's ref between component instances.

### @semcore/carousel

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/checkbox

- **Fixed** Double reading `aria-label` in checkbox without label.

### @semcore/color-picker

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/d3-chart

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/data-table

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/date-picker

- **Changed** Use `event.key` instead of `event.code`.
- **Fixed** Style for today (current) date border.

### @semcore/icon

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/inline-edit

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/inline-input

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/input-tags

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/pills

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/scroll-area

- **Added** Scroll to focused element in scroll area.

### @semcore/switch

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/tab-panel

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/tag

- **Changed** Use `event.key` instead of `event.code`.

### @semcore/tooltip

- **Fixed** VoiceOver was not reading the tooltip content in Safari.
- **Changed** `aria-live` container that announces the tooltip content was moved from tooltip inner container with `display: contents` to tooltip popper wrapper.

### @semcore/utils

- **Fixed** Errors in console.

### @semcore/wizard

- **Changed** Use `event.key` instead of `event.code`.

## [15.66.0] - 2024-03-01

### @semcore/animation

- **Changed** `Collapse` now uses `clip` instead of `hidden` for the overflow property as `overflow: hidden` was breaking position sticky of children elements.

### @semcore/button

- **Fixed** Old themization with `@semcore/babel-plugin-react-semcore` wasn't working.

### @semcore/card

- **Changed** `Card.Title` prop `hint` renamed to `hintAfter`.
- **Added** `Card.Title` `innerHint` prop.

### @semcore/carousel

- **Fixed** `onIndexChange` to return correct index.

### @semcore/d3-chart

- **Added** `Line.Dots` and `Area.Dots` components `display` prop now accepts function that allows developers to granularly control which dots should be displayed.
- **Fixed** A11Y module "Skip to content after plot" link was not working in some cases.
- **Fixed** view of Line.Area with `null` in data.

### @semcore/data-table

- **Added** `disablePortal` prop to `Table.StickyHead`.
- **Changed** Sortable focused headers cell now shows sorting icon.
- **Fixed** Calculation of column widths to properly render Skeleton after the first paint.

### @semcore/date-picker

- **Fixed** Keyboard navigation was not working in calendars of `DateRangeComparator` and `MonthDateRangeComparator` components.
- **Fixed** Paddings of `DateRangeComparator` and `MonthDateRangeComparator` periods presets (from `0` to `8px`).
- **Fixed** Removed Input trigger invalid `aria` attributes.
- **Changed** Calendars now are focusable by keyboard, focus order of default (unwrapped) popper is changed to put periods presets and apply/clear button first.
- **Changed** Assistive technologies now announce navigated calendar cell and period.
- **Changed** Assistive technologies now announce what date ranges will be selected.
- **Changed** New `Cmd+Enter`/`Ctrl+Enter` keyboard shortcut to apply selected date ranges.

### @semcore/dropdown-menu

- **Fixed** selection item by keypress `Space` when button trigger is used.
- **Fixed** Allowed to `Tab` navigate from focusables inside of an item if the item was highlighted right before the focusable was focused.
- **Fixed** Disabled `DropdownMenu.Nesting` was opening nested menu by `Tab` key pressing.

### @semcore/icon

- **Added** New `CollapseAlt`, `ExpandAlt` and `CheckDouble` icons.
- **Changed** `Check` icon.

### @semcore/pills

- **Fixed** View of `keyboardFocused` Pill.
- **Added** Focus border for focused Pills without default value.

### @semcore/tag

- **Fixed** Order in layers for `Tag.Close` component for correct handling `onClick` events.

### @semcore/time-picker

- **Fixed** TimePicker dropdowns had unexpected visual horizontal offset.

### @semcore/utils

- **Fixed** Attribute `attr` was not appling to components.

## [15.65.2] - 2024-02-26

### @semcore/base-trigger

- **Fixed** A11Y in Firefox for clear button in FilterTrigger.

### @semcore/d3-chart

- **Fixed** paddings on X axis in Firefox.

### @semcore/pagination

- **Fixed** Pressing tab in pagination input was causing input to clear.

## [15.65.1] - 2024-02-26

### @semcore/base-trigger

- **Fixed** Returning focus on trigger after clear `FilterTrigger`.

### @semcore/data-table

- **Fixed** Virtual scroll in table - setup row size observer in `requestAnimationFrame`.

### @semcore/input-tags

- **Fixed** Height for `InputTag` with size `l` (from 44px to 40px, like our other `large` components).

## [15.65.0] - 2024-02-22

### @semcore/base-trigger

- **Fixed** Filter trigger options navigations were not announced by assistive technologies.

### @semcore/date-picker

- **Changed** `DateRangeComparator` and `MonthDateRangeComparator` got new subcomponents `DateRangeComparator.Periods.Divider`, `DateRangeComparator.Periods.Column`, `DateRangeComparator.Periods.Options` and `DateRangeComparator.Periods.Controls` that allows customize comparators sidebars.
- **Changed** `DateRangeComparator` and `MonthDateRangeComparator` apply and clear buttons default placement is changed from footer to sidebar.

## [15.62.1] - 2024-02-21

### @semcore/typography

- **Fixed** Some styles for `List.Item` component.
- **Added** `List.Item.Content` component for customise view of each list item.

## [15.62.0] - 2024-02-21

### @semcore/d3-chart

- **Changed** Removed wrongly added deprecation messages about `ReferenceLine` `value` props.
- **Changed** Added `valueEnd` prop to `ReferenceLine.Background` component that allows to specify background width by chart value.
- **Fixed** `patterns` prop was missing in multiple chart types.
- **Changed** A11Y module links are clickable by `Space` now (along with `Enter` as before).

## [15.61.0] - 2024-02-21

### @semcore/dropdown-menu

- **Fixed** Assistive technologies were not announcing the selected item if dropdown contained focusable elements.
- **Changed** When dropdown menu item has focusable elements inside, pressing tab locks focus inside the item. Closing or navigating inside the dropdown menu unlocks the focus.
- **Changed** If dropdown menu poppers placed to the left or right side of trigger, user needs to press `ArrowLeft` or `ArrowRight` to open the popper (`ArrowUp` or `ArrowDown` was opening popper with any placement before the change).
- **Added** `DropdownMenu.Nesting` component to support accessible nested dropdowns.

### @semcore/format-text

- **Changed** Used native outline to display links focus ring to fix highlighting of wrapped inline links.

### @semcore/link

- **Changed** Used native outline to display links focus ring to fix highlighting of wrapped inline links.

### @semcore/tag

- **Changed** Interactive tags keyboard focused ring style adjusted to same focus ring styles of other components.
- **Changed** Interactive tags now get `role=button`.
- **Changed** If tag contains `Tag.Close`, tag will not be focusable. Instead, focus will go to `Tag.Text`.

## [15.60.1] - 2024-02-19

### @semcore/base-trigger

- **Fixed** Pressing enter in forms was triggering `FilterTrigger` to open.

### @semcore/popper

- **Fixed** Focusing trigger right after popper had been closed by mouse leave was not opening popper again.

## [15.60.0] - 2024-02-16

### @semcore/accordion

- **Added** Ability to set 'l' icon size for `Accordion.Item.Chevron`

## [15.59.1] - 2024-02-16

### @semcore/dropdown

- **Fixed** Removed deprecation messages about `interaction` property (that were added by mistake).

### @semcore/dropdown-menu

- **Fixed** Removed deprecation messages about `interaction` property (that were added by mistake).

## [15.59.0] - 2024-02-14

### @semcore/carousel

- **Changed** Navigation buttons are clickable by `Space` now (along with `Enter` as before).

### @semcore/color-picker

- **Changed** Color palette items are clickable by `Space` now (along with `Enter` as before).

### @semcore/data-table

- **Changed** Header sorting cells are clickable by `Space` now (along with `Enter` as before).

### @semcore/icon

- **Changed** Icons are clickable by `Space` now (along with `Enter` as before).

### @semcore/inline-edit

- **Changed** `InlineEdit.View` are clickable by `Space` now (along with `Enter` as before).

### @semcore/inline-input

- **Fixed** Confirm and cancel controls were ignoring `Space` click.

### @semcore/input-tags

- **Changed** Tags are clickable by `Space` now (along with `Enter` as before).

### @semcore/pills

- **Changed** Pills are clickable by `Space` now (along with `Enter` as before).

### @semcore/switch

- **Changed** Switches are clickable by `Space` now (along with `Enter` as before).

### @semcore/tab-panel

- **Changed** Tabs are clickable by `Space` now (along with `Enter` as before).

### @semcore/tag

- **Changed** Tags are clickable by `Space` now (along with `Enter` as before).

### @semcore/tooltip

- **Fixed** Some assistive technologies were reading tooltip popper content twice.
- **Added** Tooltip trigger children render function got `popperId` param that allows to apply `aria-describedby` on specific children of tooltip trigger.

### @semcore/wizard

- **Changed** Wizard steps are clickable by `Space` now (along with `Enter` as before).

## [15.58.1] - 2024-02-13

### @semcore/d3-chart

- **Fixed** `Dots` component was missing `value` prop in it's props mapping function.

## [15.58.0] - 2024-02-13

### @semcore/checkbox

- **Fixed** indeterminate mark color were different from checked mark color.

### @semcore/select

- **Added** `indeterminate` prop for `Select.Option.Checkbox`,

## [15.57.0] - 2024-02-09

### @semcore/icon

- **Added** New `Hashtag` icon.

### @semcore/popper

- **Added** `focusLoop` API that controls how browser focus behaves when goes out of popper.
- **Changed** Invisible focus return and catch elements are removed that were used for keyboard users focus flow control. Instead, trigger may ignore focus event for a short time just after corresponding popper close.

### @semcore/tooltip

- **Changed** Disabled focus looping when focusable elements exist in tooltip.

### @semcore/utils

- **Fixed** Fixed edge case bug when browser focus should be returned from modal, but a button that triggered modal opening is already unmounted.

## [15.56.0] - 2024-02-07

### @semcore/base-trigger

- **Added** `triggerRef` prop for FilterTrigger component to access inner trigger.

### @semcore/textarea

- **Fixed** Prevented changing size of textarea while calculating rows.

## [15.55.0] - 2024-02-06

### @semcore/base-trigger

- **Fixed** Invalid attribute errors in console that appears when component has invalid state.

### @semcore/carousel

- **Fixed** `Prev` and `Next` `Buttons` are now Square instead of Rectangle.

### @semcore/checkbox

- **Fixed** Invalid attribute errors in console that appears when component has invalid state.
- **Fixed** `Checkbox.Text` custom color were not working.

### @semcore/feedback-form

- **Fixed** `validateOnBlur=false` behavior.

### @semcore/flex-box

- **Added** `InvalidStateBox` component.

### @semcore/inline-input

- **Fixed** Invalid attribute errors in console that appears when component has invalid state.

### @semcore/input

- **Fixed** Invalid attribute errors in console that appears when component has invalid state.

### @semcore/modal

- **Fixed** `Modal.Title` custom color were not working.

### @semcore/radio

- **Fixed** Invalid attribute errors in console that appears when component has invalid state.
- **Fixed** `Radio.Text` custom color were not working.

### @semcore/utils

- **Changed** Deprecated all `@semcore/ui/utils/lib/invalid-state-pattern/InvalidStatePattern`.

## [15.54.1] - 2024-02-02

### @semcore/accordion

- **Fixed** Handle keyDown event on `Toggle` only for target element.

## [15.54.0] - 2024-02-01

### @semcore/utils

- **Added** New tokens for branded orange buttons: `--intergalactic-control-primary-brand`, `--intergalactic-control-primary-brand-hover`, `--intergalactic-control-primary-active`.

## [15.53.1] - 2024-02-01

### @semcore/d3-chart

- **Fixed** view data in BubbleChart.
- **Fixed** prevent animation on every rerender.

### @semcore/utils

- **Changed** version of `postcss`.

## [15.53.0] - 2024-01-31

### @semcore/accordion

- **Changed** Keyboard focus view for `ItemToggle` with inner custom triggers - disable it if `tabIndex=-1`.

### @semcore/d3-chart

- **Added** `patterns` API that enhances charts accessibility.

### @semcore/date-picker

- **Fixed** View of Apply/Reset buttons in Popper with empty `periods`.

### @semcore/drag-and-drop

- **Changed** A11Y hint in component - added name for d-n-d groups.

### @semcore/pills

- **Changed** `Tab` click will not move by Pills with `behavior=manual`.

### @semcore/utils

- **Changed** options in `a11yEnhance`. `childSelector` could be a function with props from the calling component.
- **Fixed** `--intergalactic-chart-grid-border` token for dark theme.

## [15.52.2] - 2024-01-25

### @semcore/d3-chart

- **Fixed** array index out-of-bounds crash and animation glitch at 0 duration

## [15.52.0] - 2024-01-23

### @semcore/checkbox

- **Changed** CSS selector specify to prevent rare edge case bug.

### @semcore/date-picker

- **Changed** interaction with component - it'll open with `Enter`, `Space`, `ArrowDown` or `mouse click`.

### @semcore/errors

- **Changed** CSS selector specify to prevent rare edge case bug.

### @semcore/inline-input

- **Changed** CSS selector specify to prevent rare edge case bug.

### @semcore/mini-chart

- **Added** MiniChart component.

### @semcore/modal

- **Changed** CSS selector specify to prevent rare edge case bug.

### @semcore/radio

- **Changed** CSS selector specify to prevent rare edge case bug.

## [15.51.0] - 2024-01-19

### @semcore/outside-click

- **Fixed** Clicks were always considered as outside in Shadow DOM.

### @semcore/utils

- **Added** Internal utility to handle DOM events inside of Shadow DOM.

## [15.50.0] - 2024-01-19

### @semcore/core

- **Added** `wrapIntergalacticComponent` utility for wrapping components.

## [15.49.1] - 2024-01-18

### @semcore/radio

- **Fixed** `disabled` wasn’t working for a standalone `Radio`.

## [15.49.0] - 2024-01-16

### @semcore/d3-chart

- **Fixed** Selection of next focusable element after chart plot.

### @semcore/data-table

- **Added** Sort icon animation back.

## [15.48.0] - 2024-01-15

### @semcore/input-tags

- **Fixed** Removed `role="list"` and `role="listitem"` from tags container and tags as it was misleading screen readers and other assistive technologies.

### @semcore/notice

- **Changed** `aria-label` in close notice button.

## [15.47.1] - 2024-01-15

### @semcore/icon

- **Fixed** Icon typings was containing `{ [key: string]: unknown; }`.

## [15.47.0] - 2024-01-12

### @semcore/dropdown-menu

- **Fixed** Pressing `ArrowUp`/`ArrowDown` on closed `DropdownMenu` trigger was causing error in console.

### @semcore/popper

- **Fixed** After closing popper with interaction `click` focus is returned to the trigger instead of special focus catch element.

## [15.46.1] - 2024-01-11

### @semcore/d3-chart

- **Fixed** Error in ScatterPlot with undefined values.

## [15.46.0] - 2024-01-10

### @semcore/base-trigger

- **Fixed** `BaseTriggerProps` type had `{ [key: string]: unknown; }` that was breaking it's and all inherited types manipulations.

### @semcore/button

- **Fixed** Grouped controls separator color and shape. Additional separators are now added only between sibling `Button`s, all other components just removes one of sticked border.

### @semcore/date-picker

- **Fixed** Disabled dates should not be available from the keyboard.
- **Fixed** Months should change when goes outside the current period.

### @semcore/utils

- **Added** Two new tokens for extra-small border-radii: `--intergalactic-rounded-extra-small` and `-intergalactic-chart-rounded`.

## [15.45.0] - 2024-01-04

### @semcore/popper

- **Added** `disabled` prop to types.

### @semcore/tooltip

- **Fixed** `aria-haspopup` for `disabled` tooltips.

### @semcore/wizard

- **Fixed** When focus is lost during the step change, the focus is moved to the wizard first focusable element.

## [15.44.0] - 2023-12-22

### @semcore/d3-chart

- **Fixed** Order of chart lines/bars and tooltip HoverLine.

### @semcore/pills

- **Fixed** Focused Pill with `behavior=tabs` were not visually highlighted.

### @semcore/popper

- **Changed** When keyboard users are focus-triggered closing popper, trigger is highlighted with focus ring while actually focus is placed on the sibling invisible element.

### @semcore/utils

- **Changed** `keyboardFocusEnhance` got context based keyboard focus enforcing.

## [15.43.2] - 2023-12-22

### @semcore/d3-chart

- **Fixed** Order of chart lines/bars and tooltip HoverLine.

### @semcore/pills

- **Fixed** Focused Pill with `behavior=tabs` were not visually highlighted.

## [15.43.0] - 2023-12-19

### @semcore/core

- **Fixed** Internal types in `Component`.

### @semcore/d3-chart

- **Fixed** Chart dots were not displaying in Firefox.
- **Fixed** Charts appearing animation in Firefox.

### @semcore/date-picker

- **Added** `preselectedValue` and `onPreselectedValueChange` API to `DatePickerRange` and `MonthRangePicker` components for more control over.
- **Added** `preselectedValue`, `onPreselectedValueChange`, `preselectedCompare`, `onPreselectedCompareChange`, `compareToggle`, `onCompareToggleChange`, `focusedRange` and `onFocusedRangeChange` apis to `DateRangeComparator` and `MonthDateRangeComparator` components for more control over.
- **Added** `preselectedValue` and `onPreselectedValueChange` API to `DatePickerRange` and `MonthRangePicker` components for more control over.
- **Added** `preselectedValue`, `onPreselectedValueChange`, `preselectedCompare`, `onPreselectedCompareChange`, `compareToggle`, `onCompareToggleChange`, `focusedRange` and `onFocusedRangeChange` apis to `DateRangeComparator` and `MonthDateRangeComparator` components for more control over.
- **Added** `preselectedValue` and `onPreselectedValueChange` API to `DatePickerRange` and `MonthRangePicker` components for more control over.
- **Added** `preselectedValue`, `onPreselectedValueChange`, `preselectedCompare`, `onPreselectedCompareChange`, `compareToggle`, `onCompareToggleChange`, `focusedRange` and `onFocusedRangeChange` apis to `DateRangeComparator` and `MonthDateRangeComparator` components for more control over.
- **Added** Set `displayedPeriod` from current `value` for each open of `Calendar`.

### @semcore/input-mask

- **Fixed** Component was breaking a page when initial value was not allowed by outer pipe.
- **Added** `maskOnlySymbols` prop.
- **Fixed** Text cursor position after pressing `Backspace`.

### @semcore/popper

- **Fixed** `Select.Item's` `Tooltip` with keyboard navigation.

### @semcore/utils

- **Fixed** Types in `splitProps` function.

## [15.42.3] - 2023-12-13

### @semcore/d3-chart

- **Fixed** Squeeze of shapes in `ChartLegendTable`.

## [15.42.2] - 2023-12-12

### @semcore/color-picker

- **Fixed** `d.ts` output.

### @semcore/d3-chart

- **Fixed** `ChartLegendTable` labels trimming with `Ellipsis` component.

### @semcore/popper

- **Fixed** `focusLock` behavior for `hover` interaction.

### @semcore/tooltip

- **Fixed** Incorrect behavior in Tooltip when it has a focusable elements inside themself and don't close from the first `esc` keypress.

## [15.42.1] - 2023-12-07

### @semcore/checkbox

- **Fixed** How to `indeterminate` will be read by screen readers.

### @semcore/input-tags

- **Fixed** Removed unnecessary `role` from input element.

## [15.42.0] - 2023-12-06

### @semcore/core

- **Changed** Renamed type `RemoveFields` to `EfficientOmit` and moved it into `InternalTypings`. For INTERNAL usage only. Don't use it.

### @semcore/dropdown

- **Changed** Deprecated some values of `interaction` property.

### @semcore/dropdown-menu

- **Changed** Deprecated some values of `interaction` property.
- **Removed** unnecessary style for focused `Popper`.

### @semcore/popper

- **Added** Internal API to enable new focus lock scope.

### @semcore/select

- **Added** `aria-disable` attribute for disabled `Trigger` and `Option` components.

### @semcore/tooltip

- **Changed** Deprecated `interaction` property.

## [15.41.0] - 2023-12-05

### @semcore/modal

- **Fixed** Pass `ignorePortalsStacking` prop to the `Portal`.

## [15.39.0] - 2023-12-04

### @semcore/data-table

- **Fixed** Lighthouse accessibility warning about existing scrollbar role element inside of the table.

### @semcore/date-picker

- **Fixed** Input trigger were not displaying date or date range when it is passed as number or string.

### @semcore/input-tags

- **Fixed** Fixed vertical gaps between tags for `l` size.

### @semcore/utils

- **Added** New `--intergalactic-border-critical-pattern` token for marking controls invalid state.

## [15.38.0] - 2023-11-30

### @semcore/breakpoints

- **Removed** `defaultIndex` from `MediaList` as unusable.

### @semcore/data-table

- **Added** Sort icon is visible when column is focused by keyboard.

## [15.37.0] - 2023-11-28

### @semcore/carousel

- **Added** Reexport for types.

### @semcore/date-picker

- **Added** Added `DateRangeComparator` and `MonthDateRangeComparator` components.

## [15.36.0] - 2023-11-21

### @semcore/breadcrumbs

- **Fixed** `aria-current` value.

### @semcore/breakpoints

- **Fixed** Matcher function in `MediaList` to use `defaultIndex`.

### @semcore/carousel

- **Changed** Some styles in controls were changed.

### @semcore/core

- **Changed** Types for `abstract class RootComponent`.

### @semcore/d3-chart

- **Fixed** Correct types for `Tooltip`s children render function.

### @semcore/dropdown-menu

- **Added** Support for both non-focusable and focusable items in DropdownMenu.

### @semcore/input-number

- **Added** Reexport utils and types.

### @semcore/modal

- **Added** `Ghost` view for modals.

### @semcore/pills

- **Added** New behavior `auto` instead of `radio` and `manual` instead of `tags`.
- **Fixed** Selection of disabled `Pills.Item`.

### @semcore/tab-line

- **Added** Behavior `auto` and `manual`.

### @semcore/tab-panel

- **Added** Behavior `auto` and `manual`.

### @semcore/tag

- **Added** Behavior as `Button` when working from the keyboard.

### @semcore/tooltip

- **Fixed** `aria-describedby` instead of `aria-labelledby`.
- **Fixed** Working that `aria` property in uncontrolled mode.

### @semcore/utils

- **Added** Types for enhances.
- **Added** Pass `props` from component into `onNeighborChange` in `a11yEnhance` as a second args.
- **Added** New `findAllComponents` (for passed `Children`) util method.
- **Changed** Values for `--facebook`, `--twitter` and `--linkedIn` variables to new ones.

## [15.35.2] - 2023-11-20

### @semcore/data-table

- **Changed** Removed animation from sort icon.

## [15.35.1] - 2023-11-14

### @semcore/button

- **Fixed** Width of `Button` by fit-content in flex containers.

## [15.35.0] - 2023-11-13

### @semcore/d3-chart

- **Fixed** Import path in `LegendItem`.

### @semcore/icon

- **Added** New `Unsplash` icon.

## [15.34.1] - 2023-11-10

### @semcore/popper

- **Fixed** Fixed popper wasn't opening in date-picker.

## [15.34.0] - 2023-11-10

### @semcore/base-trigger

- **Fixed** Blue border for `Trigger` when it `active` and in `normal` state.

### @semcore/icon

- **Added** New icons for marking AI features: `AskAI`, `ChatAI`, `StoriesAI`, `SummaryAI`.

### @semcore/scroll-area

- **Fixed** Sometimes scroll area focus ring was overlapped by sibling elements.

## [15.33.3] - 2023-11-09

### @semcore/d3-chart

- **Fixed** Charts exporting to image.

### @semcore/utils

- **Fixed** Fixed old palette colors resolving that was broken in `@semcore/utils@4.9.0`.

## [15.33.1] - 2023-11-07

### @semcore/date-picker

- **Fixed** "Today" button wasn't disabling with DatePicker `disabled` prop.

### @semcore/dropdown-menu

- **Changed** Deprecated `notInteractive` prop.

## [15.33.0] - 2023-11-06

### @semcore/core

- **Fixed** Fixed components CSS output of complex selectors.

### @semcore/icon

- **Added** New `AttacheCase` icon.

### @semcore/side-panel

- **Added** Added passing `ignorePortalsStacking` prop to `Portal`.

### @semcore/utils

- **Changed** Updated colors of hover/active states a little to sync it across components.
- **Changed** Tag component design tokens are transformed from rgba colors with opacity to hex colors without opacity.
- **Changed** Don't animate the width/height of a node if they are specified as a percentage.
- **Changed** Values for tag and icon tokens that are built with CSS filters.

## [15.32.0] - 2023-10-31

### @semcore/select

- **Changed** Disabled switch between `Select.Option.Checkbox` by press `Tab` instead of Arrows.

## [15.31.0] - 2023-10-31

### @semcore/d3-chart

- **Added** `ChartLegend` component.

### @semcore/skeleton

- **Fixed** Animation wasn't working.

## [15.30.0] - 2023-10-27

### @semcore/badge

- **Added** Design tokens resolving for prop `color`.
- **Changed** Default text color is based on inversed and processed background color.

### @semcore/base-trigger

- **Added** Design tokens resolving for prop `color`.

### @semcore/checkbox

- **Added** Design tokens resolving for prop `theme`.

### @semcore/counter

- **Added** Design tokens resolving for prop `theme`.
- **Changed** Default text color is based on inversed and processed background color.

### @semcore/d3-chart

- **Added** Design tokens resolving for `color` props.
- **Changed** Default color of grouped charts (e.g for pie chart) are different by default.
- **Changed** Default text color is based on inversed and processed background color.

### @semcore/icon

- **Added** Design tokens resolving for `color` prop.

### @semcore/link

- **Added** Design tokens resolving for `color` prop.

### @semcore/notice

- **Added** Design tokens resolving for `theme` prop.

### @semcore/notice-global

- **Added** Design tokens resolving for `theme` prop.

### @semcore/progress-bar

- **Added** Design tokens resolving for `theme` prop.

### @semcore/radio

- **Added** Design tokens resolving for `theme` prop.

### @semcore/select

- **Added** Design tokens resolving for `theme` prop.

### @semcore/spin

- **Added** Design tokens resolving for `theme` prop.

### @semcore/spin-container

- **Added** Design tokens resolving for `theme` prop.

### @semcore/switch

- **Added** Design tokens resolving for `theme` prop.

### @semcore/tag

- **Added** Design tokens resolving for prop `color`.
- **Changed** Default text color is based on inversed and processed background color.

### @semcore/tooltip

- **Added** Design tokens resolving for `theme` prop.

### @semcore/typography

- **Added** Design tokens resolving for `color` prop of `<Text />`.

### @semcore/utils

- **Added** Internal API for design tokens resolving.

## [15.29.0] - 2023-10-26

### @semcore/icon

- **Changed** Made `Twitter` and `TwitterCarousel` icons bolder.

## [15.28.2] - 2023-10-24

### @semcore/popper

- **Fixed** Undelivered ResizeObserver's loop in popper after it is closed.

### @semcore/switch

- **Fixed** View of `Switch` with long text in addons.

### @semcore/utils

- **Fixed** Focus lock merging was causing invalid hooks order error.

## [15.28.1] - 2023-10-16

### @semcore/button

- **Fixed** Improved `focus` for `Buttons` in `disabled` states.

### @semcore/popper

- **Fixed** Added additional checks to prevent focus catching after popper close in some cases when focus is moved to another component and focus catch is not necessary.

### @semcore/utils

- **Changed** Fixed name for `--intergalactic-text-secondary-invert` (from `--intergalactic-text-secondary-Invert`) and changed it's value, from `0.75` to `0.8`.

## [15.28.0] - 2023-10-13

### @semcore/button

- **Fixed** Removed `box-shadow` for focused `Buttons` in `loading` or `disabled` states.

### @semcore/d3-chart

- **Added** `maxBarSize` prop for `Bars` (Bar, GroupBar, StackBar and horizontals).
- **Added** `Line.Area` component.

## [15.27.0] - 2023-10-10

### @semcore/flex-box

- **Added** `display` CSS property as prop to `Box` component.

### @semcore/notice-bubble

- **Changed** For `NoticeBubbleContainer` with `disabledPortal` added new styles for `position sticky` behavior.

### @semcore/popper

- **Fixed** Prevent to scroll to `Trigger` item after `Popper` is closed.

## [15.26.0] - 2023-10-09

### @semcore/base-trigger

- **Added** `nl` locale support.

### @semcore/breadcrumbs

- **Added** `nl` locale support.

### @semcore/carousel

- **Added** `nl` locale support.

### @semcore/color-picker

- **Added** `nl` locale support.

### @semcore/d3-chart

- **Added** `nl` locale support.

### @semcore/date-picker

- **Added** `nl` locale support.

### @semcore/drag-and-drop

- **Added** `nl` locale support.

### @semcore/dropdown

- **Added** `nl` locale support.

### @semcore/dropdown-menu

- **Added** `nl` locale support.

### @semcore/errors

- **Added** `nl` locale support.

### @semcore/feature-popover

- **Added** `nl` locale support.

### @semcore/fullscreen-modal

- **Added** `nl` locale support.

### @semcore/inline-edit

- **Added** `nl` locale support.

### @semcore/inline-input

- **Added** `nl` locale support.

### @semcore/input-number

- **Added** `nl` locale support.

### @semcore/modal

- **Added** `nl` locale support.

### @semcore/notice

- **Added** `nl` locale support.

### @semcore/notice-bubble

- **Added** `nl` locale support.

### @semcore/notice-global

- **Added** `nl` locale support.

### @semcore/pagination

- **Added** `nl` locale support.

### @semcore/select

- **Added** `nl` locale support.

### @semcore/tag

- **Added** `nl` locale support.

### @semcore/time-picker

- **Added** `nl` locale support.

### @semcore/widget-empty

- **Added** `nl` locale support.

### @semcore/wizard

- **Added** `nl` locale support.

## [15.25.2] - 2023-10-06

### @semcore/base-trigger

- **Fixed** Invalid attribute React warnings.

### @semcore/button

- **Fixed** added `aria-busy='true'` for loading state and `aria-disable` for disabled state.

### @semcore/data-table

- **Fixed** Table with columns with fixed position was not displayed correctly.

### @semcore/pills

- **Fixed** Pills with `behavior="tabs"` had focus ring both on container and on pills. Now focus ring is only on pills.
- **Fixed** Focus ring of every pill was overlaped by the next sibling pill.

### @semcore/scroll-area

- **Fixed** In some rare cases due to wrong rounding scroll shadow was displayed even if content was scrolled to the edge.

### @semcore/utils

- **Fixed** Duplicated ref function callback.

## [15.25.1] - 2023-10-03

### @semcore/radio

- **Fixed** Radio in invalid state was missing red outline.

### @semcore/switch

- **Fixed** Incorrect animation on mouse right button click.

### @semcore/utils

- **Fixed** After getting disabled components were not loosing focus visual state.

## [15.25.0] - 2023-10-02

### @semcore/base-trigger

- **Fixed** Empty FilterTrigger now gets role `button` during empty state instead of `group`.

### @semcore/checkbox

- **Added** simplified use: `<Checkbox />`.
- **Added** advanced use with new sub-components `<Checkbox.Value.Control />` and `<Checkbox.Value.CheckMark />`
- **Added** added warning about using `disabled` prop on `Checkbox.Value` with recommendation to use `disabled` prop on root `Checkbox` because it may cause SSR related issues.
- **Added** input tag now gets `aria-invalid` if `state` prop is `invalid`.

### @semcore/core

- **Changed** Improved core component typings flexibility

### @semcore/icon

- **Changed** `Redo` and `Undo` icons according to their actual design.
- **Fixed** Fixed bug with strange crop in icons if there are a lot of them on a page

### @semcore/radio

- **Added** simplified use: `<Radio />`.
- **Added** advanced use with new sub-components `<Radio.Value.Control />` and `<Radio.Value.RadioMark />`
- **Added** added warning about using `disabled` prop on `Radio.Value` with recommendation to use `disabled` prop on root `Radio` because it may cause SSR related issues.
- **Added** input tag now gets `aria-invalid` if `state` prop is `invalid`.

### @semcore/utils

- **Fixed** Extended internal mechanism of component wrapper props modifying.
- **Fixed** React invalid Hooks call caused by `useFocusLock` in some rare cases from it's nested hooks.

## [15.24.0] - 2023-09-21

### @semcore/data-table

- **Added** `font-variant-numeric` for table cells

## [15.23.1] - 2023-09-20

### @semcore/core

- **Fixed** Release doesn't contain any meaningful changes but contains inner dependencies fixes required by the previous release.

## [15.23.0] - 2023-09-20

### @semcore/d3-chart

- **Added** `index` to render function context type of `HoverLine` and `HoverRect`.
- **Added** `size`, `x` and `y` to render function context type of `XAxis.Ticks` and `YAxis.Ticks`.

### @semcore/date-picker

- **Fixed** Fixed types for `value` and `onChange` in DateRangePicker. Trigger.

### @semcore/product-head

- **Changed** Enforced `0` margins of `ProductHeader.Title`.

### @semcore/spin-container

- **Added** Added size in playground for SpinContainer

### @semcore/utils

- **Fixed** Reverse focus in modals (Fixed `useFocuseLock`. Call `safeMoveFocusInside` in `handleFocusIn` with correct second parameter (focusCameFrom instead of event.target))

## [15.22.0] - 2023-09-19

### @semcore/icon

- **Added** Added new `Plug` icon.

## [15.21.0] - 2023-09-15

### @semcore/typography

- **Added** `use` and `disabled` props to `Text` component.

## [15.20.1] - 2023-09-14

### @semcore/feature-popover

- **Fixed** Added missing `aria-live='polite'` attribute.

## [15.20.0] - 2023-09-13

### @semcore/format-text

- **Changed** Specified font for `code` and `pre` tags inside of `FormatText` component.

### @semcore/icon

- **Fixed** Fixed strange svg issue that was cutting the edge of the `Favorite` and `FavoriteFilled` icons.

### @semcore/typography

- **Added** `monospace` prop to `Text` component.

### @semcore/utils

- **Added** Added new design tokens for period comparison in DatePicker: `date-picker-cell-comparison-active`, `date-picker-cell-comparison-active-hover`, `border-date-picker-range-comparison`.
- **Changed** Changed colors of `--intergalactic-date-picker-cell-current` and `--intergalactic-date-picker-cell-current-invert` design tokens to make them more contrast against background.
- **Changed** Removed design tokens `--intergalactic-bg-tertiary-neutral` and `--intergalactic-brand-tertiary` that was added by mistake.

## [15.19.0] - 2023-09-13

### @semcore/date-picker

- **Fixed** Enforced input trigger line height to prevent visual break due to non `normal` line height on page.

### @semcore/i18n-unplugin

- **Changed** Added error throwing if bundled locales are excluded or not included.

## [15.18.0] - 2023-09-12

### @semcore/core

- **Fixed** Fixed `locale` propagation in complex components.

### @semcore/errors

- **Added** `titleTag` prop for specifying error widget tag (`h2` by default).

## [15.16.3] - 2023-09-08

### @semcore/utils

- **Fixed** Focus lock version merger was not respecting React version and was causing React#321 error.

## [15.16.2] - 2023-09-08

### @semcore/data-table

- **Fixed** Fixed initial columns rendering width when `wMax` or `wMin` props provided.

## [15.16.1] - 2023-09-08

### @semcore/date-picker

- **Fixed** Navigation arrow in calendar that were navigating to the next month/year was visually displayed as a navigation arrow to the previous month/year.

## [15.16.0] - 2023-09-05

### @semcore/icon

- **Added** Added new `Phone` icon.

### @semcore/select

- **Added** `InputSearch` advanced usage with `InputSearch.SearchIcon`, `InputSearch.Value` and `InputSearch.Clear` components.

### @semcore/typography

- **Added** `semibold` prop to `Text` component.

## [15.15.0] - 2023-09-05

### @semcore/core

- **Fixed** Functional component default props warnings from the nextjs.

### @semcore/d3-chart

- **Fixed** Fixed rendering zero segments pies in React<17.

### @semcore/drag-and-drop

- **Added** Added `customFocus` prop that allows keyboard users to use drag and drops without moving actual browser focus. Especially useful for comboboxes and selects that allows to reorder items.

### @semcore/dropdown-menu

- **Fixed** Both highlighted and selected menu items were not visually distinguishable from selected items.
- **Fixed** `highlightedIndex` prop was added to `DropdownMenu.Menu` context type.

## [15.14.0] - 2023-09-04

### @semcore/core

- **Changed** Core types compilation speed up.

## [15.13.0] - 2023-08-31

### @semcore/d3-chart

- **Fixed** Added `exports.types` field to fix types resolving.
- **Fixed** Removed deprecation notes from `ticks` props (it was added by mistake).
- **Added** Added `radius` prop on `Line.Dot` component.

## [15.12.0] - 2023-08-28

### @semcore/utils

- **Changed** Focus lock got focus war surrender mechanism to prevent page freeze if page contains older focus lock. In such case the error is logged into console.
- **Changed** Focus lock got improved focus control in multiple nested modals (or side-panels) when modals count is bigger then 2.
- **Changed** Focus lock uses only one version of it if multiple focus lock versions are present on same page.

## [15.11.1] - 2023-08-24

### @semcore/d3-chart

- **Fixed** Passing `x` and `y` props to `Donut.Label` component.

## [15.11.0] - 2023-08-24

### @semcore/ellipsis

- **Added** Ellipsis advanced usage with `Ellipsis.Content` and `Ellipsis.Popper` components.

### @semcore/tooltip

- **Added** Internal API for enforcing component advanced mode.

## [15.10.0] - 2023-08-24

### @semcore/input-mask

- **Fixed** Removed `pattern` prop that were not providing any helpful user experience enhancements but was causing unexpected HTML form validation errors.

### @semcore/modal

- **Changed** Enabled "single focus owner mode" to better handle nested modals focus lock.

### @semcore/progress-bar

- **Fixed** Progress bar animation wasn't working.

### @semcore/side-panel

- **Changed** Enabled "single focus owner mode" to better handle nested side panels focus lock.

### @semcore/utils

- **Fixed** Keyboard triggered focus was not properly detected for recently mounted components.
- **Added** Improved modals and side panels focus lock behavior by adding "single focus owner mode" to focus lock handler.

## [15.9.0] - 2023-08-23

### @semcore/scroll-area

- **Fixed** SSR rendering.

## [15.8.0] - 2023-08-23

### @semcore/button

- **Fixed** Fixed paddings for Button's text and addons.

### @semcore/carousel

- **Changed** Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

### @semcore/color-picker

- **Changed** Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

### @semcore/d3-chart

- **Changed** Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

### @semcore/date-picker

- **Changed** Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.
- **Fixed** Fixed token for hover state of the range cell ( `SCalendarUnit[selected]` ).

### @semcore/drag-and-drop

- **Changed** Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

### @semcore/feedback-form

- **Changed** Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

### @semcore/format-text

- **Changed** Disable forced lists counter reset if `start`, `reversed` or `type` attributes are set on corresponding `ol` or `ul` tags.

### @semcore/icon

- **Changed** Updated `Twitter` and `TwitterCarousel` icons, bye-bye birdie 😢

### @semcore/input

- **Fixed** Fixed padding for addons.
- **Changed** Enforced input wrapper to be non-focusable (primary for other components that use input wrapper).

### @semcore/input-tags

- **Changed** Improved visual state of focused tags container.

### @semcore/outside-click

- **Changed** Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

### @semcore/side-panel

- **Changed** Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

### @semcore/skeleton

- **Changed** Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

### @semcore/tag

- **Changed** Improved visual state of focusable tags.

### @semcore/utils

- **Changed** Moved default props value from deprecated `FCComponent.defaultProps` to function default arguments.

## [15.6.7] - 2023-08-23

### @semcore/date-picker

- **Fixed** MonthPicker default locale wasn't `en` and was based on the system locale.

### @semcore/pagination

- **Fixed** Base DOM element of `Pagination.TotalPages` component typings.

## [15.6.6] - 2023-08-21

### @semcore/core

- **Fixed** Component types edge case when two nested prop with same name from different components create conjunction instead of disjunction.

### @semcore/d3-chart

- **Changed** Donut chart now doesn't render `Donut.Pie` that represent 0 part of circle.

### @semcore/drag-and-drop

- **Fixed** Broken keyboard drag-and-drop handling.

## [15.6.5] - 2023-08-18

### @semcore/core

- **Added** Exported type `Intergalactic.DomProps` that may be helpful for typing component wrappers.

### @semcore/d3-chart

- **Added** `paddingAngle` prop for Donut chart.

### @semcore/data-table

- **Added** `data` prop for `DataTable.Cell` and `DataTable.Row` that allows more convenient typings than `DataTable.Cell<typeof data>`.
- **Fixed** Collapsing of table included in row of other table.

### @semcore/utils

- **Changed** Made `resolveColor` types generic.

## [15.6.4] - 2023-08-18

### @semcore/carousel

- **Changed** Removed `aria-hidden` from navigation buttons.
- **Changed** Added `aria-current` on the current slide.
- **Changed** Added i18n locales for `aria-label` of Next and Previous buttons.

## [15.6.3] - 2023-08-18

### @semcore/d3-chart

- **Added** Added special `interpolateValue` symbol that allows to interpolate points on line and area charts.

### @semcore/feature-popover

- **Fixed** `zIndex` passing.

### @semcore/neighbor-location

- **Fixed** Removed wrong `tag` component declaration in `NeighborLocationProps` type.

### @semcore/radio

- **Fixed** Removed wrong `tag` component declaration in `RadioGroupProps` type.
- **Fixed** Fixed vertical direction of radio group (due to `typo` it was horizontal by default).

## [15.6.2] - 2023-08-17

### @semcore/input-tags

- **Fixed** Fixed aria roles issues.

### @semcore/scroll-area

- **Changed** Focus ring is now provided by overflowing pseudo element.

### @semcore/tag

- **Changed** Remove tag button aria-label now refers both to the tag and remove button itself.

## [15.6.1] - 2023-08-16

### @semcore/core

- **Changed** Internal typings update that fixes edge cases of props nesting.

### @semcore/flex-box

- **Changed** Deprecated `IFlexProps`.

### @semcore/utils

- **Fixed** Fixed colors of `--intergalactic-table-td-cell-hover` and `--intergalactic-table-td-cell-active` design tokens to a lighter ones.

## [15.6.0] - 2023-08-11

### @semcore/textarea

- **Fixed** Line height of textarea of `l` size changed from `lh-400` to `lh-300`.

## [15.4.7] - 2023-08-10

### @semcore/select

- **Fixed** Default options DOM ids where not synced with aria-activedescendant value.

## [15.4.0] - 2023-08-09

### @semcore/d3-chart

- **Changed** Updated d3 dependencies to resolve peerDependencies mismatch.

## [15.3.3] - 2023-08-08

### @semcore/i18n-unplugin

- **Changed** Updated `@semcore/core` peer dependency from major 1 to major 2.

## [15.3.1] - 2023-08-08

### @semcore/d3-chart

- **Changed** Added `exports` fields for better nextjs support.

## [15.3.0] - 2023-08-07

### @semcore/utils

- **Fixed** Fixed core invalid peer dependencies warning.

## [15.2.4] - 2023-08-04

### @semcore/ellipsis

- **Fixed** Component build output was corrupted after the previous change.

## [15.2.3] - 2023-08-02

### @semcore/ellipsis

- **Fixed** Passing jsx element to tooltip inherited `title` prop was causing setting DOM attribute `title` to `[object Object]`.

## [15.2.2] - 2023-08-02

### @semcore/ellipsis

- **Fixed** Added missing `EllipsisProps` export.

## [15.2.1] - 2023-08-01

### @semcore/data-table

- **Fixed** Using special characters and spaces in the data keys were braking columns width.

## [15.2.0] - 2023-08-01

### @semcore/core

- **Change** Supported `tag={React.Fragment}` for all root components.

### @semcore/date-picker

- **Fixed** Different calendar cells color for selected and highlighted states.

### @semcore/flex-box

- **Change** Supported `tag={React.Fragment}` for all components based on `Flex` or `Box`.

### @semcore/icon

- **Added** Added new `GoogleGenerativeAI` icon.

## [15.1.1] - 2023-07-31

### @semcore/d3-chart

- **Fixed** Donut chart hover animation after chart resizing.

## [15.1.0] - 2023-07-27

### Global

- **Changed** Use `event.key` instead of `event.code` for better support of non QWERTY keyboard layouts.

## [15.0.3] - 2023-07-24

### @semcore/base-trigger

- **Fixed** `BaseTrigger` props strictness.

### @semcore/button

- **Fixed** `Button` props strictness.

### @semcore/d3-chart

- **Fixed** Broken tooltip styles.

### @semcore/date-picker

- **Fixed** `SingleDateInput` props strictness.

### @semcore/input

- **Fixed** `Input` and `Input.Value` props strictness.

### @semcore/input-mask

- **Fixed** `InputMask` props strictness.

### @semcore/input-number

- **Fixed** `InputNumber` props strictness.

### @semcore/neighbor-location

- **Fixed** `NeighborLocation` props strictness.

### @semcore/notice-bubble

- **Fixed** Notice bubble manager methods strictness.

### @semcore/pills

- **Fixed** `Pills` props strictness.

### @semcore/switch

- **Fixed** `Switch` props strictness.

### @semcore/tab-line

- **Fixed** `TabLine` props strictness.

## [15.0.2] - 2023-07-18

### @semcore/data-table

- **Fixed** Fixed `disabledScroll` visual behavior.

## [15.0.1] - 2023-07-18

### @semcore/d3-chart

- **Fix** Removed ResizeObserver initiating during SSR.

### @semcore/data-table

- **Fix** Removed ResizeObserver initiating during SSR.

### @semcore/ellipsis

- **Fix** Removed ResizeObserver initiating during SSR.

### @semcore/pills

- **Fix** `PillsProps` wasn't including `BoxProps`.

### @semcore/popper

- **Fix** Removed ResizeObserver initiating during SSR.

### @semcore/textarea

- **Changed** Enabled textarea resize observing even if no `maxRows` prop provided.

### @semcore/tooltip

- **Change** Removed ScreenReaderOnly block for tooltips with `interaction=hover`.

## [15.0.0] - 2023-07-17

### Global

- **Break** Strict, backward incompatible typings.

### @semcore/core

- **Break** Strict typings.
- **Changed** Internal API for exposing component destructuring children.

### @semcore/d3-chart

- **Break** Strict, backward incompatible typings.
- **Changed** Deprecated `import { Tooltip } from '@semcore/ui/d3-chart` in favor of better typed Tooltips.
- **Changed** On type level made `name` property of `Donut.Pie` obligatory.
- **Changed** On type level made `name` property of `Venn.Circle` obligatory.
- **Added** Typed `HoverLine.Tooltip` , `HoverRect.Tooltip` , `Radar.Tooltip` , `Bubble.Tooltip` , `Donut.Tooltip` , `ScatterPlot.Tooltip` and `Venn.Tooltip` .

### @semcore/date-picker

- **BREAK** `DatePicker.Trigger` now represents input trigger (previously available as `DatePicker.InputTrigger`). Old and deprecated trigger still available as `.ButtonTrigger`.

### @semcore/flags

- **Break** Removed unused flags without ISO code.

### @semcore/icon

- **BREAK** Removed all icons from `@semcore/icon/lib/*` path.
- **BREAK** Removed `Stoller` icon.
- **BREAK** Removed `YoutubeAlt` icon.
- **BREAK** Removed `YoutubeRed` icon.
- **BREAK** Removed `FeauturedImage` icon.
- **BREAK** Removed `FeauturedVideo` icon.
- **Added** Added `Diners` pay icon.

### @semcore/popper

- **Break** Removed previously deprecated props `positionFixed`, `eventsDisabled`, `boundary`, `displayEvents`, `displayTimeout`, `popperZIndex`.

### @semcore/radio

- **BREAK** `RadioGroup` now wraps it's content into `Flex` container (previously it was wrapping content into `React.Fragment` by default).

### @semcore/skeleton

- **BREAK** Changed all skeleton for chart from svg to HTMLDivElement with styled background.
- **BREAK** Renamed `PieChartSkeleton` to `DonutChartSkeleton`.

## [14.11.0] - 2023-07-14

### @semcore/select

- **Fixed** `InputSearch` clear button keyboard support.

## [14.10.0] - 2023-07-04

### @semcore/textarea

- **Changed** Textarea `minRows` now works without `maxRows`.

## [14.9.0] - 2023-06-29

### @semcore/data-table

- **Added** Added background for active state for `Row`.

### @semcore/utils

- **Fixed** `usePreventScroll` was causing 150px right padding.

## [14.8.0] - 2023-06-29

### @semcore/d3-chart

- **Fixed** Fixed animation on hover when moving mouse quickly on border of `Donut` chart.

### @semcore/flags

- **Fixed** Fixed SSR, `window` access changed to `globalThis`.

### @semcore/icon

- **Added** Added new `GoogleSheets` and `GoogleSlides` icons.
- **Fixed** Removed duplication custom CSS class.

## [14.7.0] - 2023-06-23

### @semcore/base-trigger

- **Added** `FilterTrigger` focus returning after the clear effect.

### @semcore/date-picker

- **Fixed** React warning about passing `null` to the input element.

### @semcore/select

- **Fixed** Providing explicit `size={undefined}` to `Select` with `InputSearch` was causing breaking of page rendering.
- **Changed** Improved focus handling with `FilterTrigger`.

### @semcore/utils

- **Added** Exposed internal util for setting focus on top focusable child.

## [14.6.0] - 2023-06-22

### @semcore/input

- **Changed** Input now catches focus after keyboard events happened inside of the input container if no other element on page has focus.

### @semcore/popper

- **Fixed** Keyboard focused poppers were not intractable with mouse.

### @semcore/time-picker

- **Added** Swedish (`sv`) locale support.

## [14.5.0] - 2023-06-19

### @semcore/inline-input

- **Fixed** `onBlurBehavior` specified callback was unexpectedly being called when page had non-zero scroll.

### @semcore/scroll-area

- **Changed** Added `tabIndex` by default even if ScrollArea is used without explicit `ScrollArea.Container`.

## [14.4.0] - 2023-06-15

### @semcore/data-table

- **Changed** Moved `role="rowgroup"` on focusable scroll areas to match automatic A11Y checks.

### @semcore/scroll-area

- **Fixed** In some cases ScrollAria might break the page rendering.

## [14.3.0] - 2023-06-14

### @semcore/base-trigger

- **Fixed** Transferring style for trigger active state from FilterTrigger/LinkTrigger to BaseTrigger.
- **Changed** Removed unused style in FilterTrigger.

### @semcore/data-table

- **Fixed** Grouped rows aria roles.

### @semcore/scroll-area

- **Fixed** Fixed setting aria attribute on initial render.

### @semcore/select

- **Fixed** Transferring style for trigger active state to `@semcore/base-trigger`.

### @semcore/utils

- **Fixed** AutoFocus in the animated popovers might be causing instant scroll to the page top.

## [14.2.0] - 2023-06-12

### Global

- **Added** Swedish (`sv`) locale support.

### @semcore/base-trigger

- **Added** Swedish (`sv`) locale support.

### @semcore/breadcrumbs

- **Added** Swedish (`sv`) locale support.

### @semcore/color-picker

- **Added** Swedish (`sv`) locale support.

### @semcore/d3-chart

- **Added** Swedish (`sv`) locale support.

### @semcore/drag-and-drop

- **Added** Swedish (`sv`) locale support.

### @semcore/dropdown

- **Added** Swedish (`sv`) locale support.

### @semcore/dropdown-menu

- **Added** Swedish (`sv`) locale support.

### @semcore/errors

- **Added** Swedish (`sv`) locale support.

### @semcore/feature-popover

- **Added** Swedish (`sv`) locale support.

### @semcore/fullscreen-modal

- **Added** Swedish (`sv`) locale support.

### @semcore/inline-edit

- **Added** Swedish (`sv`) locale support.

### @semcore/inline-input

- **Added** Swedish (`sv`) locale support.

### @semcore/input-number

- **Added** Swedish (`sv`) locale support.

### @semcore/modal

- **Added** Swedish (`sv`) locale support.

### @semcore/notice

- **Added** Swedish (`sv`) locale support.

### @semcore/notice-bubble

- **Added** Swedish (`sv`) locale support.

### @semcore/notice-global

- **Added** Swedish (`sv`) locale support.

### @semcore/pagination

- **Added** Swedish (`sv`) locale support.

### @semcore/select

- **Added** Swedish (`sv`) locale support.

### @semcore/tag

- **Added** Swedish (`sv`) locale support.

### @semcore/time-picker

- **Added** Swedish (`sv`) locale support.
- **Added** Swedish (`sv`) locale support.

### @semcore/widget-empty

- **Added** Swedish (`sv`) locale support.

### @semcore/wizard

- **Added** Swedish (`sv`) locale support.

## [14.1.1] - 2023-06-12

### @semcore/base-trigger

- **Fixed** Disabled FilterTrigger inner parts animations for proper container animation.
- **Added** FilterTrigger `aria-labelledby` reference from the "Clear" button to make screen reader users easier understand what the button is related to.

### @semcore/utils

- **Fixed** Animations in complex components (for example `FilterTrigger`) might not be finished.

## [14.1.0] - 2023-06-09

### @semcore/base-trigger

- **Fixed** Passing props to FilterTrigger inner select.

### @semcore/icon

- **Added** Added new `SecurityNo` icon.

### @semcore/utils

- **Fixed** Fixed defaults event handlers calling when same, non-function handler provided.

## [14.0.0] - 2023-06-09

### Global

- **Added** Polish (`pl`) locale support.

### @semcore/base-trigger

- **Added** Polish (`pl`) locale support.

### @semcore/breadcrumbs

- **Added** Polish (`pl`) locale support.

### @semcore/color-picker

- **Added** Polish (`pl`) locale support.

### @semcore/d3-chart

- **Added** Polish (`pl`) locale support.

### @semcore/date-picker

- **Added** Polish (`pl`) locale support.

### @semcore/drag-and-drop

- **Added** Polish (`pl`) locale support.

### @semcore/dropdown

- **Added** Polish (`pl`) locale support.

### @semcore/dropdown-menu

- **Added** Polish (`pl`) locale support.

### @semcore/errors

- **Added** Polish (`pl`) locale support.

### @semcore/feature-popover

- **Added** Polish (`pl`) locale support.

### @semcore/fullscreen-modal

- **Added** Polish (`pl`) locale support.

### @semcore/illustration

- **Fixed** Excluded unwanted development dependencies from package dependencies.

### @semcore/inline-edit

- **Added** Polish (`pl`) locale support.

### @semcore/inline-input

- **Added** Polish (`pl`) locale support.

### @semcore/input-number

- **Added** Polish (`pl`) locale support.

### @semcore/modal

- **Added** Polish (`pl`) locale support.

### @semcore/notice

- **Added** Polish (`pl`) locale support.

### @semcore/notice-bubble

- **Added** Polish (`pl`) locale support.

### @semcore/notice-global

- **Added** Polish (`pl`) locale support.

### @semcore/pagination

- **Added** Polish (`pl`) locale support.

### @semcore/select

- **Added** Polish (`pl`) locale support.

### @semcore/tag

- **Added** Polish (`pl`) locale support.

### @semcore/time-picker

- **Added** Polish (`pl`) locale support.

### @semcore/widget-empty

- **Added** Polish (`pl`) locale support.

### @semcore/wizard

- **Added** Polish (`pl`) locale support.

## [13.33.0] - 2023-06-07

### @semcore/animation

- **Fixed** Fixed unmount error of `<Scale />` and `<Popper />` integration.

### @semcore/base-trigger

- **Changed** FilterTrigger background changed from gray to white.

### @semcore/date-picker

- **Fixed** Fixed browser focus cursor position after picking date with mouse.

### @semcore/dropdown-menu

- **Fixed** Improved `<Popper />` integration.
- **Fixed** Fixed `aria-activedescendant` value.
- **Fixed** Fixed double focus inside of popper.

### @semcore/input

- **Changed** Descend combobox related aria attributes from input wrapper to the input itself.

### @semcore/popper

- **Fixed** Fixed corner case of focus return with `interaction=focus`.
- **Fixed** Added `disableEnforceFocus` API prop.
- **Changed** Updating `strategy`, `placement`, `offset`, `preventOverflow`, `arrow`, `flip`, `computeStyles`, `eventListeners` or `onFirstUpdate` props now triggers popper positioning update.

### @semcore/scroll-area

- **Added** Allowed to set scroll container tab index by setting it on scroll area root element.

### @semcore/select

- **Fixed** Fixed browser focus cursor position after selecting value in non multiple choice `<Select />`.
- **Added** Added `aria-owns` attribute for trigger that refers to the corresponding popper.

### @semcore/utils

- **Fixed** Fixed color SSR hydration.

## [13.32.0] - 2023-06-06

### @semcore/base-trigger

- **Changed** Blue border of trigger in the active state.

### @semcore/radio

- **Fixed** Setting `tag` prop on `RadioGroup` was breaking component `onChange` handling.

### @semcore/side-panel

- **Fixed** Fixed `SidePanel` default text color.

### @semcore/tab-panel

- **Changed** Removed white bottom border under selected tab panels.

### @semcore/time-picker

- **Added** Focused text part highlight.

## [13.31.3] - 2023-06-06

### @semcore/radio

- **Fixed** Fixed `disabled` prop inheritance from `RadioGroup` to `Radio.Value`.

## [13.31.2] - 2023-06-02

### @semcore/animation

- **Fixed** `Collapse` with `overflowHidden={false}` was always `overflow: hidden` after closing and opening due to animation fill mode.

## [13.31.1] - 2023-06-01

### @semcore/inline-input

- **Fixed** In some cases `onBlurBehavior` effect was called simultaneously with explicitly called confirm or cancel effect.

## [13.31.0] - 2023-05-31

### @semcore/animation

- **Fixed** Fixed blinking on first render.

### @semcore/utils

- **Added** All focusable components get `autoFocus` prop via `keyboardFocusEnhance`.
- **Added** Added new `--keyboard-focus-invert` token for using with dark background.
- **Changed** Add lighten modifier to table cell tokens, to remove the opacity.

## [13.30.0] - 2023-05-25

### @semcore/core

- **Changed** Prop `locale` default value is provided for all Intergalactic components under this `I18nProvider`.

### @semcore/d3-chart

- **Changed** Improved support of `zh` and `ja` locales in vertical titles.

### @semcore/data-table

- **Changed** Improved `DataTable` typings, now props `sort`, `onSortChange`, `uniqueKey` types are automatically infered from `data` prop and children rendering row data might be better typed like `<DataTable.Cell<{}, typeof data> name="keyword">`.

### @semcore/date-picker

- **Fixed** Use en-dash symbol as range separator.

### @semcore/feedback-form

- **Fixed** Fixed error tooltip sizing.

### @semcore/illustration

- **Changed** Updated cat in `PageError` illustration.
- **Fixed** Part of illustrations were incorrectly displayed in Firefox.

### @semcore/inline-input

- **Fixed** In some rare `onConfirm` and `onCancel` race condition were occurring.

### @semcore/pills

- **Added** Added `behavior` prop for better accessibility in forms. Props takes value `tabs` and `radio`, `tabs` is a default value and correspond to the old component behavior.

### @semcore/utils

- **Fixed** Fixed error if token for localization is not defined.

## [13.29.0] - 2023-05-22

### @semcore/base-trigger

- **Changed** Updated border-color for invalid and valid states. Made them more contrast according to accessibility recommendations.
- **Changed** Updated styles for FilterTrigger, added styles for `hover` distinguished from `active` state.

### @semcore/button

- **Changed** Fixed token for text in button with `use="secondary"` and `theme="info"`.

### @semcore/checkbox

- **Changed** Updated border-color for invalid state. Made it more contrast according to accessibility recommendations. HEAD

### @semcore/dropdown-menu

- **Changed** Added visual cue to the `selected` DropdownMenu. Item.

### @semcore/input

- **Changed** Updated border-color for invalid and valid states. Made them more contrast according to accessibility recommendations.

### @semcore/pills

- **Changed** Updated token for `selected` Pill.

### @semcore/radio

- **Changed** Fixed token for background-color of the checked Checkbox.

### @semcore/utils

- **Changed** Updated reference for `--text-placeholder` token from `--gray-300` to `--gray-400`, to add more contrast to all placeholder texts in all components.

## [13.28.0] - 2023-05-22

### @semcore/input-number

- **Changed** Prevent page scrolling while incrementing or decrementing input value with mouse wheel.

### @semcore/modal

- **Added** Set default color of modals for better support of dark themes.

### @semcore/popper

- **Added** Set default color of popper for better support of dark themes.

## [13.27.4] - 2023-05-15

### @semcore/d3-chart

- **Fixed** Fixed radial tree icons displaying.

### @semcore/inline-input

- **Fixed** Pressing `Escape` or `Enter` might trigger both `onConfirm` and `onCancel`.

## [13.27.3] - 2023-05-12

### @semcore/feedback-form

- **Fixed** Fixed empty tooltip content while fading out.

### @semcore/pagination

- **Changed** Improved next and prev buttons aria labels.

### @semcore/utils

- **Fixed** Fixed `i18n` interpolation of falsable values.

## [13.27.2] - 2023-05-10

### @semcore/divider

- **Changed** Role `separator` and `aria-orientation` were added for better accessibility.

### @semcore/portal

- **Fixed** Fixed SSR when `ignorePortalsStacking` is turned on.

### @semcore/tooltip

- **Fixed** Screen reader tooltip content updates correctly on change
- **Changed** Changed content layout for screen reader. Now it's in `Tooltip.Popper`

### @semcore/utils

- **Fixed** Made automatic focus return more friendly for modals and side panels.

## [13.27.1] - 2023-05-04

### @semcore/badge

- **Changed** Made default `<Badge />` background more contrast.

### @semcore/carousel

- **Changed** Made `<Carousel />` arrows color more contrast.

### @semcore/drag-and-drop

- **Changed** Made draggable elements dragging pattern more contrast.

### @semcore/pills

- **Added** Allowed pills focus navigation with left and right keyboard arrows.

### @semcore/skeleton

- **Changed** Hid skeleton for screen readers.

### @semcore/tab-line

- **Fixed** Fixed uncontrolled `<TabLine />` animation.

## [13.27.0] - 2023-05-04

### @semcore/popper

- **Fixed** Using `ignorePortalsStacking` on top-level poppers was causing application crash.

### @semcore/radio

- **Added** Added the ability to set tag for `RadioGroup`.

### @semcore/scroll-area

- **Fixed** `<ScrollArea.Bar />` component might break app in some rare use cases.

## [13.26.0] - 2023-05-03

### @semcore/animation

- **Changed** During SSR all `useLayoutEffect` are called as `useEffect` to resolve React SSR warnings.

### @semcore/counter

- **Changed** During SSR all `useLayoutEffect` are called as `useEffect` to resolve React SSR warnings.

### @semcore/drag-and-drop

- **Changed** During SSR all `useLayoutEffect` are called as `useEffect` to resolve React SSR warnings.

### @semcore/ellipsis

- **Changed** During SSR all `useLayoutEffect` are called as `useEffect` to resolve React SSR warnings.

### @semcore/scroll-area

- **Changed** Added required `role` and `aria` attributes for better screen readers support.
- **Changed** Scroll area container are now focusable by keyboard.

### @semcore/utils

- **Changed** During SSR all `useLayoutEffect` are called as `useEffect` to resolve React SSR warnings.

## [13.25.2] - 2023-05-02

### @semcore/animation

- **Fixed** Fixed collapse animations blinking.

### @semcore/carousel

- **Fixed** Fixed image display when specifying an index other than 0.

## [13.25.1] - 2023-04-28

### @semcore/carousel

- **Fixed** Fixed warnings in development mode.

### @semcore/fullscreen-modal

- **Fixed** Added `aria-label` for the close icon.

### @semcore/grid

- **Fixed** Fixed warnings in development mode.

### @semcore/input

- **Fixed** Moved paddings from container to `<Input.Value />` and `<Input.Addon />` to fix addons in inputs of large size.
- **Fixed** `<Input.Addon />` now automatically takes size of `<Input />`.
- **Fixed** Fixed right border duplication when last addon is build on top of `<Button />`.

## [13.25.0] - 2023-04-26

### @semcore/animation

- **Fixed** Fixed collapse animations (for example used in `<Accordion />`) in Safari.

### @semcore/data-table

- **Fixed** Fixed missing `key` warning.

### @semcore/date-picker

- **Changed** Improved date picker rendering performance.

### @semcore/typography

- **Added** Added `uppercase`, `lowercase`, `capitalize` text transformation props.

## [13.24.0] - 2023-04-24

### @semcore/date-picker

- **Fixed** Fixed issue with custom styles when using `shadow-loader` plugin.

### @semcore/modal

- **Added** Added `disablePreventScroll` prop.

### @semcore/side-panel

- **Added** Added `disablePreventScroll` prop.

### @semcore/utils

- **Fixed** Fixed `usePreventScroll` (used in `<Modal />` and `<ScrollBar />`) might totally block document body scroll with async components appearing and fading.

## [13.23.0] - 2023-04-19

### @semcore/color-picker

- **Fixed** Added `aria-hidden="true"` for input control because they are auxiliary.

### @semcore/d3-chart

- **Fixed** Fixed calculating height of `StackBar` and `HorizontalBar` components.

### @semcore/fullscreen-modal

- **Changed** Default title tag switched from `h4` to `h2` without changing visual representation.
- **Fixed** Fixed ability to control from keyboard for `Close` and `Back`.

### @semcore/inline-edit

- **Fixed** Improvements for A11Y. Added more correct label. Added role attribute. Return focus on cancel or confirm.

### @semcore/inline-input

- **Fixed** Improvements for A11Y. Hidden controls because they are accessible via the keyboard.

### @semcore/input

- **Changed** Fixed outline styles so that they work even if the `Value` is wrapped in other elements.

### @semcore/input-mask

- **Changed** Remove `aria-invalid` because you can't enter the wrong value.
- **Changed** Added hint for screen reader.
- **Changed** Controls are now `display:none` rather than `visibility:hidden`, this gives more space for placeholder.

### @semcore/link

- **Fixed** Fixed visual keyboard focus highlight of inline links.

### @semcore/popper

- **Fixed** `interaction=hover` poppers now might be triggered by keyboard focus (but not mouse focus).

### @semcore/product-head

- **Changed** Changed `tag` of `Title` from `div` to `h1` for better accessibility.

### @semcore/select

- **Added** Added `aria-multiselectable` attribute to `Menu` component for better accessibility.
- **Added** Return focus to trigger when option is selected.

### @semcore/spin

- **Added** Added `aria-hidden` attribute for better accessibility.

### @semcore/time-picker

- **Added** Added ARIA attributes for better accessibility.

### @semcore/utils

- **Fixed** Fixed behavior when returning focus. Now focus return does not work if user used the mouse.
- **Change** Added `id` propertie for `ScreenReaderOnly` component.
- **Fixed** Keyboard focus highlight wasn't working until keyboard focuses any focusable element second time.
- **Fixed** Delayed focus return in the macrotask to prevent focus return trigger event passing to to the return focus target.

### @semcore/wizard

- **Changed** Title got semantic `h2` tag.
- **Fixed** Added screen reader only hint about completed steps.

## [13.22.2] - 2023-04-11

### @semcore/button

- **Fixed** Removed `role=button` from native button.

### @semcore/input-tags

- **Fixed** Non-interactive container are not focusable by keyboard now.

### @semcore/pagination

- **Fixed** Fixed "confirm" icon keyboard navigation.

### @semcore/tab-line

- **Fixed** Fixed `aria-posinset` attribute value generation.

### @semcore/tab-panel

- **Fixed** Fixed `aria-posinset` attribute value generation.

### @semcore/tag

- **Fixed** Non-interactive tags are not focusable by keyboard now.

### @semcore/tooltip

- **Fixed** Turn `aria-haspopup` to `false` for Tooltip with `hover=interaction`.

## [13.22.1] - 2023-04-11

### @semcore/feedback-form

- **Changed** Patched `final-form` to meet `react-final-form` peer dependency.

## [13.22.0] - 2023-04-11

### @semcore/data-table

- **Changed** Changed the presentation of the sort icon. Now it always runs into the text.

### @semcore/ellipsis

- **Changed** Added React 18 to the peer dependencies.

### @semcore/feedback-form

- **Changed** Patched `react-final-form` to the latest version.

### @semcore/select

- **Added** Return focus to trigger when option is selected.

## [13.21.0] - 2023-04-03

### @semcore/animation

- **Fixed** Nested animation might take initial keyframe from animated parent component in some cases.

### @semcore/carousel

- **Fixed** Fixed carousel HTML roles.

### @semcore/checkbox

- **Fixed** Fixed `aria-checked` attribute values.

### @semcore/drag-and-drop

- **Fixed** Fixed screen reader annotation of visually untitled items.

### @semcore/popper

- **Changed** Moved screen reader hint from `aria-label` attribute to `aria-live="polite"` alert block.
- **Changed** Improved keyboard navigation on exit from focus-triggered popovers.

### @semcore/tooltip

- **Changed** Tooltip with `hover` `interaction` content is duplicated into screen-reader-only block.

## [13.20.5] - 2023-03-31

### @semcore/d3-chart

- **Fixed** Fixed calculating width of `HorizontalBar` component.
- **Fixed** Fixed display `Line.Null`.
- **Fixed** Fixed adding custom styles for `Radar` chart.

### @semcore/input-tags

- **Fxed** Fixed scrolling when paste and enter items.

## [13.20.4] - 2023-03-30

### @semcore/input-tags

- **Added** Added checking if the input `ref` has `scrollIntoView` method.

## [13.20.3] - 2023-03-30

### @semcore/input-tags

- **Fixed** Fixed checking if the input `ref` is exists.

## [13.20.2] - 2023-03-29

### @semcore/d3-chart

- **Fixed** Fixed calculating height of `Bar` component.

## [13.20.1] - 2023-03-29

### @semcore/date-picker

- **Added** Added default color (`--intergalactic-text-primary`) to the component.

### @semcore/dropdown

- **Added** Added default color (`--intergalactic-text-primary`) to the component.

### @semcore/dropdown-menu

- **Added** Added default color (`--intergalactic-text-primary`) to the component.

### @semcore/input-mask

- **Changed** Changed color in default and focused states as in `Figma`.

### @semcore/notice

- **Added** Added default color (`--intergalactic-text-primary`) to the component.

### @semcore/pagination

- **Added** Added design tokens to `TotalPages` component.

### @semcore/radio

- **Added** Added default color (`--intergalactic-text-primary`) to the component.

### @semcore/switch

- **Fixed** Fixed that switch with single label was turning label into secondary text color.

### @semcore/time-picker

- **Added** Added default color (`--intergalactic-text-primary`) to `Separator` component.

### @semcore/tooltip

- **Fixed** Fixed tooltip border color for default theme.

## [13.20.0] - 2023-03-28

### @semcore/animation

- **Added** Animation context that allows children components react to parent animation execution.

### @semcore/portal

- **Added** Supported ignoring parent portals nesting via `ignorePortalsStacking`.

### @semcore/utils

- **Added** Small internal util for context consuming in class-based components.

## [13.19.1] - 2023-03-28

### @semcore/d3-chart

- **Fixed** Added correct display when there is no data in A11Y table.

### @semcore/feedback-form

- **Fixed** Added A11Y error binding to field.

### @semcore/utils

- **Fixed** Utils package was breaking building via webpack and vite.

## [13.19.0] - 2023-03-24

### @semcore/animation

- **Added** Added `pointer-events` properties to scale group `keyframes` to avoid problems with overlapping elements and changing the cursor.

### @semcore/dot

- **Fixed** Fixed local themes on dot.

### @semcore/modal

- **Fixed** Fixed local themes in modals.

### @semcore/notice-bubble

- **Fixed** Fixed local themes in notice bubbles.

### @semcore/popper

- **Fixed** Fixed local themes in poppers.

### @semcore/portal

- **Removed** Non-working portalled local theme reapplying.

### @semcore/side-panel

- **Fixed** Fixed local themes in side panels.

### @semcore/utils

- **Added** Supported portalled local theme reapplying in class-based components.
- **Removed** Removed `Status` group in semantic tokens.
- **Changed** Moved the gray-white token in front of the gray-50, slightly tweaked the order.

## [13.18.0] - 2023-03-23

### @semcore/accordion

- **Fixed** Toggles attributes `aria-expanded` and `aria-controls` were not applied when accordion section was closed.

### @semcore/badge

- **Fixed** Made Badge visible for screen readers again.

### @semcore/card

- **Fixed** Made `<Card.Title />` `hint` available for screen readers.

### @semcore/d3-chart

- **Added** Added `additionalFields` in `a11yAltTextConfig` for extra text description to the data when using a screen reader

### @semcore/dropdown

- **Fixed** `aria-controls` and `aria-expanded` HTML attributes wasn't applied on closed dropdown.

### @semcore/dropdown-menu

- **Added** Added `z-index: 0` to `DropdownMenu.List` so that it doesn't overlap the focus border of neighboring elements.
- **Fixed** `aria-controls` and `aria-expanded` HTML attributes wasn't applied on closed dropdown.
- **Fixed** Navigating options with keyboard now doesn't trigger browser focus.
- **Fixed** `aria-activedescendant` now is properly updated on keyboard navigation.

### @semcore/feature-popover

- **Fixed** Add tabIndex for Icon close.

### @semcore/feedback-form

- **Added** Added properties `backgrouund` and `theme` responsible for spinner theme.

### @semcore/select

- **Fixed** `aria-controls` and `aria-expanded` HTML attributes wasn't applied on closed dropdown.
- **Fixed** `aria-activedescendant` was applied to selected option but not on focused one.
- **Fixed** Option keys are now based on option value.
- **Fixed** Removed unexpected tabIndex=-1.

### @semcore/utils

- **Added** Added internal util `ScreenReaderOnly` to declaratively put screen reader only text in the components.

## [13.17.2] - 2023-03-22

### @semcore/notice-bubble

- **Fixed** Default export typings wasn't corresponding to the runtime one.
- **Changed** Added `noticeBubbleDefaultManager` export that is equal to the default export.
- **Changed** Deprecated default export. `noticeBubbleDefaultManager` is recommended as a drop-in replacement.

### @semcore/utils

- **Fixed** Focus locked tab navigation might cause scrolling to the end or to the start of the page.

## [13.17.1] - 2023-03-21

### @semcore/d3-chart

- **Fixed** Fixed `Radar` chart with negative rotation hover handling.

### @semcore/input-tags

- **Fixed** Fixed alignment cursor when there are no tags.

## [13.17.0] - 2023-03-21

### @semcore/icon

- **Added** Added `GitHubInvert` icon.

### @semcore/input-tags

- **Fixed** Fixed tag display when crossing the border during scroll.
- **Fixed** Fixed tag alignment when set minimum height.

### @semcore/widget-empty

- **Changed** Updated `Error` view texts in all languages.
- **Changed** Updated `NoData` view texts in all languages.

## [13.16.0] - 2023-03-16

### @semcore/core

- **Changed** Changed logic of merging component styles and context styles due to losing context styles before.

## [13.15.0] - 2023-03-16

### @semcore/d3-chart

- **Added** Add `angleOffset` parameter to `Radar` chart.

### @semcore/errors

- **Changed** Changed Title's font-weight from `bold` to `semi-bold`.

## [13.14.1] - 2023-03-16

### @semcore/feedback-form

- **Fixed** Fixed padding for the success state of the feedback form.

### @semcore/utils

- **Fixed** Fixed focus lock might cause infinite focus war when multiple focus locks exist on same page.

## [13.14.0] - 2023-03-15

### @semcore/d3-chart

- **Changed** Much improved A11Y summary generation for `Radar` chart.

### @semcore/date-picker

- **Fixed** Fixed color of selected period.

### @semcore/modal

- **Fixed** Fixed focus locking and returning.

### @semcore/notice-bubble

- **Added** Properties to add icons to notices.
- **Added** `NoticeBubbleManager` method typings.
- **Added** Documentation examples.
- **Fixed** Disappear animation of stacked notices.
- **Fixed** Warning notices were not removable.
- **Fixed** Default links color.
- **Changed** Deprecated adding notices by `NoticeBubble` and `NoticeBubbleWarning` without `NoticeBubbleManager`.
- **Fixed** Fixed typings of exported `NoticeBubbleManager`.

### @semcore/popper

- **Fixed** Fixed focus locking and returning.

### @semcore/side-panel

- **Fixed** Fixed focus locking and returning.

### @semcore/utils

- **Added** Added `lib/use/useFocusLock` util to control focus lock in popup components (like `Popper`-based, `Modal` and `Sidebar`).

## [13.13.1] - 2023-03-10

### @semcore/tooltip

- **Fixed** Fixed tooltip borders color.

## [13.13.0] - 2023-03-09

### @semcore/d3-chart

- **Added** Added footer in d3 Tooltip.
- **Fixed** Added backward compatibility with react 16.9.

### @semcore/slider

- **Fixed** Fixed non-enumerable slider with provided minimal value.
- **Fixed** Fixed component typings.

## [13.12.0] - 2023-03-06

### @semcore/d3-chart

- **Added** Added a new chart type `Radar`.

### @semcore/dropdown

- **Fixed** Fixed the ability to move text to the next line with the Enter key in `Textarea`.

### @semcore/dropdown-menu

- **Fixed** Fixed the ability to move text to the next line with the Enter key in `Textarea`.

### @semcore/select

- **Fixed** Fixed automatic scrolling to selected option on popper open wasn't working.
- **Added** Added prop `scrollToSelected` to control automatic scroll to selected option on popper open.

## [13.11.2] - 2023-03-03

### @semcore/d3-chart

- **Fixed** Fixed summary generation was broken after i18n enhancement release.

### @semcore/feature-popover

- **Fixed** Fixed `animationsDisabled` prop passing.

### @semcore/flags

- **Fixed** European Union flag with 2x size was fixed again and never again : D.
- **Fixed** European Union flag with 2x size was fixed.

### @semcore/icon

- **Removed** Removed automatic setting of `aria-hidden` to `true`.

### @semcore/modal

- **Fixed** Fixed `animationsDisabled` prop passing.

### @semcore/popper

- **Fixed** Fixed `animationsDisabled` prop passing.

### @semcore/side-panel

- **Fixed** Fixed `animationsDisabled` prop passing.

## [13.11.1] - 2023-03-01

### @semcore/d3-chart

- **Fixed** Fixed summary generation was broken after i18n enhancement release.

## [13.11.0] - 2023-03-01

### @semcore/flags

- **Added** New European Union flag has been added to the set.

### @semcore/icon

- **Fixed** Fixed DOM attributes `aria-hidden` and `role` were not overridable.

### @semcore/tab-line

- **Fixed** Fixed underline width glitching by rebuilding internal animation mechanism.

## [13.10.0] - 2023-02-28

### @semcore/animation

- **Fixed** Fixed `ISlideProps` interface structure.

### @semcore/icon

- **Fixed** Fixed path for `Confluence`, `GoogleCloud`, `Hubspot`, `JavaScript`, `LookerStudio` icons.

## [13.9.1] - 2023-02-22

### @semcore/popper

- **Fixed** Fixed popper autofocus wasn't working if popper contains any focusable elements.

## [13.9.0] - 2023-02-21

### @semcore/accordion

- **Changed** Animation duration now might be controlled with design tokens.

### @semcore/animation

- **Added** Added prop `animationsDisabled` to disable components' animation.
- **Added** Added prop `timingFunction` to control animation easing.
- **Added** Added `<Scale />` and `<Slide />` animation components.

### @semcore/base-trigger

- **Added** Added triggers width animation triggered by change of `value` prop.

### @semcore/checkbox

- **Changed** Animation duration now might be controlled with design tokens.

### @semcore/counter

- **Added** Added `<AnimatedNumber />` exported component.

### @semcore/d3-chart

- **Fixed** Added check for the presence of DON at start of animation for `RadialTree`.

### @semcore/data-table

- **Fixed** Fixed empty table body with virtual scroll enabled displays unexpected "0".

### @semcore/i18n-unplugin

- **Fixed** Added error message for empty `bundleLocale` list in plugin options.

### @semcore/inline-edit

- **Changed** Animation duration now might be controlled with design tokens.

### @semcore/modal

- **Added** Added appear and disappear animation.

### @semcore/notice-bubble

- **Changed** Animation duration now might be controlled with design tokens.

### @semcore/notice-global

- **Changed** Animation duration now might be controlled with design tokens.

### @semcore/popper

- **Added** Added appear and disappear animation.

### @semcore/radio

- **Changed** Animation duration now might be controlled with design tokens.

### @semcore/side-panel

- **Changed** Animation duration now might be controlled with design tokens.

### @semcore/slider

- **Added** Added value change animation.

### @semcore/switch

- **Changed** Animation duration now might be controlled with design tokens.
- **Added** Little animation of switch active state.
- **Fixed** Fixed double click call.

### @semcore/tab-panel

- **Changed** Animation duration now might be controlled with design tokens.

### @semcore/utils

- **Fixed** In some cases `<ThemeProvider />` was breaking rendering process.
- **Added** Added semcore enhance to animate component dimensions on change of specific props.

## [13.8.1] - 2023-02-16

### @semcore/ellipsis

- **Fixed** Ellipsis wasn't working when tooltip was disabled.

### @semcore/switch

- **Fixed** Text on left and right sides of the Switch are using with "pointer" cursor when component is not disabled.

## [13.8.0] - 2023-02-16

### @semcore/ellipsis

- **Added** Supported passing tooltip props.

### @semcore/i18n-unplugin

- **Fixed** Fixed wrong intergalactic components filtering path.
- **Fixed** Fixed invalid syntax producing with multiple locales.

### @semcore/icon

- **Added** Added `JavaScript` icon.

## [13.7.0] - 2023-02-13

### @semcore/badge

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-badge-rounded`).

### @semcore/base-trigger

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

### @semcore/breadcrumbs

- **Fixed** Fixed hovered state color.

### @semcore/button

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

### @semcore/card

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-surface-rounded`).

### @semcore/carousel

- **Changed** Split rounding design tokens (`--intergalactic-rounded-medium` -> `--intergalactic-surface-rounded` and `--intergalactic-control-rounded`).

### @semcore/checkbox

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-addon-rounded`).

### @semcore/counter

- **Changed** Renamed rounding design token (`--intergalactic-rounded-large` -> `--intergalactic-counter-rounded`).

### @semcore/d3-chart

- **Fixed** Fixed display of `Bar` with height 0 - it is should not be rendered.
- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-popper-rounded`).

### @semcore/date-picker

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

### @semcore/divider

- **Fixed** Fixed inverted state colors.

### @semcore/dot

- **Fixed** Fixed `m` and `l` sizes rounding.

### @semcore/drag-and-drop

- **Changed** Renamed rounding design token (`--intergalactic-rounded-large` -> `--intergalactic-surface-rounded`).

### @semcore/dropdown

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-popper-rounded`).

### @semcore/dropdown-menu

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

### @semcore/feature-popover

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-popper-rounded`).

### @semcore/feedback-form

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-surface-rounded`).

### @semcore/icon

- **Changed** Renamed `YoutubeAlt` icon to `YoutubeColored`.
- **Changed** Renamed `YoutubeRed` icon to `YoutubeInvert`.

### @semcore/input

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

### @semcore/modal

- **Changed** Renamed rounding design token (`--intergalactic-rounded-large` -> `--intergalactic-modal-rounded`).

### @semcore/notice

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-surface-rounded`).

### @semcore/notice-bubble

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-popper-rounded`).

### @semcore/pills

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

### @semcore/progress-bar

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-progress-bar-rounded`).

### @semcore/scroll-area

- **Fixed** Fixed scroll bars rounding (`3px` -> `4px`).

### @semcore/select

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

### @semcore/slider

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-progress-bar-rounded`).

### @semcore/switch

- **Changed** Renamed rounding design token (`--intergalactic-rounded-extra-large` -> `--intergalactic-switch-rounded`).

### @semcore/tab-panel

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

### @semcore/tag

- **Changed** Renamed rounding design token (`--intergalactic-rounded-extra-large` -> `--intergalactic-tag-rounded`).

### @semcore/textarea

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

### @semcore/time-picker

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`).

### @semcore/tooltip

- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-popper-rounded`).

### @semcore/utils

- **Changed** Changed design tokens facebook color (`#3b5998` -> `#1877f2`).
- **Changed** Changed design tokens linkedIn color (`#1a7ab2` -> `#0a66c2`).
- **Changed** Changed design tokens twitter color (`#2bafeb` -> `#1d9bf0`).

### @semcore/wizard

- **Fixed** Fixed issue with scroll on small screen
- **Changed** Renamed rounding design token (`--intergalactic-rounded-medium` -> `--intergalactic-control-rounded`, `--intergalactic-rounded-large` -> `--intergalactic-modal-rounded`).

## [13.6.2] - 2023-02-07

### @semcore/carousel

- **Fixed** Fixed freezing when slide index is greater than number of slides.

### @semcore/d3-chart

- **Fixed** Fixed animation for `Donut`.
- **Changed** Changed minimum height in types for `Bar`.

### @semcore/data-table

- **Fixed** Fixed view of cells when using cell grouping and columns at the same time.

### @semcore/ellipsis

- **Fixed** Stopped showing tooltip if text is not truncated.

## [13.6.1] - 2023-01-26

### @semcore/d3-chart

- **Fixed** Fixed and changed minimum height of `Bar`.
- **Fixed** Fixed definition of users locale.

### @semcore/data-table

- **Fixed** Fix floating sort icon to right align.

## [13.6.0] - 2023-01-20

### @semcore/d3-chart

- **Fixed** Fixed animation in React strict mode for `RadialTree` and `Donut`.

### @semcore/icon

- **Added** Added `TwitterCarousel`, `TopStories`, `WebStories`, `FindResultsOn`, `InterestingFinds`, `Event`, `SeeResultsAbout`, `PopularProducts`, `RelatedProducts`, `AddressPack`, `RelatedSearches`, `ShortVideos`, `NotificationNo` icons.

### @semcore/utils

- **Changed** Put all CSS `:hover` selectors into `@media(hover: hover)` block.

## [13.5.0] - 2023-01-19

### @semcore/accordion

- **Added** Added `duration` property to `Accordion.Item` types.

### @semcore/base-trigger

- **Fixed** Removed font-family enforcement.

### @semcore/breadcrumbs

- **Fixed** Removed font-family enforcement.

### @semcore/button

- **Fixed** Removed font-family enforcement.

### @semcore/card

- **Fixed** Removed font-family enforcement.

### @semcore/color-picker

- **Fixed** Removed font-family enforcement.
- **Fixed** Fixed color picker display when using non-extended `<ColorPicker />` .

### @semcore/date-picker

- **Fixed** Fixed `DatePicker.InputTrigger` edited text highlight color.

### @semcore/fullscreen-modal

- **Fixed** Removed font-family enforcement.

### @semcore/modal

- **Added** Added `Modal.Title` component and `aria-labelledby` property for better A11Y.

### @semcore/notice-bubble

- **Fixed** Removed minimal height limitation.

### @semcore/side-panel

- **Fixed** Removed font-family enforcement.

### @semcore/utils

- **Changed** Renamed `--intergalactic-border-danger` token name to `--intergalactic-border-critical`.
- **Changed** Renamed `--intergalactic-border-danger-active` token name to `--intergalactic-border-critical-active`.
- **Changed** Renamed `--intergalactic-border-table-accent-border` token name to `--intergalactic-border-table-accent`.
- **Changed** Added description for every design token.
- **Changed** No other renaming expected in the future.

## [13.4.0] - 2023-01-16

### @semcore/popper

- **Fixed** Fixed focus hijacking by non editable poppers.

## [13.3.0] - 2023-01-16

### @semcore/i18n-unplugin

- **Added** Added `@semcore/ui/i18n-unplugin`.

### @semcore/illustration

- **Added** Added `Feedback` illustration.

## [13.2.13] - 2023-01-11

### @semcore/animation

- **Fixed** Fixed flickering in `Collapse` animation.

### @semcore/d3-chart

- **Fixed** Added prop `transparent` for all charts opacity

### @semcore/dropdown-menu

- **Fixed** Fixed error loading styles in correct order for `mini-css-extract-plugin`.

### @semcore/errors

- **Fixed** Fixed French, Japanese and Turkish translations.

### @semcore/flags

- **Fixed** Fixed internal imports after babel transformation were causing "named import from JSON" errors in some bundlers.

### @semcore/icon

- **Changed** Renamed `Stoller` icon to `Stroller`.

### @semcore/inline-input

- **Fixed** Fixed displaying tooltip of `ConfirmControl`.
- **Changed** Changed all translations of `CancelControl` text tooltip.

### @semcore/input-number

- **Added** Added Korean translation.

### @semcore/select

- **Fixed** Fixed typo in property `tabIndex`.

## [13.2.12] - 2023-01-09

### @semcore/d3-chart

- **Added** Added prop `transparent` for charts opacity

### @semcore/dropdown-menu

- **Changed** `DropdownMenu.Popper` closes when the `Enter` button is pressed.

### @semcore/utils

- **Fixed** Fixed internal mechanism of interpolating variables into translated texts.

## [13.2.11] - 2023-01-04

### @semcore/ellipsis

- **Fixed** Remove react warning with non-HTML props.

### @semcore/format-text

- **Fixed** Fixed CSS variable design tokens.

### @semcore/notice-global

- **Added** Added cursor change when hovering `NoticeGlobal.CloseIcon`.

### @semcore/tag

- **Fixed** Fixed CSS variable design tokens.

## [13.2.10] - 2022-12-27

### @semcore/card

- **Fixed** Hint tooltip is centered vertically.

### @semcore/d3-chart

- **Fixed** Fixed `Donut` chart rendering when hovering over a chart while it is loading.

### @semcore/data-table

- **Fixed** Fix style for `resizable`.

### @semcore/dropdown-menu

- **Added** Added `box-sizing` for correct offset display.

### @semcore/icon

- **Added** Added `Jewelry`, `Photo`, `Military`, `Restaurant`, `Music`, `Recreation`, `Events'`, `Cosmetics`, `Fashion`, `Printing`, `Science`, `Comics`, `Gambling`, `Architecture`, `Veterinary`, `Furniture`, `Adult`, `Religion`, `PublicSafety`, `Security`, `Fish`, `Law`, `Oil`, `Packaging`, `Logistic`, `Marine`, `PublicUtility`, `Craft`, `Sport`, `Car`, `Games`, `Language`, `Smoking`, `Farm`, `Food`, `Wine` icons.

### @semcore/widget-empty

- **Fixed** Fixed image size.

## [13.2.9] - 2022-12-22

### @semcore/data-table

- **Changed** Removed vertical borders from header cells.
- **Changed** Added props `vBorders`, `borderLeft` and `borderRight` to have possibility to render vertical borders.
- **Changed** Added prop `compact` to reduce table paddings.
- **Changed** Added gradient to the sorting icon.

## [13.2.8] - 2022-12-21

### @semcore/base-trigger

- **Fixed** Fixed the problem of not showing the placeholder when the body of the `BaseTrigger` is empty.

### @semcore/format-text

- **Fixed** Fixed underline for links from the design system.

### @semcore/link

- **Fixed** Fixed vertical align for use as a text link.

### @semcore/select

- **Fixed** Fixed display of placeholder with empty value.

### @semcore/tag

- **Fixed** Fixed CSS syntax error.

## [13.2.7] - 2022-12-19

### Global

- **Added** Added internationalization of aria attributes.

### @semcore/d3-chart

- **Changed** Supported semi-async internationalization of text in A11Y module.

### @semcore/format-text

- **Fixed** Fixed syntax CSS.

### @semcore/illustration

- **Changed** Added `react-dom` to peer dependencies.

### @semcore/ui

- **Fixed** Normalized path to re-export `@semcore/illustration`.

### @semcore/utils

- **Fixed** Fixed non-react node detection for `addonTextChildren`.
- **Changed** Supported semi-async internationalization.

## [13.2.6] - 2022-12-14

### @semcore/illustration

- **Fixed** Fixed illustrations reexports.

## [13.2.5] - 2022-12-14

### @semcore/base-trigger

- **Fixed** Fixed hardcoded spacing style literal.

### @semcore/link

- **Fixed** Fixed supporting ellipsis links with addon.

### @semcore/progress-bar

- **Fixed** Fixed default theme background.

## [13.2.4] - 2022-12-13

### Global

- **Changed** Added `react-dom` to peer dependencies.

### @semcore/base-trigger

- **Changed** The icon in `LinkTrigger` is centered vertically.

### @semcore/dropdown-menu

- **Fixed** Fix tabulation and moving highlighted items

### @semcore/link

- **Changed** centered `Link.Addon` vertically.

## [13.2.3] - 2022-12-09

### @semcore/animation

- **Changed** Changed prop `initialAnimation` to optional.

### @semcore/feature-popover

- **Fixed** Opening animation is working again.

### @semcore/notice-bubble

- **Changed** Changed prop `initialAnimation` to optional.

### @semcore/scroll-area

- **Fixed** Fixed calculation size when changing height of the container.

## [13.2.2] - 2022-12-07

### @semcore/animation

- **Added** Added prop `initialAnimation` to run animation on the first rendering

### @semcore/flags

- **Fixed** Fixed exporting `iso2Name`, `iso3iso2` and `nameWithoutIso` because of linter warnings.

### @semcore/input

- **Added** Added type `IInputCtx` for export.

### @semcore/input-tags

- **Fixed** Fixed `Value` type

### @semcore/notice-bubble

- **Fixed** Fixed `NoticeBubbleManager` types
- **Added** Added prop `initialAnimation` to run animation on the first rendering

### @semcore/select

- **Fixed** Fixed screen readers support for `Select.List`

### @semcore/wizard

- **Fixed** Fixed layout so that the white background in the rounded borders of the modal would not be visible.

## [13.2.1] - 2022-12-02

### @semcore/dropdown-menu

- **Changed** Changed size of shadow in `DropdownMenu.List` from `9px` to `16px`.

### @semcore/flags

- **Added** Added missed object `iso3iso2` in `index.d.ts` for exporting.

### @semcore/input-tags

- **Fixed** Fixed exported types of components.

## [13.2.0] - 2022-11-30

### @semcore/base-trigger

- **Added** Added support text ellipsis in `LinkTrigger.Text`.

### @semcore/checkbox

- **Changed** Updated border-color in focus state from `--blue-400` to `--blue-500`, `--red-400` to `--red-500`.

### @semcore/d3-chart

- **Fixed** Allowed to pass any svg attributes.
- **Fixed** Fixed `Bar` click handler typings.
- **Fixed** Fixed support handling of bars event handling with `paddingOuter`.
- **Added** `Bar` component now supports `onClick` handler with bar data in callback.

### @semcore/date-picker

- **Fixed** Fixed InputTrigger subcomponent types.

### @semcore/dot

- **Added** Added CSS property `isolation` to container.

### @semcore/drag-and-drop

- **Changed** Component was fully rebuilt internally. Backward capability mostly preserved, legacy apis was marked as deprecated.

### @semcore/dropdown-menu

- **Changed** Due to the effect of cutting off the last line, it was decided to add a shadow to the container (`DropdownMenu.List`) when scrolling.
- **Changed** Changed `margin` to `padding` to make the scrollbar look better.
- **Changed** Now highlighted tabs are also browser focused.

### @semcore/flags

- **Changed** Fixed few countries flag displaying.
- **Changed** Removed North Ireland flag as far as image of North Ireland flag was always missing in repository and random image was displayed instead.

### @semcore/flex-box

- **Fixed** Fixed showing types in autocomplete IDE.

### @semcore/format-text

- **Fixed** Fixed showing types in autocomplete IDE.

### @semcore/icon

- **Added** Added `Rephrase`, `SimplifyText`, `ExpandText` icons.

### @semcore/inline-input

- **Fixed** Disabled moving focus in tooltips.
- **Changed** Updated border-color in focus state from `--blue-400` to `--blue-500`, `--red-400` to `--red-500`, `--green-400` to `--green-500`.

### @semcore/input

- **Fixed** Fix style for disabled state.
- **Changed** Updated border-color in focus state from `--blue-400` to `--blue-500`, `--red-400` to `--red-500`, `--green-400` to `--green-500`.
- **Added** Added `aria-invalid` for input in invalid state.

### @semcore/input-mask

- **Fixed** Fixed showing types in autocomplete IDE.

### @semcore/input-tags

- **Fixed** Fixed showing types in autocomplete IDE.

### @semcore/notice-bubble

- **Fixed** Replaced `NoticeBubbleManager` instance typings with `NoticeBubbleManager` typing.
- **Fixed** Export of `NoticeBubbleManager` was missing in typings.

### @semcore/outside-click

- **Fixed** Fixed showing types in autocomplete IDE.

### @semcore/pagination

- **Fixed** Fixed attributes and line-height for last page

### @semcore/pills

- **Added** Added CSS property `isolation` to container.

### @semcore/portal

- **Fixed** Fixed showing types in autocomplete IDE.

### @semcore/product-head

- **Fixed** Fixed showing types in autocomplete IDE.
- **Changed** Changed margin-bottom from 16px to 24px.

### @semcore/radio

- **Changed** Updated border-color in focus state from `--blue-400` to `--blue-500`, `--red-400` to `--red-500`.

### @semcore/skeleton

- **Changed** Removed `width` and `height` properties from `VennChartSkeleton` and `PieChartSkeleton`.

### @semcore/sticky

- **Fixed** Fixed showing types in autocomplete IDE.

### @semcore/tab-line

- **Changed** Changed `font-weight` of tab's text and `height` of underline.

### @semcore/tab-panel

- **Changed** Tabs focus doesn't trigger tab select.
- **Changed** Pressing "Enter" and "Space" keys focuses current tab.
- **Changed** Changed `font-weight` of tab's text.

### @semcore/tag

- **Added** Added hover styles for close icon.

### @semcore/textarea

- **Changed** Updated border-color in focus state from `--blue-400` to `--blue-500`, `--red-400` to `--red-500`, `--green-400` to `--green-500`.

### @semcore/tooltip

- **Changed** Updated border-color for `warning` theme from `--red-400` to `--red-500`.

### @semcore/utils

- **Changed** Changed `keyboard-focus` opacity
- **Added** Added ability to merge `styles` field for `assignProps` function.

## [13.1.1] - 2022-11-09

### @semcore/base-trigger

- **Fixed** Fixed `FilterTrigger` accessibility.

### @semcore/checkbox

- **Fixed** Fixed displaying in unchecked and disabled state.

### @semcore/d3-chart

- **Fixed** Fixed hover and active animated for `Donut` chart.

### @semcore/date-picker

- **Fixed** Fixed input trigger visual divergence from initial design.
- **Fixed** Removed lock on fixed version of `@semcore/input`.

### @semcore/ellipsis

- **Added** Component was added to export of `@semcore/ui`.

### @semcore/icon

- **Added** Added `LookerStudio` icon.

### @semcore/input-mask

- **Fixed** Fixed mask and text line-height mismatch.

### @semcore/pagination

- **Fixed** Fixed styles for last and single pages

## [13.1.0] - 2022-11-03

### @semcore/animation

- **Added** Added a property that removes the `overflow=hidden` setting.
- **Changed** Returning the original `overflow` after the animation has passed.

### @semcore/button

- **Fixed** Lazy checks for necessity of `aria-label` in non production environment.

### @semcore/carousel

- **Fixed** Fixed screen readers support.

### @semcore/checkbox

- **Fixed** Fixed displaying in unchecked and disabled state.

### @semcore/color-picker

- **Fixed** Fixed screen readers support.

### @semcore/d3-chart

- **Fixed** Fixed hover and active animated for `Donut` chart.
- **Fixed** Fixed display of minimum bar size in `StackBar` .
- **Added** Added display of minimum bar size in `HorizontalBar` .
- **Fixed** Fixed inner radius for `Donut` chart. It began to equal what is indicated in the `innerRadius` prop.
- **Fixed** Fixed reference lines were missing dashed style.
- **Fixed** Fixed typings of render functions.

### @semcore/data-table

- **Added** Support for inheritance of `alignItems` prop from header to cells.
- **Added** Added `disabledScroll` property that disables scrolling in tables.
- **Added** Added the ability(`flex="inherit"`) to inherit the size from the top table.

### @semcore/date-picker

- **Fixed** Removed lock on fixed version of `@semcore/input`.

### @semcore/errors

- **Fixed** Fixed paddings.

### @semcore/icon

- **Fixed** Lazy checks for necessity of `aria-label` in non production environment.
- **Changed** Updated `Text` icon.
- **Added** Added icon `GoogleAds`

### @semcore/inline-edit

- **Fixed** Removed wrong aria role and added needed aria label.

### @semcore/inline-input

- **Added** Added accessibility needed aria label.

### @semcore/input-mask

- **Fixed** Fixed mask and text line-height mismatch.
- **Added** Allowed to pass children.

### @semcore/link

- **Fixed** Lazy checks for necessity of `aria-label` in non production environment.

### @semcore/modal

- **Changed** Updated `focus-lock`.

### @semcore/popper

- **Changed** Updated `focus-lock`.

### @semcore/side-panel

- **Changed** Updated `focus-lock`.

### @semcore/time-picker

- **Fixed** Fixed that some secret combination of arrows pressing was causing infinite focus call and temporary freeze of browser.
- **Fixed** Fixed Screen readers support.

### @semcore/utils

- **Added** Added `hasLabels` utility.
- **Fixed** Removed `@types/react`, `@types/react-dom` and `@types/node` from package direct dependencies.

## [13.0.2] - 2022-10-20

### @semcore/base-trigger

- **Fixed** Fixed the problem of not showing the placeholder when the body of the `FilterTrigger` is empty.

### @semcore/core

- **Fixed** Fixed calculation children index.

### @semcore/date-picker

- **Changed** Reverting changes from version `3.3.12` as these changes are implemented in the `utils/lib/addonTextChildren`.

### @semcore/dropdown-menu

- **Fixed** Fixed wrong setting of `type=button` attribute for every `DropdownMenu.Trigger` based component.

### @semcore/select

- **Fixed** Fixed unexpected verbose console warnings.

### @semcore/time-picker

- **Fixed** Fixed support of Safari.

### @semcore/utils

- **Fixed** Removed `@types/react`, `@types/react-dom` and `@types/node` from package direct dependencies.

## [13.0.1] - 2022-10-14

### Global

- **Fixed** Fixed reexports of `@semcore/ui` package.

## [13.0.0] - 2022-10-12

### Global

- **Added** Added support for React 18 🔥
- **Fixed** Fixed problems in working with react strict mode.

### @semcore/accordion

- **Fixed** Fixed elements id uniqueness.

### @semcore/base-trigger

- **Changed** Updated major dependency `@semcore/neighbor-location` [2.3.15 ~> 3.0.0]

### @semcore/button

- **Changed** Updated major dependency `@semcore/neighbor-location` [2.3.15 ~> 3.0.0]

### @semcore/chart

- **BREAK** The component has been removed from the release system. Use `@semcore/d3-chart`.

### @semcore/checkbox

- **Fixed** Added missing `aria-checked` A11Y attribute.

### @semcore/color-picker

- **Fixed** Fixed paddings of addons in input.

### @semcore/core

- **Changed** Changed approach to children index calculation with React parallel rendering.

### @semcore/d3-chart

- **Fixed** Ensured A11Y module do not break mouse interactions.
- **Fixed** Fixed issue with uninitialized styles in some charts.

### @semcore/data-table

- **Added** Added support `ref` for `DataTable.Column` and `DataTable.Cell`.

### @semcore/date-picker

- **Changed** Changed the way to check the contents of the trigger for `ButtonTrigger`
- **Changed** Changed utils function for `ButtonTrigger`
- **Fixed** Fixed unexpected margin of calendar grid cells in Safari browser.

### @semcore/errors

- **Changed** Moved svg illustrations to `@semcore/illustration` component.

### @semcore/icon

- **Changed** Renamed `AppBlock` icon to `AppsBlock`.
- **Added** Added icon Stoller.
- **Added** Added `Charge`, `CardUpdate`, `ChargebackWin`, `ChargebackLoss` icons.
- **Changed** When `interactive` prop is provided, `aria-label` or `aria-labelledby` props from now are required. If required props are not provided a warning is logged to developer console.

### @semcore/illustration

- **Changed** Remove masks from all svg illustrations for WidgetEmpty component.
- **Added** Added and changed fields `main`, `module` and `typings` in `package.json`.
- **Added** Added missed illustrations and added missed id attribute for some illustrations.
- **Added** Added available for export function `getIllustrationPath` to get URL of illustrations.

### @semcore/input

- **Changed** Updated major dependency `@semcore/neighbor-location` [2.3.15 ~> 3.0.0]
- **Changed** Remove useless styles for Addons.

### @semcore/input-mask

- **Fixed** Fixed displaying of addons placed on the end (right in ltr languages) of input.
- **Fixed** Fixed mask underlay position desynchronization with HTML input content;
- **Fixed** Hidden placeholders and mask from real DOM to exclude it from copied content.
- **Changed** Updated major dependency `@semcore/neighbor-location` [2.3.15 ~> 3.0.0]
- **Fixed** Fixed addon placed before input value may be overlayed by input value.
- **Fixed** Fixed previously broken in previous version backward compatibility of piping API.

### @semcore/neighbor-location

- **BREAK** The approach to determining neighbors has been changed.

### @semcore/notice

- **Changed** Color for Close icon with theme `info` was changed from `--blue-400` to `--gray-400`.

### @semcore/pills

- **Changed** Updated major dependency `@semcore/neighbor-location` [2.3.15 ~> 3.0.0]
- **Fixed** Added essential accessibility attributes.

### @semcore/popper

- **Changed** Updated major dependency `@semcore/neighbor-location` [2.3.15 ~> 3.0.0]
- **Fixed** Removed aria attributes that were breaking components A11Y.

### @semcore/radio

- **Fixed** Fixed arrangement of internal and external circles in `checked` state.

### @semcore/select

- **Added** Screen readers support.

### @semcore/skeleton

- **Changed** All skeletons are `aria-busy` from now.

### @semcore/slider

- **Changed** Stable release
- **Added** Added box-sizing

### @semcore/sticky

- **Changed** This component has been deprecated. Added a message about it.

### @semcore/switch

- **Changed** Updated major dependency `@semcore/neighbor-location` [2.3.15 ~> 3.0.0]
- **Changed** Improved accessibility with labeling switch by currently picked option.

### @semcore/tab-line

- **Changed** Updated major dependency `@semcore/neighbor-location` [2.3.15 ~> 3.0.0]

### @semcore/tab-panel

- **Added** Added styles for panel consisting only of an icon.

### @semcore/table

- **BREAK** The component has been removed from the release system. Use `@semcore/data-table`.

### @semcore/utils

- **Fixed** Added a check for empty children for `addonTextChildren` function.

### @semcore/widget-empty

- **Changed** Moved svg illustrations to `@semcore/illustration` component.

## [12.6.0] - 2022-09-22

### @semcore/chart

- **Changed** Mark exported functions as deprecated with recommendation to use `@semcore/d3-chart`.

### @semcore/flags

- **Added** Added access to flags that don't have ISO code.
- **Fixed** Fixed flag name return type.

### @semcore/icon

- **Fixed** Fixed icon Toxic.

### @semcore/progress-bar

- **Fixed** Added essential accessibility attributes.

### @semcore/radio

- **Fixed** Fixed arrangement of internal and external circles in `checked` state.

### @semcore/skeleton

- **Changed** All skeletons are `aria-busy` from now.

### @semcore/slider

- **Added** Out of the box support for multiple choice options.

### @semcore/spin

- **Fixed** Added essential accessibility attributes.

### @semcore/spin-container

- **Fixed** Added essential accessibility attributes.

### @semcore/table

- **Changed** Mark exported functions as deprecated with recommendation to use `@semcore/data-table`.

### @semcore/widget-empty

- **Added** Added Turkish language support.

### @semcore/wizard

- **Added** Added new components.

## [12.5.1] - 2022-09-15

### @semcore/animation

- **Fixed** Fixed playing entering animation if init animation state is already reached.

### @semcore/badge

- **Fixed** Change line-height to correctly display uppercase letters.

### @semcore/button

- **Fixed** Fixed aria warning detection.

### @semcore/color-picker

- **Changed** Changed the logic of entering color format. From this version it is possible to enter hex code in both formats: with `#` sign - `#123123` and without `#` sign - `123123`.

### @semcore/d3-chart

- **Fixed** Changed paths in CSS files to relative.

### @semcore/data-table

- **Changed** Improved component accessibility in cases of virtual scroll and columns sorting.

### @semcore/feedback-form

- **Added** Added aria attributes for better A11Y.

### @semcore/fullscreen-modal

- **Changed** Removed unused `hidden` property from types.

### @semcore/input-tags

- **Added** Added screen reader support

### @semcore/link

- **Fixed** Fixed aria warning detection.

### @semcore/tab-line

- **Fixed** Enforced inner text font line height to prevent possible bottom cut.
- **Fixed** Fixed typos in styles: `lihe-height` -> `line-height`.
- **Fixed** Fixed font height so that the letter "g" would not be cut off.

### @semcore/tab-panel

- **Fixed** Enforced inner text font line height to prevent possible bottom cut.

### @semcore/tag

- **Fixed** Enforced inner text font line height to prevent possible bottom cut.
- **Added** Added screen reader support

### @semcore/tooltip

- **Added** Added `aria-live` attribute for better A11Y.

### @semcore/utils

- **Fixed** Added dependency `@types/react-dom` and fix type for `getNodeByRef` function.

## [12.5.0] - 2022-08-29

### @semcore/accordion

- **Fixed** Fixed disabled items handling to improve component accessibility.

### @semcore/animation

- **Fixed** Fixed playing entering animation if init animation state is already reached.

### @semcore/badge

- **Added** Added aria-hidden because component "badge" is not the main functionality and will only confuse the blind user.

### @semcore/breadcrumbs

- **Changed** Added essential `aria-\*` attributes.

### @semcore/button

- **Fixed** Update version `@semcore/utils` to use additional functions.
- **Added** Added empty button aria-label check.

### @semcore/d3-chart

- **Added** Introduced charts accessibility module.
- **Fix** Fixed `ResponsiveContainer` memory leak on unmount.
- **Fix** `Venn` chart was not mentioned in exported types.

### @semcore/date-picker

- **Added** Added Turkish language support.
- **Changed** Removed spaces around dash in formatted date.

### @semcore/errors

- **Changed** Updated translations.
- **Added** Added Turkish language support.
- **Added** Added `role="alert"` attributes to increase support for A11Y.

### @semcore/flags

- **Fixed** Fixed broken display of Cote d'Ivoire's flag.
- **Fixed** Fixed broken display of United States Minor Outlying Islands' flag.

### @semcore/icon

- **Added** Added call `onClick` when pressing enter if the icon is `interactive`.

### @semcore/input

- **Added** Added missing type `defaultValue` in `index.d.ts`.

### @semcore/input-number

- **Added** Added screen reader notification of input value and aria attributes for better A11Y.

### @semcore/link

- **Fixed** Change tag for `Link.Addon` from `div` to `span`
- **Fixed** Update version `@semcore/utils` to use additional functions.
- **Added** Added screen reader support and empty link aria-label check

### @semcore/notice

- **Added** Added aria-live attribute for better accessibility.

### @semcore/notice-bubble

- **Changed** Animation styles moved to CSS file and now available for theming.
- **Added** Added role and aria-live attribute for better accessibility.

### @semcore/notice-global

- **Added** Added aria-live attribute for better accessibility.

### @semcore/pagination

- **Added** Added Turkish language support.
- **Added** Added the necessary labels for improved accessibility work.

### @semcore/product-head

- **Fixed** Remove `overflow='auto'` because the component should not scroll, its content should adapt to the desired size.

### @semcore/radio

- **Added** Added missing type `defaultValue` in `index.d.ts`.

### @semcore/tag

- **Fixed** Update version `@semcore/utils` to use additional color changing functions.

### @semcore/textarea

- **Added** Added missing types `value` and `defaultValue` in `index.d.ts`.

### @semcore/time-picker

- **Added** Added missing type `defaultValue` in `index.d.ts`.

### @semcore/typography

- **Changed** Added essential `aria-\*` attributes for Typography lists.

### @semcore/utils

- **Added** Added util function `reactToText` to convert react component to text.
- **Added** Added support of `elementtiming` attribute passing on all components.

## [12.4.2] - 2022-08-02

### @semcore/d3-chart

- **Fix** `Venn` chart was not mentioned in exported types.

### @semcore/utils

- **Fixed** Fixed package `.mjs` artifacts cross-imports to support modern js bundlers.

## [12.4.1] - 2022-08-01

### @semcore/date-picker

- **Added** Added new button components `Apply` and `Reset` for `DateRangePicker` and `MonthRangePicker`.

### @semcore/icon

- **Fixed** Renamed icon from `AppBlock` to `AppsBlock`. Old name is deprecated.

### @semcore/utils

- **Fixed** Fixed package `.mjs` artifacts cross-imports to support modern js bundlers.

## [12.4.0] - 2022-07-25

### @semcore/d3-chart

- **Fixed** Fixed ability to change `tag` in render(prop) functions.
- **Fixed** Fixed `RadialTree` typings.
- **Fixed** Fixed `RadialTree` rendering in Safari.
- **Fixed** Fixed `RadialTree` radian labels rendering.

### @semcore/data-table

- **Changed** Add `onScroll` callback for `<Body/>`.

### @semcore/dropdown-menu

- **Fixed** Remove deprecated size (`xl`).

### @semcore/fullscreen-modal

- **Fixed** Fixed font family in Title

### @semcore/icon

- **Fixed** Renamed icon from `AppBlock` to `AppsBlock`. Old name is deprecated.
- **Added** Added icon `ClusteredList` .
- **Added** Added icon `AppsBlock`.

### @semcore/input

- **Changed** Fixed `Input.Addon` CSS classes were missing during server-side rendering.
- **Fixed** Fixed the reaction when interacting with the keyboard for the correct work of other components with keyboard support.
- **Fixed** Fixed applying `border-radius` for outline.

### @semcore/input-number

- **Fixed** Fixed rounding of float numbers.

### @semcore/neighbor-location

- **Fixed** Tuned up childildren elements counting (ignoring empty string).

### @semcore/popper

- **Fixed** Fixed possibility to insert render function into `Popper.Trigger`.

### @semcore/select

- **Fixed** Fixed color of Addon icons in `InputSearch`.

### @semcore/utils

- **Fixed** Fixed pcakage compatibility with ES modules.

## [12.3.0] - 2022-07-07

### @semcore/d3-chart

- **Added** Added index to Bubble chart
- **Added** Added property minimal height `hMin` for Bar (`<Bar hMin={...}/>`)
- **Added** Added property `active` for `Donut.Pie`
- **Fixed** Exclude props from HTML for `Tooltip.Dot`
- **Fixed** Recalculate position for `Dot` after update scale
- **Fixed** Optimization render `Dot`

### @semcore/data-table

- **Fixed** Fixed scrolling of table when enable virtual scrolling.

### @semcore/feedback-form

- **Fixed** Fixed feedback image.

### @semcore/icon

- **Added** Added icon `AppsBlock`.

### @semcore/illustration

- **Changed** Added react component `MailSent` put on path `@semcore/illustration/MailSent`
- **Changed** Illustration `MailSent` put on path `@semcore/illustration/svg/MailSent`

### @semcore/radio

- **Fixed** Change inherited TS type for Radio (IFlexProps -> IBoxProps)

### @semcore/widget-empty

- **Changed** Updated svg images for all charts, nothing found and congratulations states.

## [12.2.0] - 2022-06-24

### @semcore/breadcrumbs

- **Fixed** Fixed separator's margin.

### @semcore/chart

- **Changed** Changed type names from 'IPieProps' to 'IRechartsPieProps' so that there are no intersections with other components.

### @semcore/checkbox

- **Fixed** Fixed problem show `Checkbox` in `Modal` (Checkbox added scroll on page).

### @semcore/d3-chart

- **Changed** Changed type names from 'ITooltipProps' to 'ITooltipChartProps' so that there are no intersections with other components.
- **Changed** Changed type names from 'ITooltipContext' to 'ITooltipChartContext' so that there are no intersections with other components.

### @semcore/errors

- **Changed** Changed type names from 'iconNames' to 'iconNamesErrors' so that there are no intersections with other components.

### @semcore/feedback-form

- **Changed** Updated `react-final-form` to `6.5.2` to support React 17.

### @semcore/icon

- **Changed** Added files with the extension .mjs

### @semcore/inline-input

- **Fixed** Remove 4px vertical paddings.

### @semcore/notice-global

- **Changed** Changed type names from 'NoticeTheme' to 'NoticeGlobalTheme' so that there are no intersections with other components.

### @semcore/pills

- **Changed** Changed type names from 'IPopperHandlers' to 'IPillsHandlers' so that there are no intersections with other components.

### @semcore/progress-bar

- **Fixed** Theme prop doesn't work when styles has been post-processed

### @semcore/project-create

- **Changed** Updated `react-final-form` to `6.5.2` to support React 17.

### @semcore/tag

- **Fixed** Fixed non default colors resolving.

### @semcore/textarea

- **Fixed** Fixed textarea scroll to bottom on every resize.

### @semcore/utils

- **Changed** Changed type names from 'ChildrenType' to 'IfChildrenType' so that there are no intersections with other components.
- **Changed** Update version dependency `@babel/runtime`.

### @semcore/widget-empty

- **Changed** Changed type names from 'iconNames' to 'iconNamesWidgetEmpty' so that there are no intersections with other components.

## [12.1.0] - 2022-05-31

### @semcore/button

- **Fixed** Fixed `width, height` for size Button.
- **Fixed** Fixed background-color active state for `<Button use='primary' theme='warning'/>`.

### @semcore/feedback-form

- **Fixed** Fixed Item tag property setting
- **Fixed** Fixed version `@babel/runtime` for dependency `react-final-form`.

### @semcore/notice

- **Changed** Changed animation duration from 200ms to 250ms.
- **Changed** Set prop `use` in deprecated. Added fallback on `NoticeGlobal`.
- **Changed** Add styles for Close icon hover.

### @semcore/notice-global

- **Added** Initial release

### @semcore/select

- **Fixed** Fixed non-closing popper after clicking on an Option

### @semcore/time-picker

- **Fixed** Fixed show `<Timepicker size='l' is12Hour/>` (added margin right to -4px for `Timepicker.Format`).

### @semcore/utils

- **Changed** Update version dependency `@babel/runtime`.

## [12.0.0] - 2022-05-19

### Global

- **BREAK** Updated styles according to the library redesign policy.

### @semcore/base-trigger

- **BREAK** Removed value "xl" and "s" for "size".

### @semcore/button

- **BREAK** Removed value "xl" and "s" for "size".

### @semcore/chart

- **BREAK** Removed CSS media rules.

### @semcore/checkbox

- **BREAK** Removed value "xl" for "size".

### @semcore/data-table

- **Fixed** Fixed collapsing of header grouped cells.
- **Fixed** Fixed columns width was usually not controlled by `w`, `wMin` and `wMax` props
- **Fixed** Fixed package lost typings.

### @semcore/date-picker

- **BREAK** Removed value "xl" for "size".

### @semcore/dropdown

- **BREAK** Removed deprecated prop `popperStretch`.

### @semcore/dropdown-menu

- **BREAK** Removed deprecated props `onSelect, optionCount, triggerType`.
- **BREAK** Removed value "xl" for "size".

### @semcore/flags

- **BREAK** Changed size flags from 14x11 to 16x16.

### @semcore/format-text

- **BREAK** Changed sizes from m/l/xl to s/m/l

### @semcore/fullscreen-modal

- **BREAK** Removed support property `hidden` for `FullscreenModal`.
- **BREAK** `Footer` now use inside component `Flex`

### @semcore/icon

- **BREAK** Removed icons `UserGroupNo, UserShared`.
- **Added** Added icon `GoogleCloud`.
- **Added** Added icon `UserShared`.
- **Changed** Update pay icons `Visa, JCB`.
- **Added** Added icons `IndentedResult, UserSharedFirst`.
- **Changed** Changed icon `UserGroup`.

### @semcore/inline-input

- **Changed** Moved all color definitions to themable styles.

### @semcore/input

- **BREAK** Removed value "xl"/"s"" for "size".

### @semcore/pagination

- **BREAK** Removed deprecated props "onPageChange"/"totalPagesFormatter"/"label"

### @semcore/pills

- **BREAK** Removed value "xl"/"s"" for "size".

### @semcore/progress-bar

- **BREAK** Removed named import "Progress" and "Bar".
- **BREAK** Removed "animation" props, use "value=0".

### @semcore/radio

- **BREAK** Removed value "xl" for "size".

### @semcore/scroll-area

- **BREAK** Removed named imports.

### @semcore/select

- **BREAK** Removed support to used `Select.InputSearch`
- **BREAK** Removed support properties `selectedOptions, defaultSelectedOptions` for `Select`
- **BREAK** Removed support `Select.OptionCheckbox`
- **BREAK** `Select.Option.Checkbox` used only two sizes `l, m`

### @semcore/side-panel

- **Added** Added children components `Header, Footer, Body, Back, Title` for `SidePanel`.

### @semcore/skeleton

- **Added** Added skeleton for Radial Tree chart.

### @semcore/spin

- **BREAK** Removed size `xxs`.

### @semcore/tab-line

- **BREAK** Removed value "xl" for "size".

### @semcore/tag

- **BREAK** Set `primary` as default component theme.
- **Added** Added `additional` theme.

### @semcore/textarea

- **BREAK** Removed value "xl" for "size".

### @semcore/tooltip

- **BREAK** Removed ability to pass custom color to "theme" property.
- **BREAK** Removed named import "Tooltip".

### @semcore/utils

- **Fixed** Synced dependencies versions to remove duplicates in the single export package.
- **Added** Added `light` function for increasing `l` axes in hsl color space of `rgb(a)` and hex colors
- **Fixed** Removed react warning when accessing "ref" property

### @semcore/widget-empty

- **Added** Added `coffee`/`heat-map-chart`/`kagi-chart`/`radial-tree-chart`/`suggestion`/`under-construction` illustrations.

## [11.2.0] - 2022-04-26

### @semcore/animation

- **Added** Added `preserveNode` property.

### @semcore/chart

- **Fixed** Fixed lost typings of `@semcore/chart/utils/colors` utility.

### @semcore/d3-chart

- **Added** Added `<RadialTree />` chart.
- **Fixed** Fixed left and right `<Axis.Title />` unexpected horizontal transition based on title characters count.

### @semcore/data-table

- **Fixed** Fixed package lost typings.
- **Changed** Fixed grouped rows hover highlight.
- **Added** Virtual scroll support.
- **Changed** Internal enhances, rewritten from js to ts, render algorithmic performance increased.
- **Fixed** Fixed uninitialized columns width from fixed size to equal flex-boxes.

### @semcore/inline-edit

- **Added** Introduced `<InlineEdit />` component.

### @semcore/inline-input

- **Changed** Changed `<InlineInput />` API to make it more consistent with other components.

### @semcore/input-tags

- **Changed** Deprecated `onAdd` callback property in favor of new `onAppend` one.
- **Changed** Provided SyntheticEvents to second callbacks argument.

### @semcore/pagination

- **Fixed** Fixed displaying of 2, 3 and 4 digit page number in focused pagination input.

### @semcore/scroll-area

- **Fixed** Made `onScroll` property optional.
- **Added** Added `onScroll` property.

### @semcore/slider

- **Fixed** Fixed types for `Slider.Knob` and `Slider.Bar`

### @semcore/spin-container

- **Fixed** Fixed scollable spin-container (for example in `data-table`).

### @semcore/widget-empty

- **Added** Added `radial-tree-chart` illustration.

## [11.1.1] - 2022-04-03

### @semcore/animation

- **Added** Added `preserveNode` property.

### @semcore/chart

- **Fixed** Fixed lost typings of `@semcore/chart/utils/colors` utility.

### @semcore/input-tags

- **Fixed** Component may fire `onRemove` event even when new tag text field is filled with space symbols.

### @semcore/textarea

- **Fixed** Fixed wrong resize of controlled textarea when value is significantly changes in parent controller.

## [11.1.0] - 2022-03-30

### @semcore/babel-plugin-react-semcore

- **Added** Added export function `getColorVars`.

### @semcore/babel-plugin-shadow

- **Fixed** Fixed old node versions support.

### @semcore/babel-plugin-styles

- **Fixed** Fixed old node versions support.
- **Added** Added export function `postcss` from main js file `@semcore/babel-plugin-styles` .
- **Added** Added `PLACEHOLDER_REPLACER` property for function `postcss` .

### @semcore/base-trigger

- **Fixed** Improved keyboard focus styles.

### @semcore/chart

- **Fixed** Rewrite file colors from tsx to js, for normal parsing in `babel-plugin-react-semcore`.

### @semcore/d3-chart

- **Fixed** Left and bottom plot titles now do not overlap axis ticks.
- **Fixed** Fixed figure cut on right or bottom edges when left or top margin is positive.

### @semcore/dropdown-menu

- **Fixed** Fixed enter space in input trigger for `DropdownMenu.Trigger`.

### @semcore/flags

- **Added** Added repository field to package.json file.

### @semcore/icon

- **Added** Added icons `Formal, Casual, QuestionSerp, MathMinusAlt`.

### @semcore/modal

- **Fixed** Fixed jumping content, when modal inside modal and body don't have `box-sizing`.

### @semcore/side-panel

- **Fixed** Fixed jumping content, when body don't have `box-sizing`.

### @semcore/skeleton

- **Fixed** Fixed `viewBox` for `BarChartSkeleton`.

### @semcore/spin

- **Changed** Rewrite the component to svg.
- **Added** Rounded corners.

### @semcore/tag

- **Fixed** Fixed previously lost overflowed text ellipsis.

### @semcore/utils

- **Fixed** Fixed set property in body (when window inside window and body don't have `box-sizing`) in `usePreventScroll`.

## [11.0.0] - 2022-02-25

### Global

- **Added** Added repository field to package.json file.

### @semcore/base-trigger

- **Fixed** Fixed LinkTrigger hovered text color.

### @semcore/card

- **BREAK** Card was divided into Header and Body
- **Added** Background was added

### @semcore/d3-chart

- **Fixed** Fixed animation display when resizing.

### @semcore/divider

- **Fixed** Fixed explicit default theme

### @semcore/errors

- **Fixed** Fixed Static files were missing in release 10.2.0

### @semcore/flex-box

- **Added** Added gap, rowGap and columnGap CSS properties support for Flex component.

### @semcore/icon

- **Fixed** Fixed sizes for a few icons.
- **Fixed** Fixed color setting for LightningFilled, MailOpenFilled.
- **Added** Added `Hubspot` icon.
- **Changed** Changed image `SortAsc` and `SortDesc` icons.

### @semcore/skeleton

- **Fixed** Added export type for Bubble, ScatterPlot, Venn charts

### @semcore/slider

- **BREAK** Remove props background/color/interaction, use theme instead.
- **BREAK** Refactored component to handle extreme values.

### @semcore/spin-container

- **BREAK** Add new children components `SpinContainer.Content` when using advanced mode along with `SpinContainer.Overlay`.

### @semcore/switch

- **Fixed** Removed react warning about uncontrolled timer.

### @semcore/tab-line

- **Fixed** Add missed ts type defaultValue.

### @semcore/tab-panel

- **Fixed** Add missed ts type defaultValue.

### @semcore/tag

- **Fixed** Fixed colors for primary-warning.

### @semcore/textarea

- **Fixed** Auto change rows now works in controlled mode.

### @semcore/typography

- **Fixed** Removed CSS specificity of props lineHeight/fontSize in `Text` component

### @semcore/widget-empty

- **Changed** Removed unused dependencies `@semcore/link`, `@semcore/button`.

## [10.2.1] - 2022-02-10

### @semcore/errors

- **Fixed** Static files were missing in release 10.2.0

## [10.2.0] - 2022-02-08

### @semcore/card

- **Changed** Changed styles.

### @semcore/chart

- **Fixed** Rename deprecate color `white-01` to `white`.
- **Fixed** Fixed list colors to get from a function getColor.

### @semcore/checkbox

- **Fixed** Add line-height for label text to not depend on external line-height.

### @semcore/d3-chart

- **Added** Added Bubble and Scatter plot charts.
- **Changed** Tooltip font size changed.
- **Changed** Revert function findComponent for check children in Tooltip, because it's valid for children () => ({}).
- **Changed** Replaced function findComponent to isAdvanceMode for check children in Tooltip.

### @semcore/data-table

- **Changed** Changed background-color from transparent to #fff for use="secondary" `DataTable.Column` and `DataTable.Cell`.

### @semcore/divider

- **Added** Added ability to use custom theme color.

### @semcore/feedback-form

- **Added** Added support Tooltip props for `FeedbackForm.Item`.
- **Fixed** fixed styles for secondary Notice.

### @semcore/icon

- **Added** Add icons 'LightningFilled' in new icons.
- **Fixed** Fixed view icon MailOpenFilled size m.

### @semcore/modal

- **Changed** Replaced function findComponent to isAdvanceMode for check children in Modal.

### @semcore/scroll-area

- **Changed** Replaced function findComponent to isAdvanceMode for check children in ScrollArea.

### @semcore/side-panel

- **Changed** Replaced function findComponent to isAdvanceMode for check children in SidePanel.

### @semcore/tab-line

- **Fixed** Fixed show active tab when TableLine have padding.

### @semcore/table

- **Changed** Changed background-color from `undefined` to `#fff` for ``.

### @semcore/tooltip

- **Changed** Replaced function findComponent to isAdvanceMode for check children in Tooltip.

### @semcore/utils

- **Added** Added function isAdvanceMode in findComponent.

## [10.1.0] - 2022-01-24

### @semcore/accordion

- **Changed** Up version icons and use new icon.

### @semcore/badge

- **Changed** correct line-height value to 1.2.

### @semcore/base-trigger

- **Changed** Up version icons and use new icon.

### @semcore/breadcrumbs

- **Changed** Up version icons and use new icon.

### @semcore/card

- **Changed** Up version icons and use new icon.
- **Changed** Rewrite code from TS to JS 🧑‍💻

### @semcore/carousel

- **Changed** Up version icons and use new icon.

### @semcore/chart

- **Fixed** Fixed filtering colors without index.
- **Fixed** Revert color gray in object colors.

### @semcore/data-table

- **Changed** Up version icons and use new icon.

### @semcore/date-picker

- **Changed** Up version icons and use new icon.

### @semcore/errors

- **Changed** Removed unused dependencies @semcore/icon.

### @semcore/feature-popover

- **Changed** Up version icons and use new icon.

### @semcore/feedback-form

- **Changed** Up version icons and use new icon.

### @semcore/fullscreen-modal

- **Changed** Up version icons and use new icon.

### @semcore/icon

- **Added** Add icons 'Hotel' in new icons.
- **Added** Added import icons from root folder (exm: @semcore/icon/ArrowDown/m)
- **Changed** Added import new icons
- **Changed** Old icons you can get from @semcore/icon/lib/Name/Size
- **Changed** New icons you can get from @semcore/icon/Name/Size

### @semcore/modal

- **Changed** Up version icons and use new icon.

### @semcore/notice

- **Changed** Up version icons and use new icon.

### @semcore/notice-bubble

- **Changed** Up version icons and use new icon.

### @semcore/pagination

- **Changed** Up version icons and use new icon.

### @semcore/project-create

- **Changed** Up version icons and use new icon.

### @semcore/select

- **Changed** Up version icons and use new icon.

### @semcore/side-panel

- **Changed** Up version icons and use new icon.

### @semcore/skeleton

- **Added** Added Bubble and ScatterPlot chart

### @semcore/table

- **Changed** Up version icons and use new icon.

### @semcore/tag

- **Fixed** [ts] Added type custom in property use.
- **Changed** Up version icons and use new icon.

### @semcore/tooltip

- **Changed** Removed unused dependencies @semcore/icon.

### @semcore/typography

- **Changed** Up version icons and use new icon.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

### @semcore/widget-empty

- **Changed** Removed unused dependencies @semcore/icon.

## [10.0.1] - 2021-12-24

### @semcore/badge

- **Changed** Changed line-height from 1.2 to 1.1 for correct display in all browsers.

### @semcore/base-trigger

- **Changed** Changed line-height from 1.2 to 1.1 for correct display in all browsers.

### @semcore/button

- **Changed** Changed line-height from 1.2 to 1.1 for correct display in all browsers.

### @semcore/chart

- **Changed** Changed line-height Axis from 1.2 to 1.1 for correct display in all browsers.

### @semcore/input

- **Changed** Changed line-height from 1.2 to 1.1 for correct display in all browsers.

### @semcore/input-tags

- **Changed** Changed line-height Tag from 1.2 to 1.1 for correct display in all browsers.

### @semcore/pills

- **Changed** Changed line-height from 1.2 to 1.1 for correct display in all browsers.

### @semcore/popper

- **Changed** remove functionality for stop propagation of events onMouseEnter, onMouseLeave from the ``.

### @semcore/product-head

- **Changed** Changed line-height from 1.2 to 1.1 for correct display in all browsers.

### @semcore/tab-line

- **Changed** Changed line-height from 1.2 to 1.1 for correct display in all browsers.

### @semcore/tab-panel

- **Changed** Changed line-height from 1.2 to 1.1 for correct display in all browsers.

### @semcore/tag

- **Added** Added primary-muted theme
- **Fixed** Fixed hover for non-interactive tag
- **Changed** Changed line-height from 1.2 to 1.1 for correct display in all browsers.

### @semcore/utils

- **Fixed** Fixed opacity calculation regardless of case.
- **Fixed** Fixed logic to function defaultFindNeighbor for a11yEnhance.

## [10.0.0] - 2021-12-10

### @semcore/breadcrumbs

- **Changed** Rewrite code from TS to JS

### @semcore/chart

- **Fixed** Remove 'sideEffect=false' because bug in recahrts lib.
- **Changed** Moved chart colors vars to style
- **Changed** Changed package from venn.js to @upsetjs/venn.js.

### @semcore/checkbox

- **Changed** Moved checkbox size vars to style

### @semcore/counter

- **Added** Added warning and danger themes

### @semcore/d3-chart

- **Fixed** Calculate correct border radius for Bar.
- **Fixed** Fixed set scale for Area, Line.
- **Changed** Moved chart colors vars to style

### @semcore/drag-and-drop

- **Fixed** Fixed global color .dnd
- **Changed** Up version

### @semcore/notice

- **Changed** Moved SLabel colors to style

### @semcore/popper

- **Fixed** Property root for Popper set to OutsideClick.

### @semcore/select

- **Added** [TS] Added type for Select. Option. Checkbox.
- **Added** Added class name to InputSearch.
- **Fixed** Fixed import styles in InputSearch.

### @semcore/tag

- **Added** Added property for Tag color

### @semcore/utils

- **Changed** Added magic comment in color.ts for update values in themes.

## [9.0.0] - 2021-11-12

### @semcore/d3-chart

- **Added** Added prop outerRadius for Donut chart.
- **Added** Added new event onMouseMoveChart, onMouseLeaveChart for eventEmitter.
- **Fixed** Returned data (x, y, width, height) in render function for Bar, Horizontalbar.
- **Fixed** Fixed field e.currentTarget for events in eventEmitter.
- **Fixed** Fixed hide tooltip.
- **Fixed** Fixed react key-related warning for Bar.
- **Fixed** Fixed show/hide components Hover, Dots.
- **Fixed** Fixed dependencies in package.json.
- **Changed** Fixed call animation for hover in sector Donut chart.
- **Changed** Fixed animation show Dot in Line chart.

### @semcore/date-picker

- **Fixed** Fixed clear highlighted data after close popup in DataRangePicker.

### @semcore/flex-box

- **Fixed** [TS] Fixed type direction for Flex.
- **Fixed** [TS] Fixed type position for Box.

### @semcore/icon

- **Added** Add new icons 'MailOpen' and 'MailOutlineOpen'

### @semcore/popper

- **Changed** Up version package focus-lock.

### @semcore/scroll-area

- **Fixed** [TS] Fixed types.
- **Changed** Rewrite code from ts to js.
- **Changed** Changed interception event of mouse for cursor in ScrollBar.
- **Changed** Call calculate position scroll when change size container

### @semcore/skeleton

- **BREAK** change default height for Skeleton from 100px to 100%.
- **BREAK** remove support props visible, speed for Skeleton.
- **Fixed** Fixed typo in ts.
- **Changed** Rewrite code from ts to js.

### @semcore/slider

- **Fixed** Fixed default color

### @semcore/switch

- **Fixed** Fixed animation checked when opening in Popper.

### @semcore/table

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** The style processing system has been changed.
- **Changed** Rewrite from TS to JS code.

## [8.0.0] - 2021-10-04

### @semcore/badge

- **Changed** Changed line-height value

### @semcore/card

- **Fixed** Fixed padding

### @semcore/d3-chart

- **Added** Added to release.

### @semcore/data-table

- **Changed** Fixed position table for fixed columns.
- **Changed** Added support property onResize for DataTable. Body.

### @semcore/date-picker

- **Fixed** Fixed change displayedPeriod after change value for family pickers.
- **Changed** Changed WeekDay styles from uppercase to capital case

### @semcore/dot

- **BREAK** removed deprecated property invisible.
- **BREAK** Changed animation Dot to @semcore/animation.

### @semcore/drag-and-drop

- **Changed** Added support keydown for draggable block in droppable zone.
- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.

### @semcore/email

- **Added** Added to release.

### @semcore/errors

- **Changed** Updated the title, text and btnHome fields for the en locale in the PageNoData component.
- **Changed** Updated the title and btnHome fields for the en locale in the Maintenance component.
- **Changed** Updated the btnHome field for the en locale in the AccessDenied component.

### @semcore/flags

- **Fixed** [ts] correct types.

### @semcore/icon

- **Added** Add new icon 'BriefcaseAlt'

### @semcore/modal

- **Changed** Changed overlay opacity from 80% to 60%
- **Changed** Changed overlay opacity for the second modal window from 20% to 40%

### @semcore/scroll-area

- **Fixed** Call calculate position scroll when change size container

### @semcore/select

- **Added** Added component Select. Option. Checkbox.
- **Fixed** Fixed the check for the presence of Select. Option.
- **Changed** Revert 'sideEffect=false' for more optimal build via webpack

### @semcore/table

- **Fixed** Fixed content alignment in cells

## [7.2.1] - 2021-08-26

### @semcore/select

- **Fixed** Fixed problem with 'sideEffect=false'

## [7.2.0] - 2021-08-26

### Global

- **Changed** Add 'sideEffect=false' for more optimal build via webpack

### @semcore/breadcrumbs

- **Fixed** Fixed style separator when a custom font-size.

### @semcore/date-picker

- **Fixed** [TS] added types for default values.
- **Fixed** Fixed set displayedPeriod for family pickers.

### @semcore/dropdown-menu

- **Fixed** Fixed typo in class names.

### @semcore/feedback-form

- **Fixed** Fixed placement warning tooltip for small screens.

### @semcore/input

- **Fixed** Changed height of the inner real input to fix horizontal display with adjacent elements.

### @semcore/textarea

- **Fixed** [TS] Fixed type onChange for ITextareaProps.

### @semcore/time-picker

- **Changed** Changed height dropdown from 240px to 180px.

## [7.1.1] - 2021-08-09

### @semcore/badge

- **Changed** Changed line-height value

### @semcore/base-trigger

- **Fixed** [ts] correct types.

### @semcore/d3-chart

- **Fixed** [ts] correct types.

### @semcore/errors

- **Fixed** [TS] fixed types.

### @semcore/feature-popover

- **Fixed** [ts] correct types.

### @semcore/feedback-form

- **Fixed** [ts] correct types.

### @semcore/pagination

- **Fixed** [ts] corrected types for Value, Addon in Pagination. PageInput.

### @semcore/radio

- **Fixed** [ts] correct types.

### @semcore/select

- **Fixed** [ts] correct types.

### @semcore/slider

- **Fixed** [ts] correct types.

### @semcore/tab-line

- **Fixed** [ts] correct types.

### @semcore/tag

- **Added** Added line-height value

### @semcore/typography

- **Fixed** [ts] correct types.

## [7.1.0] - 2021-07-30

### @semcore/date-picker

- **Fixed** [TS] fixed types.
- **Fixed** Added styles for element today in Calendar.
- **Fixed** Fixed show title for MonthRangePicker.

### @semcore/feature-popover

- **Changed** Replace animation from package react-transition-group to @semcore/animation.

### @semcore/icon

- **Fixed** Fixed set style which render useBox.
- **Changed** Remove from HTML for svg don't used attributes.
- **Changed** Added propsForElement for set props to svg.

### @semcore/notice-bubble

- **Added** visible property can run in uncontrolled mode
- **Changed** Number of simultaneous notifications can be more than one

### @semcore/project-create

- **Changed** Updated version @semcore/spin-container.

### @semcore/select

- **Fixed** Fixed set value for Select. InputSearch.
- **Changed** [TS] Added type null for value prop in Select.
- **Changed** Fixed warning in console for InputSearch.

## [7.0.0] - 2021-07-12

### @semcore/accordion

- **Fixed** Add default type for generic value

### @semcore/animation

- **Fixed** [TS] fixed export components.

### @semcore/carousel

- **Added** [A11Y] Added support to work Carousel. Next, Carousel. Prev with keyboard.

### @semcore/data-table

- **Added** [A11Y] Added support keyboard for sortable column.

### @semcore/date-picker

- **Fixed** Сorrect access to properties from getters function

### @semcore/dot

- **Fixed** Fixed animation Dot.

### @semcore/dropdown-menu

- **Changed** Changed tabIndex to 0 and styles for DropdowmMenu. Popper.

### @semcore/errors

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

### @semcore/feature-popover

- **Changed** Replace animation from package `react-transition-group` to `@semcore/animation`.

### @semcore/feedback-form

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.
- **Changed** [TS] Rewrite code from TS to JS.

### @semcore/flags

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

### @semcore/fullscreen-modal

- **Changed** Rewrite code from TS to JS.

### @semcore/icon

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

### @semcore/modal

- **Changed** [TS] rewrite code from ts to js.
- **Changed** [A11Y] added role for Window and aria-label for Close and Window.

### @semcore/notice

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.
- **Changed** [A11Y] added role for Alert and aria-label for Close.

### @semcore/notice-bubble

- **BREAK** Replace animation package from react-transition-group to @semcore/animation
- **BREAK** Remove property offset and added Box inside NoticeBubbleContainer
- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.
- **Changed** [TS] rewrite code from TS to JS.
- **Changed** [A11Y] added role for Alert and aria-label for Close.

### @semcore/pills

- **Fixed** Add default type for generic value

### @semcore/popper

- **Fixed** Fixed cjs build package.
- **Changed** Improved render performance

### @semcore/progress-bar

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.
- **Changed** [TS] rewrite code from TS to JS

### @semcore/project-create

- **Changed** Updated version `@semcore/spin-container`.

### @semcore/select

- **Fixed** Fixed set theme for Select. OptionCheckbox.
- **Fixed** Add default type for generic value

### @semcore/side-panel

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

### @semcore/spin-container

- **BREAK** Replace animation from package react-transition-group to @semcore/animation.
- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.
- **Changed** [TS] rewrite code from TS to JS.

### @semcore/tab-line

- **Fixed** Add default type for generic value

### @semcore/tab-panel

- **Fixed** Add default type for generic value

### @semcore/table

- **Added** [A11Y] Added support keyboard for sortable column.

### @semcore/tag

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.
- **Changed** Rewrite from TS to JS code.

### @semcore/widget-empty

- **Fixed** [TS] fixed types.

## [6.0.0] - 2021-06-21

### @semcore/accordion

- **Changed** Fix TS type

### @semcore/base-trigger

- **Changed** Rewrite code from TS to JS 🧑‍💻
- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

### @semcore/d3-chart

- **Added** Added Venn chart.

### @semcore/date-picker

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.
- **Changed** Added support keydown arrows for choose date to calendar.

### @semcore/divider

- **Changed** Rewrite code from TS to JS 🧑‍💻
- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

### @semcore/dot

- **Changed** Rewrite code from TS to JS 🧑‍💻
- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

### @semcore/dropdown

- **Added** Support keydown Enter and Space for open Popper.
- **Added** Logic checked interactive trigger from DropdownMenu.
- **Fixed** Fix TS type

### @semcore/dropdown-menu

- **Fixed** Fix TS type
- **Changed** Moved logic for checking interactive trigger to Dropdown.

### @semcore/input-number

- **BREAK** Replaced internal representation with native input(type=number).
- **BREAK** Changed type for value to string.
- **Fixed** Fixed the js problem with the remainder of division.
- **Added** [A11Y] added aria-label for buttons in `InputNumber.Controls`

### @semcore/pagination

- **Changed** Fixed ts type for Pagination.
- **Changed** Added aria-label for child components FirstPage, PageInput

### @semcore/pills

- **Changed** Rewrite code from TS to JS 🧑‍💻

### @semcore/popper

- **Fixed** Fixed forwarding properties to the Box in Popper. Popper.
- **Fixed** Fixed set prop returnFocus for Focus-Lock
- **Fixed** Fix TS type
- **Fixed** [A11] Fixed set aria-pressed for Popper. Trigger.

### @semcore/select

- **Fixed** Fix TS type
- **Fixed** Fixed ts type for Select.
- **Fixed** Fixed paddings in InputSearch.

### @semcore/switch

- **Changed** [A11Y] added `role="switch"` and support the Enter or Space key for used to toggle between a checked or unchecked
- **Changed** [TS] Rewrite code from TS to JS.

### @semcore/tab-line

- **Changed** Rewrite code from TS to JS 🧑‍💻

### @semcore/tab-panel

- **Changed** Rewrite code from TS to JS 🧑‍💻

### @semcore/textarea

- **Changed** [TS] Rewrite code from TS to JS.

### @semcore/time-picker

- **Added** [A11] Added aria-label for Timepicker. Hours, Timepicker. Minutes.

### @semcore/widget-empty

- **Added** Added tag-cloud illustration
- **Changed** Rewrite code from TS to JS 🧑‍💻

## [5.1.0] - 2021-05-25

### @semcore/accordion

- **Changed** Rewrite code from TS to JS 🧑‍💻

### @semcore/core

- **Changed** Extended type for Root

### @semcore/d3-chart

- **Fixed** Fix TS type

### @semcore/date-picker

- **Fixed** Fixed short display date for identity months for Trigger.

### @semcore/dropdown

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.

### @semcore/dropdown-menu

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.

### @semcore/feature-popover

- **Changed** The style processing system has been changed.
- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.

### @semcore/neighbor-location

- **Added** Added the ability to add a root tag
- **Changed** Rewrite code from TS to JS 🧑‍💻

### @semcore/popper

- **Fixed** Add type for handlers for render function
- **Fixed** Fix TS type
- **Fixed** Fix position arrow after change version popperjs.
- **Changed** Rewrite code from TS to JS 🧑‍💻

### @semcore/scroll-area

- **Fixed** Add import type for ResizeObserver

### @semcore/select

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

### @semcore/spin

- **Fixed** Fixed animation
- **Changed** Rewrite code from TS to JS 👩‍💻

### @semcore/time-picker

- **Changed** Rewrite code from TS to JS 🧑‍💻

### @semcore/tooltip

- **Changed** Rewrite code from TS to JS 🧑‍💻
- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

## [5.0.0] - 2021-04-29

### Global

- **Changed** Version of dependence @semcore/core has been changed to 1.11.
- **Changed** Improved performance. Removed one component wrapper.
- **Changed** The style processing system has been changed.
- **Changed** Removed the ability to apply media styles via a plugin babel-plugin-react-semcore.

### @semcore/base-trigger

- **Changed** Changed line-height value

### @semcore/button

- **Changed** Changed line-height value

### @semcore/chart

- **Changed** Changed line-height value

### @semcore/core

- **Added** Added Root type for babel-plugin-root.
- **Added** Added a new system for processing styles.

### @semcore/feedback-form

- **Changed** Up version @semcore/notice in dependence for package.

### @semcore/format-text

- **Changed** Resized bullet points in li

### @semcore/icon

- **Added** Added control with keyboard for all icons including prop interactive.
- **Added** Added new icon SharedToUser.

### @semcore/input

- **Changed** Changed line-height value

### @semcore/input-tags

- **Added** Added line-height value

### @semcore/modal

- **Changed** Changed media value to match breakpoints.

### @semcore/notice-bubble

- **Changed** Changed media value to match breakpoints.

### @semcore/pills

- **Changed** Changed line-height value

### @semcore/popper

- **Added** Added functions setTrigger, setPopper in context for Popper.
- **Fixed** Fixed the setting of attributes in HTML.

### @semcore/product-head

- **Changed** Changed media value to match breakpoints.

### @semcore/tab-line

- **Added** Added support accessibility.
- **Fixed** Fixed calculate size for Tabline. Item when value don't change.
- **Changed** Changed line-height value

### @semcore/tab-panel

- **Added** Added support accessibility.
- **Changed** Changed line-height value

### @semcore/time-picker

- **Added** Added type="button" for controls TimePicker. Format.

### @semcore/tooltip

- **Added** Added role tooltip

### @semcore/utils

- **Added** Added function enhance a11yEnhance.
- **Changed** Changed breakpoints value.
- **Changed** Added processing forwardRef for assignProps.
- **Changed** Removed the ability to apply media variables.

## [4.0.0] - 2021-04-05

### @semcore/breadcrumbs

- **Fixed** Added aria-label for Breadcrumbs.
- **Fixed** Changed default tag li to div for wrap separator in Breadcrumbs. Item.

### @semcore/chart

- **Changed** Optimized the code for venn chart.

### @semcore/data-table

- **Fixed** Fixed automatic set property flexBasis for DataTable. Column.

### @semcore/date-picker

- **Added** Added support two languages Korean, Vietnamese.
- **Added** Added supported react@17.
- **Fixed** Fixed set weekStart for component Calendar. Now you can change weekStart for global object Ls.
- **Fixed** Fixed display if one day is selected and if the same month of a different year is selected.

### @semcore/errors

- **Added** Added support two languages Korean, Vietnamese.

### @semcore/flex-box

- **Fixed** [TS] Fixed type boxSize, value content-box set browser by default.
- **Fixed** [Box] Added change CSS styles after change value by props top, left, right, bottom.

### @semcore/icon

- **Changed** Update icons Semrush, TwitterSemrush, FacebookSemrush, LinkedInSemrush.

### @semcore/notice

- **BREAK** Removed global styles
- **BREAK** Removed styles for media queries.
- **BREAK** Replace animation package from react-transition-group to @semcore/animation
- **BREAK** Update property theme, now this property can get any themes
- **BREAK** Added property use
- **BREAK** Update icon for Notice. IconClose

### @semcore/outside-click

- **Added** Added supported react-dom@17.

### @semcore/pagination

- **Added** Added support two languages Korean, Vietnamese.

### @semcore/portal

- **Added** Added supported react-dom@17.

### @semcore/project-create

- **Added** Added support two languages Korean, Vietnamese.

### @semcore/scroll-area

- **Added** Added supported react-dom@17.

### @semcore/table

- **Fixed** Fixed color Cell for hover in Cell and Row with theme="default"

### @semcore/time-picker

- **Changed** Changed view TimePicker. Format, now view don't have icons TimeNight, TimeDay.

### @semcore/utils

- **Fixed** Update function opacity, now this function can set opacity for rgb color.
- **Changed** [TS] Update types interface IWithI18nEnhanceProps.

### @semcore/widget-empty

- **Added** Added support two languages Korean, Vietnamese.

## [3.0.0] - 2021-02-16

### @semcore/accordion

- **Changed** Update version package animation.

### @semcore/animation

- **Fixed** Fixed bubbling call handlers onAnimationStart, onAnimationEnd from inside components.

### @semcore/base-trigger

- **Fixed** Fixed color spinner for ButtonTrigger.

### @semcore/breakpoints

- **Added** Initial release

### @semcore/carousel

- **Added** Added support touch event for change to slide.
- **Added** Added support control mod for change property index ``.
- **Added** Added style folder with CSS in build folder lib.
- **Fixed** [ts] fixed all types of components inside package.

### @semcore/chart

- **Added** Added supported react@17.
- **Fixed** [ts] fixed types for function timeFormat.

### @semcore/core

- **Added** Added support custom enhancement.

### @semcore/data-table

- **Added** Added style folder with CSS in build folder lib.
- **Fixed** Removed calculation min width head and body because this is caused bugs.

### @semcore/date-picker

- **Added** Added supported react@17.

### @semcore/errors

- **Added** Added supported react@17.

### @semcore/grid

- **BREAK** Change the responsive breakpoint from 992px to 1184px.
- **Added** Added alternative API for span and offset.
- **Added** Added breakpoint xs.

### @semcore/icon

- **Added** Added new icon VideoStop.
- **Added** Added new color icon GitHub.
- **Added** Added new icon GoogleAnalytics4 for 4 version.

### @semcore/input

- **Fixed** Fixed type of second argument(event) for onChange prop

### @semcore/outside-click

- **Changed** Changed mouse event from click to mouseup for stable performance.
- **Added** Added supported react-dom@17.

### @semcore/portal

- **Added** Added supported react-dom@17.

### @semcore/scroll-area

- **Added** Added supported react-dom@17.

### @semcore/select

- **Fixed** Fixed to show components for tag in Select. Trigger, example <Select. Trigger tag={FilterTrigger}

### @semcore/textarea

- **Fixed** Updated padding to be better ☺️

### @semcore/utils

- **Added** Added vars for media query.

## [2.4.0] - 2020-12-18

### Global

- **Added** Added supported react@17.

### @semcore/animation

- **Fixed** Fixed a bug in determining the height in Collapse.

### @semcore/data-table

- **Added** Release library

### @semcore/feature-popover

- **Fixed** Disabled flip behavior on container overflow

### @semcore/notice-bubble

- **Fixed** Сomponent has become friendlier to SSR. Replace random generate number to get uid from function useUID.

### @semcore/popper

- **Fixed** Сomponent has become friendlier to SSR. Replace random generate number to get uid from function useUID.

### @semcore/skeleton

- **Fixed** Сomponent has become friendlier to SSR. Replace random generate number to get uid from function useUID.

### @semcore/tab-line

- **Added** Added ResizeObserver for update style tab when used dynamic data.
- **Fixed** Uptimize animation change position active tab.

### @semcore/table

- **Fixed** Fixed show secondary theme for Table.

### @semcore/utils

- **Added** Added enhance for set uid and useUID to set random numbers.

## [2.3.0] - 2020-12-04

### @semcore/carousel

- **Added** Release library

## [2.2.0] - 2020-12-04

### @semcore/animation

- **Fixed** Fixed a bug in determining the height in Collapse.

### @semcore/button

- **Fixed** My little fix build 😬

### @semcore/checkbox

- **Added** Added active invalid state.

### @semcore/core

- **Added** Add shared types.

### @semcore/data-table

- **Fixed** Replace special characters in column names because they apply as CSS variables.
- **Changed** Added warning for deprecated prop 'sticky'.
- **Changed** Replaced title prop with children parse for group column.

### @semcore/flex-box

- **Added** Added new property: zIndex.
- **Changed** Moved flex property from Flex to Box.

### @semcore/input-tags

- **Fixed** Fixed cursor position during tag editing

### @semcore/modal

- **Fixed** Fixed set autofocus/focus for elements inside Modal.

### @semcore/notice

- **Fixed** Fixed top margin of Notice. Actions

### @semcore/pills

- **Fixed** Fixed disabled pills styles

### @semcore/popper

- **Added** Added the ability to use one `with multiple`
- **Fixed** Fixed import paths from @popperjs.
- **Fixed** Refactor modifier arrowOffset that calculates arrow position.
- **Changed** Removed the display of the popper by focus when navigating from the keyboard, it caused many bugs 🤷‍♂️

### @semcore/scroll-area

- **Fixed** Fixed problem used ScrollArea for SSR.

### @semcore/select

- **Added** Added hidden input for correct work of forms
- **Fixed** Fixed export SelectOption
- **Fixed** Scroll to the first selected option in multiselect instead of the last
- **Changed** InputSearch moved out of Select

### @semcore/table

- **Fixed** Fixed move props position in component Box.

## [2.1.0] - 2020-11-09

### Global

- **Fixed** Added the placeholder for ID style tag to improve collision protection.

### @semcore/accordion

- **Fixed** Added null ts type for value.
- **Fixed** Added keyboard interaction for Toggle.

### @semcore/carousel

- **Added** Initial release

### @semcore/data-table

- **Added** Set min-width for Head and Body, which calculate from width Cell
- **Fixed** Set size width column in CSS variable Table

### @semcore/date-picker

- **Fixed** Getting options from dayjs for current localization.

### @semcore/flex-box

- **Added** Added new property: postion, top, left, right, bottom.

### @semcore/icon

- **Added** Added new icon GlobeAlt.

### @semcore/scroll-area

- **Fixed** [TS] fixed types for ScrollArea. Bar. Slider

### @semcore/sticky

- **Changed** Update package flex-box.

### @semcore/tab-line

- **Fixed** Fixed set indicator for Tabline. Item wrapped Tooltip.

### @semcore/tag

- **Added** Added new warning theme

## [2.0.0] - 2020-10-16

### Global

- **Fixed** fixed wrong path for ES6 build

### @semcore/accordion

- **BREAK** Remove wrapper node for Accordion.
- **BREAK** Remove style for Trigger and rename in Toggle.
- **BREAK** Rename Content to Collapse.
- **BREAK** Remove margin for Chevron.
- **BREAK** Remove export AccordionItem.
- **BREAK** Remove prop selectedValues.
- **BREAK** Change animation way.
- **Added** Added generic for better value and onChange typings
- **Fixed** Bubbling event from interaction components inside Accordion. Item. Content for listener onChange in Accordion
- **Changed** Update @semcore/core version to ^1.8

### @semcore/animation

- **Added** Add Collapse animation.

### @semcore/breadcrumbs

- **Fixed** Remove set CSS property max-width for Breadcrumbs. Item

### @semcore/button

- **Added** Added alternative API for inserting Addon.

### @semcore/chart

- **Fixed** Fixed "any" types for some charts.
- **Fixed** Render label in Tooltip for first dot in chart.

### @semcore/core

- **Added** Added generic type PropGetterFn to describe prop-getters
- **Fixed** Fixed transfer of many arguments to handlers

### @semcore/data-table

- **Added** Add prop active for Row.
- **Changed** Changed type for prop sort.

### @semcore/date-picker

- **Fixed** Add margin bottom for the block with periods

### @semcore/drag-and-drop

- **Fixed** TS property noDrop became not requered for IDraggableProps.

### @semcore/dropdown

- **Fixed** Add missing TS type properties in context

### @semcore/dropdown-menu

- **Fixed** Fixed possible styles collisions between components with different versions, but same styles
- **Changed** Update @semcore/core version to ^1.8

### @semcore/feature-popover

- **Fixed** Fixed possible styles collisions between components with different versions, but same styles
- **Changed** Update @semcore/core version to ^1.8

### @semcore/fullscreen-modal

- **Fixed** Fixed show two close icon in preview FullscreenModal
- **Fixed** Fixed offset right for FullscreenModal. Close

### @semcore/icon

- **Added** Added new icon color/WhatsApp.

### @semcore/input-mask

- **BREAK** Property placeholderChar, it is everything have to use `\_`, because mask show in value to input
- **Added** Manage cursor position for InputMask. Value with show mask
- **Added** Export function getAfterPositionValue. It use when need to know where last symbol of value.
- **Fixed** Show mask for InputMask. Value when size input less than size mask

### @semcore/link

- **Added** Added alternative API for inserting Addon.

### @semcore/notice-bubble

- **Fixed** generate CSS without collapsing property margin

### @semcore/pills

- **Added** Added alternative API for inserting Addon.
- **Added** Added generic for better value and onChange typings
- **Changed** Update @semcore/core version to ^1.8

### @semcore/popper

- **Added** Added generic for better value and onChange typings
- **Changed** Update @semcore/core version to ^1.8
- **Changed** Update dependency package @popperjs/core version from 2.4.0 to 2.5.3

### @semcore/radio

- **Fixed** Fixed getting the last argument(event) in the handler(onChange)

### @semcore/side-panel

- **Fixed** Fixed call onClose when used for click on page with SidePanel. Panel in inside ``.

### @semcore/tab-line

- **Added** Added alternative API for inserting Addon.
- **Added** Added generic for better value and onChange typings
- **Added** Animation for change position active Tab.
- **Changed** Update @semcore/core version to ^1.8

### @semcore/tab-panel

- **Added** Added alternative API for inserting Addon.
- **Added** Added generic for better value and onChange typings
- **Changed** Update @semcore/core version to ^1.8

### @semcore/tag

- **Added** Added alternative API for inserting Addon.
- **Changed** Removed neighbor-location package dependency

### @semcore/tooltip

- **Fixed** Fixed possible styles collisions between components with different versions, but same styles

### @semcore/typography

- **Fixed** Set props fontSize, lineHeight for componentText. Now it independent from prop size.
- **Fixed** Problem use prop noWrap for List. Item. Now text reduce in ellipsis for ``

### @semcore/utils

- **Fixed** Revert move .d.ts files because TypeScript does not see types on import.
- **Fixed** Change "any" type for createHoc function
- **Changed** Build changed from rollup to babel
- **Changed** Move .d.ts files from /lib to /lib/types directory

## [1.2.1] - 2020-09-08

### Global

- **Fixed** Fixed possible styles collisions between components with different versions, but same styles

### @semcore/base-trigger

- **Fixed** Flag sideEffects now contain list of files with side effects

### @semcore/chart

- **Fixed** Flag sideEffects now contain list of files with side effects

### @semcore/date-picker

- **Fixed** Flag sideEffects now contain list of files with side effects
- **Fixed** Added flag sideEffects: false to package.json

### @semcore/divider

- **Added** Added Divider auto size height for vertical orientation, this fixed show <Divider orientation="vertical"/> in flex

### @semcore/errors

- **Fixed** Flag sideEffects now contain list of files with side effects
- **Fixed** Added flag sideEffects: false to package.json

### @semcore/feature-popover

- **Fixed** Disabled focus trap, for support normal work interactive components when popper show.

### @semcore/flex-box

- **Fixed** Flag sideEffects now contain list of files with side effects
- **Fixed** Added flag sideEffects: false to package.json

### @semcore/notice

- **Fixed** Flag sideEffects now contain list of files with side effects
- **Fixed** Added flag sideEffects: false to package.json

### @semcore/notice-bubble

- **Fixed** Flag sideEffects now contain list of files with side effects
- **Fixed** Added flag sideEffects: false to package.json

### @semcore/pagination

- **Fixed** Fixed update value in input page, when update currentPage property

### @semcore/product-head

- **Fixed** Flag sideEffects now contain list of files with side effects
- **Fixed** Added flag sideEffects: false to package.json

### @semcore/skeleton

- **Fixed** Flag sideEffects now contain list of files with side effects
- **Fixed** Added flag sideEffects: false to package.json

### @semcore/typography

- **Fixed** Flag sideEffects now contain list of files with side effects
- **Fixed** Added flag sideEffects: false to package.json

### @semcore/widget-empty

- **Fixed** Flag sideEffects now contain list of files with side effects
- **Fixed** Added flag sideEffects: false to package.json

## [1.2.0] - 2020-09-02

### @semcore/core

- **Added** Добавлена возможность создавать generic-компоненты с помощью createComponent
- **Fixed** Исправлена типизация второго аргумента (handlers) render-функций компонентов
- **Fixed** Исправлено объединение prop-getter'ов потомка и родителя в рендер-функциях компонентов

### @semcore/input-tags

- **Added** Добавили тип InputTagsSize для размеров компонента
- **Fixed** Поправили отображение для динамически меняющегося placeholder для InputTags. Value
- **Fixed** Поправили расположение по вертикали для InputTags. Value

### @semcore/select

- **Added** Добавлен generic, задающий тип value и аргументу ф-ции onChange
- **Fixed** Исправлен тип SelectValue
- **Fixed** Исправлена типизация второго аргумента (handlers) render-функции
- **Changed** Поднята версия @semcore/core до ^1.7

### @semcore/switch

- **Fixed** Исправили баг в поведении uncontrolled режима при передаче checked в Switch. Value

### @semcore/table

- **Fixed** убрали возможность отображения ScrollArea. Bar по вертикали для Table. StickyHead. Это поведение считается недопустимым для шапки таблицы.

### @semcore/widget-empty

- **Added** Добавлено новое изображение deleted-page
- **Changed** Изменены изображения other-data, congrats

## [1.1.0] - 2020-08-18

### @semcore/base-trigger

- **Added** Добавили новый триггер LinkTrigger
- **Added** Добавили состояние loading для ButtonTrigger

### @semcore/chart

- **Fixed** Исправлен warning компонента Legend о не валидных атрибутах, попадающих на DOM-элемент

### @semcore/counter

- **Added** Счетчик – это элемент, который показывает количество.

### @semcore/input-tags

- **Fixed** Поправили установку курсора в поле ввода

### @semcore/modal

- **Changed** Логика по отключению скролла страницы перенесена в хук usePreventScroll
- **Changed** Поднята версия @semcore/utils

### @semcore/notice-bubble

- **Fixed** Поправили рендер NoticeBubbleWarning при инициализации через NoticeBubbleManager

### @semcore/pills

- **Changed** Добавлен line-height для Addon для корректного выравнивания при использовании текста(например счетчика).

### @semcore/popper

- **Added** Зависимость от neighbor-location для обнуления расположения соседних элементов внутри Popper. Popper.
- **Fixed** Исправлены ts типы для offset

### @semcore/scroll-area

- **Changed** Убрали overflow: hidden с ScrollArea, это свойство не использовалось.

### @semcore/side-panel

- **Added** SidePanel — компонент для отображения выезжающей панели (справа, снизу или слева). Иногда зовем его " шторкой"

### @semcore/table

- **Added** Добавили box-sizing: border-box для таблицы, это решило проблему отображения скролла, когда контента не много
- **Fixed** Исправили отображение активной ячейки th
- **Fixed** Исправили выравнивание контента в ячейках через свойство textAlign
- **Changed** Переписали стили со встраиваемого CSS in JS на новый синтаксис, такой же как у всех компонентов

### @semcore/typography

- **Fixed** Исправлены не работающие props fontSize и lineHeight у компонента Text

### @semcore/utils

- **Added** Добавлена функция brightness в color для вычисления контраста
- **Added** Добавлен hook usePreventScroll, блокирующий скролл страницы
- **Added** Добавилась возможность передавать ref в element для useEventListener.

## [0.0.1] - 2020-07-27

### Global

- **Added** Initial release
