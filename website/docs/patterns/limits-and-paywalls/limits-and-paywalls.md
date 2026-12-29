---
title: Limits and paywalls
tabs: Design('limits-and-paywalls'), A11y('limits-and-paywalls-a11y'), API('limits-and-paywalls-api'), Code('limits-and-paywalls-code'), Changelog('limits-and-paywalls-changelog')
---

## Description

**Limits and paywalls** is a set of components, patterns, and recommendations for telling users about product limits, their current subscription tier, and upgrade options.

![Limit dropdown opened from Export button](static/limits-showcase.png)

The package consists of the following components:

| Component                                     | Purpose                                                                                                  |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [Limit usage meter](#limit-usage-meter)<br/>![Two limit usage meters](static/limits-usage-meter.png){width=300} | Shows how many items of a feature have been used.                                                        |
| [Limit notice](#limit-notice)<br/>![Limit notice about reached keyword limit](static/limits-notice.png){width=300} | Informs users in context that they've reached the usage limit for a feature.                             |
| [Demo report notice](#demo-report-notice)<br/>![Demo report notice with trial button](static/limits-demo-report-notice.png){width=300} | Indicates that the page shows demo data.                                                                 |
| [Limit dropdown](#limit-dropdown)<br/>![Limit dropdown about reached export limit](static/limits-dropdown.png){width=300} | Shows a message about reached limits right next to the control the user interacted with.                 |
| [Limit overlay](#limit-overlay)<br/>![Limit overlay comparing two plans](static/limits-overlay.png){width=300} | Covers part of the data in a table or on a page and describes what's available with a subscription.     |
| [Limit modal window](#limit-modal-window)<br/>![Limit modal window with upgrade offer](static/limits-modal.png){width=300} | Actively promotes a paid feature, introduces limits, or encourages a plan upgrade.                       |

Use only these components to communicate limits and paywalls. Each of them has its own behavior and content, and using them consistently helps users recognize a paywall moment across all products.

## General principles

### Keep it visually consistent

Consistent colors and icons train users over time. Once users see the red color of the blocked state, they understand what it means before reading a single word. This makes a paywall moment feel less like friction and more like something familiar.

### Don't use AI styles

AI features have their own visual language: gradient accents, the specific purple palette, sparkle icons, and so on. Limit components shouldn't borrow from it. Mixing the two blurs the visual hierarchy and makes it hard to tell "this feature uses AI" apart from "you've run out of something".

**Don't use styles meant for promoting features, such as gradients and sparkle icons, in limit components. For example, don't use the styles from the [Feature highlight](../feature-highlight/feature-highlight) pattern.**

### Keep the limit context, even at minimum size

When a message doesn't have room for a full explanation, the limit context should still be there in some form. At minimum, use an icon-only [ButtonLink](../../components/link/link) with the `Info` icon and a [DescriptionTooltip](../informer/informer). Limit information shouldn't disappear just because the layout is tight.

### Show real interface

Paywalls, upgrade prompts, and limit indicators should show the real product UI in context, not generic colorful shapes or graphics. When users recognize the actual interface or feature you're selling, it's easier for them to understand its value.

### Let users close the message

Modal windows and page overlays used for limits or upselling should be closable. Users need a way out that doesn't feel like a trap. A blocking screen with no exit undermines trust.

## How to choose a component

First of all, consider whether you can avoid limiting altogether and talk about the product in a different way. If you can, that's the best option.

If you can't, use the table below.

| Case                                                                                                                                      | Component                                                                             |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| You can show users at least some real data or examples.                                                                                        | [Limit overlay](#limit-overlay) or [Demo report notice](#demo-report-notice)          |
| The feature isn't the most popular one, and you can't give users anything before the purchase.                                                | [Limit dropdown](#limit-dropdown)                                                     |
| Users can see they've reached the limit, but still click the control.                                                                          | [Limit dropdown](#limit-dropdown) for smaller controls, [Limit notice](#limit-notice) for bigger moments that need more emphasis |
| The feature is one of the most popular ones or you're actively selling it, but you can't give users any data or examples at all.               | [Limit modal window](#limit-modal-window)                                             |

::: tip
Use the limit modal window in one, or at most two, places in the product. The fewer modal windows your product has, the more mature and usable its interface becomes.
:::

## Common elements

Most limit components are built from the same set of elements.

| Element                                         | Description                                                                                                                                       |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title                                           | Short summary of the situation.                                                                                                                   |
| Description                                     | Explains the limit and what users get with an upgrade. Talk about capabilities, not restrictions.                                                 |
| Primary CTA                                     | Main action, usually a primary [Button](../../components/button/button).                                                                          |
| Secondary CTA                                   | Additional action: a secondary button or a [Link](../../components/link/link).                                                                    |
| [Limit usage meter](#limit-usage-meter) | Shows how much of the limit has been used.                                                                                                        |
| Trust line                                      | The "Cancel anytime" text that reassures users. Hide additional details behind the `Info` icon with a [DescriptionTooltip](../informer/informer). |
| Seamless purchase message                       | Shows today's charge and lets users buy an add-on without leaving the page.                                                                       |
| Divider                                         | Separates actions from the trust line.                                                                                                            |

Whenever possible, add the trust line and hide additional information behind the `Info` icon.

### Text wrapping and width

- Set `text-wrap: balance` for titles and `text-wrap: pretty` for descriptions for better text wrapping.
- Don't stretch the description to the whole width of the page or block. In notices, the description has a maximum width of 700px.
- Don't stretch the limit usage meter. Its maximum width is 340px.

## Limit usage meter

**Limit usage meter** visually shows how many items of a feature have been used.

It isn't used on its own: Limit notice, Limit dropdown, Limit overlay, and Limit modal window display it with the `usage` property.

![Usage meter composition scheme](static/limits-usage-meter-composition.png){style="width: 70%"}

### Themes

| Theme     | Appearance                                                                    | Usage                       |
| --------- | ----------------------------------------------------------------------------- | --------------------------- |
| `default` | ![Usage meters on light background](static/limits-usage-meter-theme-default.png) | Use it on light backgrounds. |
| `invert`  | ![Usage meters on dark background](static/limits-usage-meter-theme-invert.png)   | Use it on dark backgrounds.  |

### States

| State   | Appearance                                                              | Usage                                                 |
| ------- | ----------------------------------------------------------------------- | ----------------------------------------------------- |
| Null    | ![Usage meter with nothing used](static/limits-usage-meter-null.png)    | Nothing has been used yet.                            |
| Normal  | ![Usage meter with 732 used](static/limits-usage-meter-normal.png)      | Some items have been used, and the limit isn't close. |
| Warning | ![Usage meters near and at limit](static/limits-usage-meter-warning.png) | The limit has been reached or is about to be reached. |

### Size

- Don't set the width to more than 340px. If the meter is stretched to the whole width of the page or block, it's hard to visually connect the feature title and the counter.
- Long feature titles wrap to the next line.

![Usage meter stretched versus 340px wide](static/limits-usage-meter-width-yes-no.png)

Don't truncate the feature title with an ellipsis, let it wrap instead.

![Truncated versus wrapped usage meter title](static/limits-usage-meter-ellipsis-yes-no.png)

## Limit notice

**Limit notice** informs users that they've reached the usage limit for a feature.

### Usage

- Show this message in context: at the top of a report page, inside a report, inside forms, and in other large blocks.
- You can make the message closable.
- Whenever possible, add the trust line and hide additional information behind the `Info` icon.

### Structure

![Limit notice composition scheme](static/limits-notice-composition.png)

### Layouts

| Layout          | Appearance                                                                         | Usage                                                              |
| --------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Single limit    | ![Limit notice with one meter](static/limits-notice-single.png){width=300}         | Use it when one limit is reached.                                  |
| Multiple limits | ![Limit notice with three meters](static/limits-notice-multiple.png){width=300}    | Use it when several limits are reached. Show no more than 3–4 limit usage meters in one message. |

### Themes

| Theme     | Appearance                                                                      | Usage                                                                                                        |
| --------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `default` | ![Limit notice in default theme](static/limits-notice-single.png){width=300}    | Use it when the message should be a standalone card on the same level as other cards and blocks on the page. |
| `accent`  | ![Limit notice in accent theme](static/limits-notice-theme-accent.png){width=300} | Use it when you need to highlight the paywall message, for example, inside a form or a card.                 |

## Demo report notice

**Demo report notice** indicates a page with demo data that presents the product's capabilities and features.

### Usage

- Show this message only for the entire page.
- Don't make this message closable.
- You can add the trust line and hide additional information behind the `Info` icon.
- Text and controls are usually enough for this message. If your case needs it, you can add a short form.

### Structure

![Demo report notice composition scheme](static/limits-demo-report-notice-composition.png)

### Custom content

In rare cases, you can extend the content of the message, for example, with a form or a list. Place it before the actions.

![Demo report notice with domain input](static/limits-demo-report-notice-custom.png)

## Limit dropdown

**Limit dropdown** shows a message about reached limits in a specific place in the interface. Usually, it appears after users click a control, for example, the **Rerun campaign** button.

The package has two components for dropdowns:

| Component               | Appearance                                                                            | Usage                                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `LimitsDropdownContent` | ![Limit dropdown under a button](static/limits-dropdown-content.png){width=300}       | Content of a [Dropdown](../../components/dropdown/dropdown) that opens after users click a control.                                                                          |
| `LimitsDropdownNotice`  | ![Limit notice in a select list](static/limits-dropdown-notice.png){width=300}        | Message at the bottom of a [DropdownMenu](../../components/dropdown-menu/dropdown-menu) or [Select](../../components/select/select) list, for example, when some of the options aren't available on the current plan. |

### Usage

Whenever possible, add the trust line and hide additional information behind the `Info` icon.

### Structure

![Limit dropdown composition scheme](static/limits-dropdown-composition.png)

### Layouts

| Layout                    | Appearance                                                                              | Usage                                                                                          |
| ------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Single limit              | ![Limit dropdown with one meter](static/limits-dropdown-meter.png){width=300}           | Limit usage meter is above the title. Use it when one limit is reached.                        |
| Multiple limits           | ![Limit dropdown with three meters](static/limits-dropdown-meters.png){width=300}       | Limit usage meters are below the description. Show no more than 3–4 limit usage meters in one message. |
| Without limit usage meter | ![Limit dropdown without meter](static/limits-dropdown-no-meter.png){width=300}         | Use it when the feature isn't available on the current plan.                                   |

### Size

`LimitsDropdownContent` has a maximum width of 372px. `LimitsDropdownNotice` takes the width of the list.

## Limit overlay

**Limit overlay** covers part of the data in a table or on a page and informs users about reached limits and the options available with a subscription.

You can use the overlay:

- in a table;
- as a cover for the whole page or its part.

### Usage

- Always communicate the tier capabilities or show a comparison of different tiers.
- Whenever possible, add the trust line and hide additional information behind the `Info` icon.
- Don't add images to this message. It already contains a lot of information, and an image would draw unnecessary attention.

::: info
Show fake data behind the blurred overlay. Avoid using skeletons instead of data.
:::

### Structure

![Limit overlay composition scheme](static/limits-overlay-composition.png)

### Layouts

| Layout                  | Appearance                                                                                | Usage                                                                                                  |
| ----------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| List                    | ![Limit overlay with feature list](static/limits-overlay-list.png){width=300}             | Use it when a short list of features is enough. Only this layout can have a limit usage meter.         |
| Tier cards              | ![Limit overlay with two tier cards](static/limits-overlay-cards.png){width=300}          | Use it to compare two tiers. The actions are under the cards.                                          |
| Tier cards with actions | ![Tier cards with own buttons](static/limits-overlay-cards-actions.png){width=300}        | Use it when users choose a tier right in the overlay. Each card has its own action.                    |

On screens 768px wide and narrower, the tier cards stack in one column.

### Size

Don't stretch the content to the whole page or block. Set the maximum width of the content:

- 660px for screens wider than 768px;
- 320px for screens 768px wide and narrower.

### Usage examples

#### In a table

![Limit overlay over table rows](static/limits-overlay-table.png)

#### On a page

![Limit overlay over report page](static/limits-overlay-page.png)

## Limit modal window

**Limit modal window** actively promotes a paid feature, introduces limits, or encourages a plan upgrade. It's based on the [Modal](../../components/modal/modal) component.

### Usage

- Don't use overly large or bright visual accents, so that they don't distract from the useful information.
- Don't use abstract product illustrations or videos. Show the real interface instead.
- Talk about capabilities, not restrictions.
- Make the modal window closable.

### Structure

![Limit modal window composition scheme](static/limits-modal-composition.png)

### Layouts

The component has two layouts.

#### Two sections

The content area has two sections: one for the useful information, and the other for promo visuals, such as images or videos.

| Content        | Appearance                                                                     | Usage                                                                                                         |
| -------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Image or video | ![Modal with interface screenshot](static/limits-modal-image.png){width=300}   | Use it to show what the paid feature looks like and how it works in the real interface.                       |
| Steps          | ![Modal with trial steps](static/limits-modal-steps.png){width=300}            | Use it to explain what happens after users click the button, for example, how a free trial and billing work. |

#### One section

The content can have one or two columns for comparing tiers.

| Content                 | Appearance                                                                          | Usage                                                                               |
| ----------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| List                    | ![Modal with feature list](static/limits-modal-list.png){width=300}                 | Use it when a short list of features is enough.                                     |
| Tier cards              | ![Modal with two tier cards](static/limits-modal-cards.png){width=300}              | Use it to compare two tiers. The actions are under the cards.                       |

## Seamless purchase notice

**Seamless purchase notice** (`SeamlessPurchaseNotice`) shows today's charge and lets users buy an add-on or upgrade their plan right from the paywall message, without going to the checkout page. Clicking the primary CTA charges the subscription immediately.

### Usage

- Use it only when the purchase happens right after users click the primary CTA.
- Always show the price and the name of the product or add-on that users are buying.
- Keep the `Info` icon with the details about how the charge is calculated. Hide it only if the details are already shown nearby.
- Show the result of the purchase in `SeamlessPurchaseNotice.ResultModal`.

### States

| State      | Appearance                                                                                  | Usage                                                                  |
| ---------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Default    | ![Today's charge with price](static/limits-seamless-purchase-normal.png){width=300}         | Shows the price and what users agree to by clicking the button.        |
| Processing | ![Payment processing message](static/limits-seamless-purchase-processing.png){width=300}    | Shows that the payment is in progress. Ask users not to close the page. |

### Usage examples

#### In a limit notice

![Limit notice with today's charge](static/limits-seamless-purchase-notice.png){width=450}

#### In a modal window

![Limit modal with today's charge](static/limits-seamless-purchase-modal.png){width=600}
