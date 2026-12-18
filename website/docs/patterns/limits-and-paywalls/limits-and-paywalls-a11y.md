---
title: Limits and paywalls
tabs: Design('limits-and-paywalls'), A11y('limits-and-paywalls-a11y'), API('limits-and-paywalls-api'), Changelog('limits-and-paywalls-changelog')
---

## What components have

### Keyboard support

Limit components don't have their own keyboard interactions. See detailed information about the keyboard support for all clickable elements in the [Keyboard control guide](/core-principles/a11y/a11y-keyboard).

- **Limit dropdown** has the same keyboard support as [Dropdown](/components/dropdown/dropdown-a11y).
- **Limit modal window** has the same keyboard support as [Modal](/components/modal/modal-a11y).

### Roles and attributes

The following list describes roles and attributes that the components already have.

Table: Roles and attributes

| Component                                   | Attribute                                       | Usage                                                                                                         |
| ------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Limit usage meter                           | `role="meter"`                                  | Identifies the element as a scalar value within a known range.                                                |
|                                             | `aria-labelledby`                               | Refers to the feature name, which serves as the accessible name of the meter.                                 |
|                                             | `aria-valuemin`, `aria-valuemax`, `aria-valuenow` | Define the minimum, maximum, and current values of the meter.                                               |
|                                             | `aria-valuetext`                                | Defines the human-readable value: "{value} of {max} used".                                                    |
| `LimitsNotice`, `LimitsDemoReportNotice`    | `role="region"`                                 | Defines an ARIA landmark, allowing quick navigation to the element.                                           |
|                                             | `aria-labelledby`                               | Refers to the title of the notice, which serves as the accessible name of the region.                         |
| Close button of `LimitsNotice`              | `aria-label="Close notification"`               | Defines the accessible name for the **Close** button.                                                         |
| `LimitsDropdownContent`                     | `role="dialog"`                                 | Comes from [Dropdown](/components/dropdown/dropdown-a11y). Identifies the dropdown as a dialog.               |
| Info button of the trust line               | `aria-label="Cancellation details"`             | Defines the accessible name for the button and the tooltip with cancellation details.                         |
| Info button of `SeamlessPurchaseNotice`     | `aria-label="How today's charge is calculated"` | Defines the accessible name for the button and the tooltip with price details.                                |
| Limit overlay                               | `role="region"`                                 | Defines an ARIA landmark, allowing quick navigation to the element.                                           |
|                                             | `aria-labelledby`                               | Refers to the title of the overlay, which serves as the accessible name of the region.                        |
| Limit modal window                          | `role="dialog"`                                 | Comes from [Modal](/components/modal/modal-a11y). Identifies the element as a dialog.                         |
|                                             | `aria-labelledby`                               | Refers to the title of the modal window, which serves as its accessible name.                                 |

## Considerations for designers and developers

### Attributes

The following list describes attributes that you can change or need to set in your interface.

Table: Attributes you can change or set

| Component                                      | Attribute                         | Usage                                                                                                                                                                                         |
| ---------------------------------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Back button of `LimitsDemoReportNotice`        | `aria-label`                      | Defines the accessible name for the **Back** button. By default, it's `"Back"`. You can change it with the `backLabel` property, for example, to name the page the button leads to.          |
| `Dropdown.Popper` with `LimitsDropdownContent` | `aria-label` or `aria-labelledby` | Defines an accessible name for the dropdown. It isn't set by default. We recommend using `aria-labelledby` connected to the dropdown trigger, as described in [Dropdown](/components/dropdown/dropdown-a11y). |
| Title of Limit overlay                         | `h`                               | Make sure to set the heading level that fits into the heading hierarchy of your page.                                                                                                        |
| Titles of the tier cards in Limit overlay      | `h`                               | Make sure to set the heading level that fits into the heading hierarchy of your page.                                                                                                        |

### Titles

The title of a limit notice, demo report notice, limit overlay, and limit modal window serves as its accessible name. Make sure the title describes the situation clearly.

Avoid showing several limit messages with the same title on one page. Users of assistive technologies navigate between regions by their names, and regions with the same names are hard to tell apart.

### Limit context

When there's no room for a full explanation and you use an icon-only button with the `Info` icon, always give the button an accessible name with `aria-label`.

### Warning state

Don't rely on color alone. The red color of the limit usage meter in the warning state is always accompanied by the "{value} of {max} used" text.

### Call to action

Make the CTA text understandable out of context, for example, "Upgrade to Guru" instead of "Upgrade". Screen reader users often navigate through the list of buttons and links on the page.

## Other recommendations

Find more accessibility recommendations in the common [Accessibility guide](/core-principles/a11y/a11y).
