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
| Default | ![](static/default-theme.png){width=140} | Default link style for most cases.                                                                                                                                                                                            |
| Light   | ![](static/light-theme.png){width=140}   | Secondary style for links that have less priority within the content block or page.                                                                                                                                           |
| Accent  | ![](static/accent-theme.png){width=140}  | Links that help the user accomplish important tasks. Use sparingly, make sure there's no more than one or two accent links within the same content block. Avoid using this theme for repeating links, for example, in tables. |
| Invert  | ![](static/invert-theme.png){width=300}  | Use on dark or colored backgrounds.                                                                                                                                                                                           |

### Addons

You can add addons before and after the link text. Addons always have a 4px margin from the link text.

- The icon should represent the action that will be performed by the link.
- If clicking the link with an icon triggers a time-consuming process, you can replace the icon with the [Spin](/components/spin/spin) component.

## Grouped links

For links placed in one line, maintain a margin between them that's a multiple of 4px:

- 20px for sufficient space
- 12px for limited space

![](static/link-margin.png)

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

Use [tertiary buttons](/components/button/button) in tables whenever there's enough space. If the space is limited, you can use [ButtonLink](../button/button.md#button-with-link-styles) instead.

## External links

Links that lead to external domains automatically display the external indicator and open in a new tab. You don't need to set this manually in most cases, but if necessary it can be done with the `isExternal` property.

![](static/table-yes-no.png)

There's an exception to that — links that look like URLs don't have the external indicator (but still open in a new tab).

Table: external and internal links

| Case                                                   | Appearance example                 | Description                                                                                                               |
| ------------------------------------------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Link leads to an external website                      | ![](static/external.png)           | Link text doesn't start with `https`. Link has an arrow indicator on the right.                                           |
| Link leads to an external website and looks like a URL | ![](static/external-url.png)       | Link text starts with `https`. There's no arrow indicator. Link **should** lead to the displayed URL and not to a report. |
| Link leads to another page within the same website     | ![](static/internal.png)           | Link looks like text and doesn't have an indicator                                                                        |
| Link leads to a place within the same page             | ![](static/internal-same-page.png) | Link looks like text and doesn't have an indicator                                                                        |

## Usage in UX/UI

Avoid using the link component or its styles for text that doesn't lead to another page or perform an action to prevent misleading users.

![](static/yes-no-link.png)
