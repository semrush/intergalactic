---
title: ProductHead
fileSource: product-head
tabs: Design('product-head'), A11y('product-head-a11y'), API('product-head-api'), Examples('product-head-code'), Changelog('product-head-changelog')
---

## Description

**ProductHead** is a composed component placed at the top of a product or report. It shows where the user is and which entity they work with, and contains the main actions and global filters.

It's always positioned below the main Semrush header and searchbar.

## Component composition

![ProductHead parts with numbered legend](static/product-head-composition.png)

Table: ProductHead parts

| Part                  | Description                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------ |
| `ProductHead.Row`     | Row of the header. The header has up to three rows: product name, title with buttons, and filters.           |
| Product name          | Name of the product, for example, "Domain Overview". It has its own line above the title.                    |
| `Title`/Entity        | Entity the user works with: a domain, project, or keyword. If there's no entity, use the name of the page.   |
| `ProductHead.Links`   | Place for the **Send feedback** button.                                                                      |
| Back button           | (Optional) Returns the user to the previous level of the product.                                            |
| `ProductHead.Buttons` | (Optional) Main actions of the product or report.                                                            |
| `Info`                | (Optional) Row with global filters and additional information.                                               |
| `Info.Item`           | (Optional) One filter or one piece of information.                                                           |

## Appearance

### Margins and paddings

Set left and right paddings to `--spacing-8x`. The top margin is `--spacing-4x`, and the bottom margin is `--spacing-6x`.

![ProductHead outer margins and paddings](static/padding-left-right.png)

### Margins between elements

- Use `--spacing-2x` between rows and between buttons.
- Use `--spacing-6x` between items in the filter row.

![Margins between ProductHead elements](static/elements-margins.png)

## Product name and title

Place the product name and the entity on separate lines. Don't combine them in one line, as in "Domain Overview: website.com".

Don't use [Breadcrumbs](/components/breadcrumbs/breadcrumbs) in ProductHead. If users need to return to the previous level, add the back button.

### Back button

The back button is optional: each product team decides whether their product needs it. Place it to the left of the product name.

![ProductHead with back button](static/product-head-back-button.png)

### Long title

When the title doesn't fit in one line, clip it with an ellipsis. Keep a margin of `--spacing-6x` between the title and the buttons.

![Long title clipped with ellipsis](static/ellipsis-and-margin.png)

## Actions

### Send feedback

**Send feedback** is the only control in the top right corner of ProductHead. Don't place other links there, such as links to the user manual, news, or a product tour. We recommend moving them to another place, for example, to the menu of the **Settings** button below **Send feedback**.

::: tip
Use the [ButtonLink](/components/button/button#button-with-link-styles) component for **Send feedback**.
:::

### Buttons

Place the main actions to the right of the title. Use up to five buttons, including icon-only ones. If there are more, group the secondary actions in a [DropdownMenu](/components/dropdown-menu/dropdown-menu).

## Filters

### Number of filters

The recommended number of items in the filter row is three. Collapse the others under the **{n} more filters** button. Keep the filters that users change most often visible.

![Three filters and more filters button](static/product-head-filters.png)

The following elements each count as one item:

- a select or another filter control
- a group of [Pills](/components/pills/pills)
- a text label, clickable or not, for example, "Last update: 3 hours ago"

![Too many filters versus three filters](static/product-head-filters-yes-no.png)

The only exception is exactly four items: show all of them, because a button that hides a single filter doesn't save space.

![Four filters without more button](static/product-head-filters-four.png)

<!--
### Hidden filters

When a filter under the **{n} more filters** button is applied, make this visible without opening the list. For example, show the number of applied filters next to the button.
-->

### Pills or select

Use a select by default, because it takes up less space. Use [Pills](/components/pills/pills) only when users need all options at hand, for example, to switch between databases often.

### Text labels

Keep text labels in the filter row to a minimum:

- Move information about how the report is collected under the **Settings** button.
- Place other details on the page, next to the data they describe.

If the product needs many filters or labels, place them in a separate bar below ProductHead. This bar isn't part of the component.

## Notice placement

Place a [Notice](/components/notice/notice) that applies to the entire product at the top of ProductHead, before the product name.

![Notice above the product name](static/product-head-notice.png)

## Component variants

### No global filters, additional information, or tabs

If ProductHead doesn't have a filter row, keep the bottom margin of `--spacing-6x`.

![ProductHead with tabs, without filters](static/without-filters.png)

![ProductHead without filters and tabs](static/min-info.png)
