---
title: Limits and paywalls
tabs: Design('limits-and-paywalls'), A11y('limits-and-paywalls-a11y'), API('limits-and-paywalls-api'), Changelog('limits-and-paywalls-changelog')
---

## Description

**Limits and paywalls** is a set of components, patterns, and recommendations for telling users about product limits, their current subscription tier, and upgrade options.

The package consists of six components:

| Component                                     | Purpose                                                                                                  |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [Limit usage meter](#limit-usage-meter)       | Shows how many items of a feature have been used.                                                        |
| [Limit notice](#limit-notice)                 | Informs users in context that they've reached the usage limit for a feature.                             |
| [Demo report notice](#demo-report-notice)     | Indicates that the page shows demo data.                                                                 |
| [Limit dropdown](#limit-dropdown)             | Shows a message about reached limits right next to the control the user interacted with.                 |
| [Limit overlay](#limit-overlay)               | Covers part of the data in a table or on a page and describes what's available with a subscription.     |
| [Limit modal window](#limit-modal-window)     | Actively promotes a paid feature, introduces limits, or encourages a plan upgrade.                       |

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
| [Limit usage meter](#limit-usage-meter)         | Shows how much of the limit has been used.                                                                                                        |
| Trust line                                      | The "Cancel anytime" text that reassures users. Hide additional details behind the `Info` icon with a [DescriptionTooltip](../informer/informer). |
| [Seamless purchase message](#seamless-purchase) | Shows today's charge and lets users buy an add-on without leaving the page.                                                                       |
| Divider                                         | Separates actions from the trust line.                                                                                                            |

Whenever possible, add the trust line and hide additional information behind the `Info` icon.

### Text wrapping and width

- Set `text-wrap: balance` for titles and `text-wrap: pretty` for descriptions for better text wrapping.
- Don't stretch the description to the whole width of the page or block. In notices, the description has a maximum width of 700px.
- Don't stretch the limit usage meter. Its maximum width is 340px.

## Limit usage meter

**Limit usage meter** visually shows how many items of a feature have been used.

It isn't used on its own: Limit notice, Limit dropdown, Limit overlay, and Limit modal window display it with the `usage` property.

<!-- IMAGE: usage meter anatomy -->

### States

| State   | Usage                                                         |
| ------- | ------------------------------------------------------------- |
| Null    | Nothing has been used yet.                                    |
| Normal  | Some items have been used, and the limit isn't close.         |
| Warning | The limit has been reached or is about to be reached.         |

::: warning
Use only red for the warning state. Orange is no longer used for warnings.
:::

<!-- IMAGE: usage meter states -->

### Themes

- `default`: use it on light backgrounds.
- `invert`: use it on dark backgrounds.

### Size

- Don't set the width to more than 340px. If the meter is stretched to the whole width of the page or block, it's hard to visually connect the feature title and the counter.
- Long feature titles wrap to the next line.

::: warning
Never use ellipsis inside the limit usage meter.
:::

## Limit notice

**Limit notice** informs users that they've reached the usage limit for a feature.

<!-- IMAGE: limit notice -->

### Usage

- Show this message in context: at the top of a report page, inside a report, inside forms, and in other large blocks.
- You can make the message closable.
- Whenever possible, add the trust line and hide additional information behind the `Info` icon.

### Layouts

The component has two layouts:

- For a single limit.
- For multiple limits. Show no more than 3–4 limit usage meters in one message.

<!-- IMAGE: single and multiple limits layouts -->

### Themes

| Theme     | Usage                                                                                                                          |
| --------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `default` | Use it when the message should be a standalone card on the same level as other cards and blocks on the page.                   |
| `accent`  | Use it when you need to highlight the paywall message, for example, inside a form or a card.                                   |

<!-- IMAGE: default and accent themes in context -->

### Structure

Mandatory elements:

- Title
- Description
- Primary CTA
- Limit usage meter

Optional elements:

- Additional limit usage meters
- Secondary CTA (button or link)
- Trust line with a DescriptionTooltip
- Close button
- Seamless purchase message

<!-- IMAGE: limit notice structure -->

## Demo report notice

**Demo report notice** indicates a page with demo data that presents the product's capabilities and features.

<!-- IMAGE: demo report notice -->

### Usage

- Show this message only for the entire page.
- Don't make this message closable.
- You can add the trust line and hide additional information behind the `Info` icon.
- Text and controls are usually enough for this message. If your case needs it, you can add a short form.

### Structure

Mandatory elements:

- Back button
- Title
- Description
- Primary CTA

Optional elements:

- Secondary CTA (button or link)
- Divider
- Trust line with a DescriptionTooltip
- Seamless purchase message

<!-- IMAGE: demo report notice structure -->

### Custom content

In rare cases, you can extend the content of the message, for example, with a form or a list. Place it before the actions.

<!-- IMAGE: demo report notice with a form -->

## Limit dropdown

**Limit dropdown** shows a message about reached limits in a specific place in the interface. Usually, it appears after users click a control, for example, the **Rerun campaign** button.

The package has two components for dropdowns:

- `LimitsDropdownContent` is the content of a [Dropdown](../../components/dropdown/dropdown) that opens after users click a control.
- `LimitsDropdownNotice` is a message at the bottom of a [DropdownMenu](../../components/dropdown-menu/dropdown-menu) or [Select](../../components/select/select) list, for example, when some of the options aren't available on the current plan.

<!-- IMAGE: limit dropdown -->

### Usage

Whenever possible, add the trust line and hide additional information behind the `Info` icon.

### Layouts

The component has three layouts:

- With a limit usage meter above the title.
- With a list of limit usage meters below the description. Show no more than 3–4 limit usage meters in one message.
- Without a limit usage meter.

<!-- IMAGE: limit dropdown layouts -->

### Size

The dropdown has a maximum width of 372px.

### Structure

Mandatory elements:

- Title
- Description
- Primary CTA

Optional elements:

- List
- Limit usage meter (or several meters)
- Secondary CTA (button or link)
- Trust line with a DescriptionTooltip
- Seamless purchase message

<!-- IMAGE: limit dropdown structure -->

## Limit overlay

**Limit overlay** covers part of the data in a table or on a page and informs users about reached limits and the options available with a subscription.

You can use the overlay:

- in a table;
- as a cover for the whole page or its part.

<!-- IMAGE: limit overlay -->

### Usage

- Always communicate the tier capabilities or show a comparison of different tiers.
- Whenever possible, add the trust line and hide additional information behind the `Info` icon.
- Don't add images to this message. It already contains a lot of information, and an image would draw unnecessary attention.

::: warning
Show fake data behind the blurred overlay. Don't use skeletons instead of data.
:::

### Layouts

The content of the overlay has two layouts:

- two columns;
- one column.

<!-- IMAGE: limit overlay layouts -->

### Size

Don't stretch the content to the whole page or block. Set the maximum width of the content:

- 660px for screens wider than 768px;
- 320px for screens 768px wide and narrower.

### Structure

Mandatory elements:

- Title
- Description that compares tiers and opportunities
- List or 1–2 tier cards for comparing tiers and opportunities
- Primary CTA
- Secondary CTA (button or link)

Optional elements:

- Limit usage meter
- Trust line
- Footer
- Seamless purchase message

<!-- IMAGE: limit overlay structure -->

### Usage examples

#### In a table

<!-- IMAGE: limit overlay in a table -->

#### On a page

<!-- IMAGE: limit overlay on a page -->

## Limit modal window

**Limit modal window** actively promotes a paid feature, introduces limits, or encourages a plan upgrade. It's based on the [Modal](../../components/modal/modal) component.

<!-- IMAGE: limit modal window -->

### Usage

- Don't use overly large or bright visual accents, so that they don't distract from the useful information.
- Don't use abstract product illustrations or videos. Show the real interface instead.
- Talk about capabilities, not restrictions.
- Make the modal window closable.

### Layouts

The component has two layouts.

#### Two sections

The content area has two sections: one for the useful information, and the other for promo visuals, such as images or videos.

This layout uses two inner components: `LimitMediaContainer` and `LimitStepper`.

<!-- IMAGE: two sections layout -->

#### One section

The content can have one or two columns for comparing tiers.

<!-- IMAGE: one section layout -->

#### Screens 768px wide and narrower

On narrow screens, the content changes its layout from a row to a column. In this layout, you can hide the right section if necessary.

<!-- IMAGE: limit modal window on narrow screens -->

### Structure

Mandatory elements:

- Title
- Description
- List or 1–2 tier cards for comparing tiers and opportunities
- Primary CTA
- Secondary CTA (button or link)

Optional elements:

- Limit usage meter
- Illustration
- Trust line with a DescriptionTooltip
- Additional link

<!-- IMAGE: limit modal window structure -->

## Seamless purchase

**Seamless purchase message** lets users buy an add-on right from the limit message, without leaving the page. You can add it to Limit notice, Demo report notice, Limit dropdown, and Limit overlay.

The message shows today's charge (including tax) and states that clicking the button adds the item to the user's subscription. The `Info` icon next to the charge opens a tooltip explaining how the charge is calculated. You can hide this icon if the explanation isn't needed.

<!-- IMAGE: seamless purchase message -->

### States

| State        | Usage                                                                                                      |
| ------------ | ---------------------------------------------------------------------------------------------------------- |
| `default`    | Shows the price and the purchase terms.                                                                    |
| `processing` | Shows that the payment is being processed. Ask users not to close the window until the process completes. |

<!-- IMAGE: seamless purchase states -->

### Result modal window

After the payment is processed, show the result in a modal window (`SeamlessPurchaseNotice.ResultModal`):

- **Success**: confirm the purchase and describe what users can do now.
- **Error**: tell users that something went wrong and offer to try again or contact support.

<!-- IMAGE: success and error result modal windows -->
