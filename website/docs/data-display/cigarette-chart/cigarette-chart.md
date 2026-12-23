---
title: Cigarette bar chart
fileSource: d3-chart
tabs: Design('cigarette-chart'), A11y('cigarette-chart-a11y'), API('cigarette-chart-api'), Examples('cigarette-chart-code'), Changelog('cigarette-chart-changelog')
---

<Playground for="Chart.Cigarette" />

::: info
Basic data visualization rules are described in the [D3 chart](/data-display/d3-chart/d3-chart).
:::

## Description

**Cigarette bar chart** shows parts of a whole by dividing a bar into proportional segments. Each segment represents a fraction, and the entire bar represents the total sum, always equaling 100%. Basically it serves the same function as [Donut chart](/data-display/donut-chart/donut-chart) does.

**Key points for using Cigarette bar chart:**

- Cigarette bar charts are best for highlighting category proportions, not exact values.
- It can only show a few values clearly. With more values, segments become too small to be effective. For more than 5 categories, consider another chart type, like a [Bar chart](/data-display/bar-chart/bar-chart).

## Appearance

Chart can be displayed using horizontal or vertical layout.

- For the horizontal layout values are displayed from left to right.
![](static/cigarette-layout-horizontal.png){width=260px}

- For the vertical layout values are displayed from bottom to top.
![](static/cigarette-legend-vertical.png){width=211px}

## Legend

Cigarette chart comes with a [table legend](../chart-legend/chart-legend) by default.

- in the horizontal cigarette, the legend is displayed under the chart
![](static/cigarette-legend-horizontal.png){width=244px}
- in the vertical cigarette, the legend is displayed to the right from the chart
![](static/cigarette-legend-vertical.png){width=211px}
- the legend is aligned to top left
- the legend doesn't have to be the same length with the chart

## Total value

- You can place the largest or total value next to the chart.
- Always name the value.
![](static/cigarette-legend-vertical.png){width=211px}

### Styles

- Use `--fs-500` (24px) size, `--bold` font-weight and `--text-primary` color for the value text.
- For the description text use `--fs-100` (12px) size and `--text-secondary` color.
- Center them inside the chart vertically and horizontally.

## Interaction

Chart section thickness increases on mouse hover.

![](static/cigarette-hover.png){width=320px}

Sections can be clickable and open another page or perform an action.

![](static/cigarette-clickable.png){width=320px}

## Edge cases

### Null values and no data

Zero values appear in the legend, but are hidden from the chart.

If all values are zero, the cigarette appears with the `--chart-data-null` fill.

![](static/cigarette-null.png){width=427}

N/a values are treated in the same way.

Total value should also appear as `n/a` and with the `--text-secondary` color.

![](static/cigarette-n-a.png){width=439}

### Value less than or equal 1%

Show as 1% on the chart.

![](static/cigarette-small-value.png){width=244px}

## Initial data loading

Show [Skeleton](/components/skeleton/skeleton) during initial loading. If the chart has a title, display it to inform users about what's loading. Refer to [Skeleton](/components/skeleton/skeleton) for more details.

Use the `--skeleton-bg` color token for the skeleton's background.

![](static/cigarette-skeleton.png){width=232px}

Refer to [Error & n/a widget states](/components/widget-empty/widget-empty) for all other empty states.
