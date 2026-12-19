---
title: Link
fileSource: link
tabs: Design('link'), A11y('link-a11y'), API('link-api'), Examples('link-code'), Changelog('link-changelog')
---

<Playground for="Link" />

## Description

**Link** is a component used to create clickable links that lead to other web pages or elements. Links can be internal (within the same website) or external. It's a "quiet request" (visually subtle) control according to the [Visual loudness scale](/core-principles/visual-loudness-scale/visual-loudness-scale) guide.

## Appearance

Link has 4 standard themes: `default`, `light`, `accent`, and `invert`.

Table: Link themes

| Theme   | Appearance example            | Usage                                                                                                                                                                                                                         |
| ------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default | ![](static/default-theme.png) | Default link style for most cases.                                                                                                                                                                                            |
| Light   | ![](static/light-theme.png)   | Secondary style for links that have less priority within the content block or page.                                                                                                                                           |
| Accent  | ![](static/accent-theme.png)  | Links that help the user accomplish important tasks. Use sparingly, make sure there's no more than one or two accent links within the same content block. Avoid using this theme for repeating links, for example, in tables. |
| Invert  | ![](static/invert-theme.png)  | Use on dark or colored backgrounds.                                                                                                                                                                                           |

### Sizes and margins

You can add addons before and after the link text. Addons always have a 4px margin from the link text.

- The icon should represent the action that will be performed by the link.
- If clicking the link with an icon triggers a time-consuming process, you can replace the icon with the [Spin](/components/spin/spin) component.

Table: Link text and addon sizes and margins

| Text size                               | Appearance example     | Icon size |
| --------------------------------------- | ---------------------- | --------- |
| 12-16px (`--fs-100`-`--fs-300` tokens)  | ![](static/link-m.png) | M         |
| 20px and bigger (from `--fs-400` token) | ![](static/link-l.png) | L         |

## Grouped links

For links placed in one line, maintain a margin between them that's a multiple of 4px:

- 20px for sufficient space
- 12px for limited space

![](static/link-margin.png)

## Interaction

Table: Default link states

| State           | Appearance                           | Description                                                                                                                          |
| --------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Normal          | ![](static/default.png)              | `Default` and `Invert` links are underlined, while `Light` and `Accent` aren't.                                                      |
| Hover/Active    | ![](static/hover-active.png)         | All links become underlined on hover, regardless of theme.                                                                           |
| Disabled        | ![](static/disabled.png)             | The component's opacity changes to `--disabled-opacity`. Use this state sparingly and make sure it's clear why the link is disabled. |
| Visited         | ![](static/default-visited.png)      | The link uses the `--text-link-visited` token for color. This state is optional.                                                     |
| Visited (hover) | ![](static/hover-active-visited.png) | The link uses the `--text-link-visited` token for color and displays a solid underline on hover. This state is optional.             |

<!--
Hided this section because it's for the dark theme.

### Link invert

| State         | Appearance                                               | Description                                                                                                                                                                                   | Cursor    |
| ------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Normal        | ![normal](static/default-invert.png)                     | Link has `--blue-200` color, without underline.                                                                                                                                               | `pointer` |
| Active/hover  | ![hover](static/hover-active-invert.png)                 | Link changes its color to `--blue-300`. A solid underline appears. If the link is used together with the icon, then the icon changes its color with the text – they have the same active zone. | `pointer` |
| Disabled      | ![hover](static/disabled-invert.png)                     | he component changes its transparency from 100% to 30%. Use this state as a last resort and be sure to add tooltip with a message to the `disabled` link.                                     | `pointer` |
| visited       | ![visited](static/default-invert-visited.png)            | Link has `--purple-500` color. This state is an optional.                                                                                                                                     | `pointer` |
| visited hover | ![visited-hover](static/hover-active-invert-visited.png) | Link has `--purple-500` color with a solid underline. This state is optional.                                                                                                                 | `pointer` | -->

### Link text and target zone

::: tip
_Link sizes should be generous. Large link sizes make it easier for users with low coordination or on mobile devices to activate links. Link size consideration is most important for links that aren't contained within blocks or paragraphs of text, such as call to action links. Links should be at least 44px wide and 22px tall._

_Links shouldn't be too large on mobile. Very large links that take up much of the viewport can be accidentally activated, such as when a user touches the screen to scroll up or down._

[Yale University article about the accessible links](https://usability.yale.edu/web-accessibility/articles/links#other-design-considerations)
:::

Link text should clearly indicate where the link leads to. Use an infinitive form ("What should be done?") for the link text.

![](static/name-example-1.png)

![](static/name-example-2.png)

Avoid using very short link names as they can be difficult to click. If the link is still very short, increase its target area.

![](static/name-example-3.png)

Always include quotation marks within the link.

![](static/name-example-4.png)

If a sentence ends with an email, URL, or domain link, omit the period in the end of the sentence. Users often select and copy addresses, and may accidentally include the period.

![](static/name-example-5.png)

Avoid putting punctuation marks in link text, except when the entire sentence is a link.

In lists, it's recommended to make the entire line a link to reduce visual clutter and improve click ability.

![](static/name-example-6.png)

If a link spans two lines, ensure that the cursor remains consistent throughout the interline area by using `display: block`.

![](static/name-example-7.png)

## Default link or ButtonLink?

::: tip
For more information refer to [ButtonLink](../button/button.md#button-with-link-styles).
:::

- Default link is suitable for going to a page, either internal (within domain) or external, opening an email address or download a file.
- `ButtonLink` can be used in cases where you'd normally use a button, but there's not enough space. Such cases are: reloading the page, updating data in a widget, opening a dialog or a dropdown, and so on.

Table: How to choose what type of link you should use

| Action on the page                     | Default link | ButtonLink |
| -------------------------------------- | ------------ | ---------- |
| Internal transition                    | ✅           | ❌         |
| External transition                    | ✅           | ❌         |
| Clickable email                        | ✅           | ❌         |
| Reloading the page                     | ❌           | ✅         |
| Updating data in a small block/widget  | ❌           | ✅         |
| Updating data in a table row           | ❌           | ✅         |
| Opening a modal window                 | ❌           | ✅         |
| Opening a dropdown                     | ❌           | ✅         |
| Opening an accordion                   | ❌           | ✅         |
| Opening the full text on the same page | ❌           | ✅         |
| `DescriptionTooltip` on click          | ❌           | ✅         |

## Links in tables

- Use [tertiary buttons](/components/button/button) in tables whenever there's enough space. If the space is limited, you can use [ButtonLink](../button/button.md#button-with-link-styles) instead.
- In table rows, use 14px links. If the link is a URL leading to an external page, include the `LinkExternal` icon with M size and `--icon-secondary-neutral` color next to it. Ensure it has a `margin-left: var(--spacing-1x)`.

![](static/table-yes-no.png)

## External links

Links that lead to external domains automatically display the external indicator and open in a new tab. You don't need to set this manually in most cases, but if necessary it can be done with the `isExternal` property.

There's an exception to that — links that look like URLs don't have the external indicator (but still open in a new tab).

Table: external and internal links

| Case                                                   | Appearance example                 | Description                                                                                                               |
| ------------------------------------------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Link leads to an external website                      | ![](static/external.png)           | Link text doesn't start with `https`. Link has an arrow indicator on the right.                                           |
| Link leads to an external website and looks like a URL | ![](static/external-url.png)       | Link text starts with `https`. There's no arrow indicator. Link **should** lead to the displayed URL and not to a report. |
| Link leads to another page within the same website     | ![](static/internal.png)           | Link looks like text and doesn't have an indicator                                                                        |
| Link leads to a place within the same page             | ![](static/internal-same-page.png) | Link looks like text and doesn't have an indicator                                                                        |

## Usage in UX/UI

Avoid using the link component for text that doesn't lead to another page or perform an action to prevent misleading users.

![](static/yes-no-link.png)
