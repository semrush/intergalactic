---
title: Limits and paywalls
tabs: Design('limits-and-paywalls'), A11y('limits-and-paywalls-a11y'), API('limits-and-paywalls-api'), Code('limits-and-paywalls-code'), Changelog('limits-and-paywalls-changelog')
---

## Dropdown menu

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/limits/docs/examples/dropdown-menu.tsx';
</script>

:::

## Select

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/limits/docs/examples/select.tsx';
</script>

:::

## Modal

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/limits/docs/examples/modal.tsx';
</script>

:::


## Demo report

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/limits/docs/examples/demo-report.tsx';
</script>

:::

## Seamless purchase

To use seamless purchase, you need to wrap your limits components in a `LimitsProvider` and pass it the texts that can be retrieved via `sm2.getModule('LimitsProvider')`.

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/limits/docs/examples/seamless-purchase-with-provider.tsx';
</script>

:::

## Notice
Also, for any other limits components with seamless purchase notice, you should wrap them via `LimitsProvider`.

::: sandbox

<script lang="tsx">
  export Demo from 'stories/components/limits/docs/examples/notice-with-provider.tsx';
</script>

:::