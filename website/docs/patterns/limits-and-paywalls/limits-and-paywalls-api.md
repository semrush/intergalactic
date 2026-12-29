---
title: Limits and paywalls
tabs: Design('limits-and-paywalls'), A11y('limits-and-paywalls-a11y'), API('limits-and-paywalls-api'), Code('limits-and-paywalls-code'), Changelog('limits-and-paywalls-changelog')
---

## LimitsNotice

```jsx
import { LimitsNotice } from '@semcore/limits';
<LimitsNotice />;
```

<TypesView type="NSLimitsNotice.Props" :types={...types} />

## LimitsDemoReportNotice

```jsx
import { LimitsDemoReportNotice } from '@semcore/limits';
<LimitsDemoReportNotice />;
```

<TypesView type="NSLimitsDemoReportNotice.Props" :types={...types} />

## LimitsDropdownContent

```jsx
import { LimitsDropdownContent } from '@semcore/limits';
<LimitsDropdownContent />;
```

<TypesView type="NSLimitsDropdownContent.Props" :types={...types} />

## LimitsDropdownNotice

```jsx
import { LimitsDropdownNotice } from '@semcore/limits';
<LimitsDropdownNotice />;
```

<TypesView type="NSLimitsDropdownNotice.Props" :types={...types} />

## LimitsOverlay

```jsx
import { LimitsOverlay } from '@semcore/limits';
<LimitsOverlay />;
```

<TypesView type="NSLimitsOverlay.Props" :types={...types} />

## LimitsModal

```jsx
import { LimitsModal } from '@semcore/limits';
<LimitsModal />;
```

<TypesView type="NSLimitsModal.Props" :types={...types} />

## SeamlessPurchaseNotice

```jsx
import { SeamlessPurchaseNotice } from '@semcore/limits';
<SeamlessPurchaseNotice />;
```

<TypesView type="NSSeamlessPurchaseNotice.Props" :types={...types} />

## SeamlessPurchaseNotice.ResultModal

```jsx
import { SeamlessPurchaseNotice } from '@semcore/limits';
<SeamlessPurchaseNotice.ResultModal />;
```

<TypesView type="NSSeamlessPurchaseNoticeResultModal.Props" :types={...types} />

## `usage` property

The usage meter is set with the `usage` property of `LimitsNotice`, `LimitsDropdownContent`, `LimitsOverlay`, and `LimitsModal`.

<TypesView type="NSLimitsUsageMeter.Props" :types={...types} />

## Trust line

The trust line is set with the `trustLine` property. Pass `true` to show the "Cancel anytime" text, or an object to add a tooltip with details.

<TypesView type="NSLimitsTrustLine.Props" :types={...types} />

<script setup>import { data as types } from '@types.data.ts';</script>
