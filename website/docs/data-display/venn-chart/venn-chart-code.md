---
title: Venn chart
fileSource: d3-chart
tabs: Design('venn-chart'), A11y('venn-chart-a11y'), API('venn-chart-api'), Examples('venn-chart-code'), Changelog('venn-chart-changelog')
---

::: tip
For core principles, concept description, API and changelog, refer to the [D3 chart](/data-display/d3-chart/d3-chart).
:::

## Basic usage

A Venn chart allows you to see all kinds of intersections between two or three data sets.

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/venn-chart/basic-usage.tsx';
</script>

:::

## Setting orientation

You can also change the orientation and stacking order of the circles.

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/venn-chart/setting-orientation.tsx';
</script>

:::

## Legend and pattern fill

Note that for ChartLegend `patterns` property works only with default `shape={'Checkbox'}`.

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/d3-chart/docs/examples/venn-chart/legend-and-pattern-fill.tsx';
</script>

:::
