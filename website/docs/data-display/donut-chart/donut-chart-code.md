---
title: Donut chart
fileSource: d3-chart
tabs: Design('donut-chart'), A11y('donut-chart-a11y'), API('donut-chart-api'), Examples('donut-chart-code'), Changelog('donut-chart-changelog')
---

::: tip
For core principles, concept description, API and changelog, refer to the [D3 chart](/data-display/d3-chart/d3-chart).
:::

## Basic usage

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/donut-chart/basic-usage.tsx';
</script>

:::

## Semi-Donut

To create a half-size chart, you need to specify the `halfsize` value and reduce the height of the chart by half.

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/donut-chart/semi-donut.tsx';
</script>

:::


## Donut with "other value"

- You should add custom color (use `--chart-data-other-value` token) by key in your data for "other value".

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/donut-chart/donut.tsx';
</script>

:::

## Edge cases

- If any data is missing – don't display it on the chart.
- If only one value is known – display it with a small sector. Be sure to also specify the percentage or value of the unknown data.
- If there is no data – show an empty gray chart.

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/donut-chart/edge-cases.tsx';
</script>

:::

## Legend and pattern fill

Set `patterns` on `Chart.Donut` to fill both the segments and the legend markers with patterns. In the legend, patterns work only with the default `'Checkbox'` value of `legendProps.shape`.

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/donut-chart/legend-and-pattern-fill.tsx';
</script>

:::

## Score donut

Shows one score on a 0–100 scale. The unfilled part of the ring is the rest of the scale.

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/score-donut-chart/basic-usage.tsx';
</script>

:::

## Score semi-donut

Set `halfsize` and use half the plot height when the chart should read as a gauge.

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/score-donut-chart/semi-donut.tsx';
</script>

:::

## Score donuts with gauge* props

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/score-donut-gauge-chart/basic-usage.tsx';
</script>

:::

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/score-donut-gauge-chart/semi-donut.tsx';
</script>

:::
