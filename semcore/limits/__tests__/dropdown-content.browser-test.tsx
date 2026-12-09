import { expect, test } from '@semcore/testing-utils/playwright';
import type { Locator, Page } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const CONTENT = 'stories/components/limits/tests/examples/dropdown/dropdown-content.tsx';
const SCREENSHOT_MARGIN = 8;
const TAGS = ['@limits', '@base-components', '@flex-box', '@button', '@dropdown', '@link'];

/** Width of Limit.Dropdown in Figma (Paywall - Limit system, node 2122:33006). */
const FIGMA_WIDTH = 340;
const FIGMA_MAX_WIDTH = 440;
const LONG_TEXT = 'Analyze up to 500 keywords per report, export the results and compare your positions with competitors';

const TITLE = 'Title';
const DESCRIPTION = 'Description, refer to the UX Copy page for the guidelines';
const PRIMARY_CTA = 'Start free 7-day trial';
const SECONDARY_CTA = 'View demo';
/** The trust line story control renders the details tooltip with a fixed text. */
const TRUST_LINE_DETAILS = 'Some description text';
/** Seamless purchase story defaults: price 100$, name "The BEST product". */
const SPN_TITLE = 'Today’s charge: 100$ (incl. tax)';
const SPN_PROCESSING_TITLE = 'Your payment is being processed...';
const SPN_CUSTOM_PROCESSING = 'Some custom text for processing';
const withSeamlessPurchase = { spn__show: true, actions_secondaryViewType: 'button' } as const;

const contentProps = {
  _title: TITLE,
  _description: DESCRIPTION,
  _locale: 'en',
  actions_secondaryViewType: 'link',
  trustLine__show: true,
  trustLine_description: true,
  usageVariant: 'header',
  withMeterIndicator: true,
  usage_feature: '[Feature]',
  usage_value: 100,
  usage_max: 100,
  usage_state: 'warning',
  usageListCount: 4,
  defaultVisible: true,
};

const trustLineProps = (trustLine: string) => ({
  trustLine__show: trustLine !== 'none',
  trustLine_description: trustLine === 'description',
});

/**
 * Pairwise cover of usageVariant (none / header / list) × secondaryCta (3) × trustLine (3), plus withMeterIndicator for the list:
 * the meter above the title always has the bar, only the list can be text-only. List rows also take each list length (1 / 2 / 4).
 * `meters` and `counters` are the expected result: without the bar the counter is text with the feature name.
 */
const pairwiseMatrix = [
  { name: 'figma-mandatory', usageVariant: 'none', withMeterIndicator: false, actions_secondaryViewType: 'none', trustLine: 'none', meters: 0, counters: [] },
  { name: 'none-link-trust', usageVariant: 'none', withMeterIndicator: false, actions_secondaryViewType: 'link', trustLine: 'true', meters: 0, counters: [] },
  { name: 'none-link-details', usageVariant: 'none', withMeterIndicator: false, actions_secondaryViewType: 'link', trustLine: 'description', meters: 0, counters: [] },
  { name: 'none-button', usageVariant: 'none', withMeterIndicator: false, actions_secondaryViewType: 'button', trustLine: 'none', meters: 0, counters: [] },
  { name: 'header-bar-link', usageVariant: 'header', withMeterIndicator: true, actions_secondaryViewType: 'link', trustLine: 'none', meters: 1, counters: ['100 of 100 used'] },
  { name: 'header-bar-details', usageVariant: 'header', withMeterIndicator: true, actions_secondaryViewType: 'none', trustLine: 'description', meters: 1, counters: ['100 of 100 used'] },
  { name: 'header-bar-button-trust', usageVariant: 'header', withMeterIndicator: true, actions_secondaryViewType: 'button', trustLine: 'true', meters: 1, counters: ['100 of 100 used'] },
  { name: 'figma-list-layout', usageVariant: 'list', withMeterIndicator: true, usageListCount: 2, actions_secondaryViewType: 'none', trustLine: 'true', meters: 2, counters: ['0 of 1,000 used', '732 of 1,000 used'] },
  { name: 'list-4-bar-button-details', usageVariant: 'list', withMeterIndicator: true, usageListCount: 4, actions_secondaryViewType: 'button', trustLine: 'description', meters: 4, counters: ['0 of 1,000 used', '1,000 of 1,000 used'] },
  { name: 'list-1-link', usageVariant: 'list', withMeterIndicator: false, usageListCount: 1, actions_secondaryViewType: 'link', trustLine: 'none', meters: 0, counters: ['0 of 1,000 Title used'] },
];

const locators = {
  trigger: (page: Page) => page.getByRole('button', { name: 'About' }),
  popper: (page: Page) => page.getByRole('dialog', { name: 'About' }),
  meterRoot: (page: Page, index?: number) => {
    const base = page.getByRole('meter').locator('..');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  title: (page: Page) => page.getByText(TITLE, { exact: true }).first(),
  description: (page: Page) => page.getByText(DESCRIPTION),
  primaryCta: (page: Page) => page.getByRole('button', { name: PRIMARY_CTA }),
  actions: (page: Page) => locators.primaryCta(page).locator('..'),
  footer: (page: Page) => locators.actions(page).locator('..'),
  trustLine: (page: Page) => page.locator('[data-ui-name="Limits.TrustLine"]'),
  infoButton: (page: Page) => page.getByRole('button', { name: 'Cancellation details' }),
  tooltip: (page: Page) => page.getByRole('dialog', { name: 'Cancellation details' }),
  secondaryButton: (page: Page) => page.getByRole('button', { name: SECONDARY_CTA }),
  divider: (page: Page) => locators.footer(page).locator('[data-ui-name="Divider"]'),
  seamlessPurchase: (page: Page) => page.locator('[data-ui-name="Limits.SeamlessPurchaseNotice"]'),
  priceDetailsButton: (page: Page) => page.getByRole('button', { name: 'How today’s charge is calculated' }),
  priceDetails: (page: Page) => page.getByRole('dialog', { name: 'How today’s charge is calculated' }),
};

/** The popper scales in on open; boxes are measured after the animation ends. The spinner of the processing state runs forever, so it is skipped. */
const waitForAnimations = (locator: Locator) =>
  locator.evaluate((element) => Promise.all(element.getAnimations({ subtree: true })
    .filter((animation) => animation.effect?.getTiming().iterations !== Infinity)
    .map((animation) => animation.finished)));

const getBox = async (locator: Locator) => {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();

  return box!;
};

/** Snapshot of the popper with an 8px margin around it, so its border and shadow are visible. */
const expectPopperScreenshot = async (page: Page, name: string) => {
  await waitForAnimations(locators.popper(page));
  const box = await getBox(locators.popper(page));
  await expect(page).toHaveScreenshot(name, {
    clip: { x: box.x - SCREENSHOT_MARGIN, y: box.y - SCREENSHOT_MARGIN, width: box.width + SCREENSHOT_MARGIN * 2, height: box.height + SCREENSHOT_MARGIN * 2 },
  });
};

/** The story has no width control: the popper width of Figma (or a wider one) is set on the open popper. */
const setPopperWidth = (page: Page, width: number) =>
  locators.popper(page).evaluate((element, value) => {
    (element as HTMLElement).style.width = `${value}px`;
  }, width);

/** Loads the story with the dropdown open and sets the popper to the Figma width, unless `width` is null. */
const loadContent = async (page: Page, props: Record<string, unknown> = {}, width: number | null = FIGMA_WIDTH) => {
  await loadPage(page, CONTENT, 'en', { ...contentProps, ...props });
  if (width !== null) {
    await setPopperWidth(page, width);
  }
};

const bottom = (box: { y: number; height: number }) => box.y + box.height;
const right = (box: { x: number; width: number }) => box.x + box.width;

/* =====================================================
@visual
Visual states, hover and focus styles, paddings, margins, and snapshots.
===================================================== */
test.describe(`${TAG.VISUAL}`, () => {
  pairwiseMatrix.forEach(({ name, trustLine, meters, counters, ...props }) => {
    test(`Verify dropdown content: ${name}`, {
      tag: [TAG.PRIORITY_HIGH, ...TAGS],
    }, async ({ page }) => {
      await loadContent(page, { ...props, ...trustLineProps(trustLine) });
      await expectPopperScreenshot(page, `${name}.png`);
    });
  });

  [
    { name: 'spn-default', props: {} },
    { name: 'spn-processing', props: { spn_state: 'processing' } },
  ].forEach(({ name, props }) => {
    test(`Verify dropdown content with seamless purchase message: ${name}`, {
      tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    }, async ({ page }) => {
      await loadContent(page, { ...withSeamlessPurchase, ...props });
      await expectPopperScreenshot(page, `${name}.png`);
    });
  });

  test('Verify paddings and gaps with the usage meter on the top', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
  }, async ({ page }) => {
    await loadContent(page);
    const popper = await getBox(locators.popper(page));

    await test.step('Verify usage meter 20px from the left and the top, inside the 1px popper border', async () => {
      const meter = await getBox(locators.meterRoot(page));
      expect(meter.x - popper.x).toBe(1 + 20);
      expect(meter.y - popper.y).toBe(1 + 20);
    });

    await test.step('Verify 20px from the meter to the divider and from the divider to the title', async () => {
      const meter = await getBox(locators.meterRoot(page));
      const title = await getBox(locators.title(page));
      expect(title.y - bottom(meter)).toBe(20 + 1 + 20);
    });

    await test.step('Verify 20px from the description to the footer', async () => {
      const description = await getBox(locators.description(page));
      const footer = await getBox(locators.footer(page));
      expect(footer.y - bottom(description)).toBe(20);
    });

    await test.step('Verify footer paddings 16px / 20px and 16px between the actions and the trust line', async () => {
      const footer = await getBox(locators.footer(page));
      const actions = await getBox(locators.actions(page));
      const trustLine = await getBox(locators.trustLine(page));
      expect(actions.y - footer.y).toBe(16);
      expect(actions.x - footer.x).toBe(20);
      expect(trustLine.y - bottom(actions)).toBe(16);
      expect(bottom(footer) - bottom(trustLine)).toBe(16);
    });
  });

  test('Verify 16px between the primary and the secondary CTA', {
    tag: [TAG.PRIORITY_LOW, ...TAGS],
  }, async ({ page }) => {
    await loadContent(page, { actions_secondaryViewType: 'button' });

    const primary = await getBox(locators.primaryCta(page));
    const secondary = await getBox(page.getByRole('button', { name: SECONDARY_CTA }));
    expect(secondary.x - right(primary)).toBe(16);
  });

  test.fixme('Verify usage list has no divider and starts 20px below the description', {
    tag: [TAG.PRIORITY_LOW, ...TAGS],
    annotation: {
      type: 'issue',
      description: 'The usage list has a border-top with 20px margin-top and 20px padding-top, and the 4px gap of the content block adds to it: a divider and 45px from the description to the first meter instead of no divider and 20px (Figma 2801:26491)',
    },
  }, async ({ page }) => {
    await loadContent(page, { usageVariant: 'list' });

    await expect(locators.meterRoot(page, 0).locator('..')).toHaveCSS('border-top-width', '0px');
    const description = await getBox(locators.description(page));
    const firstMeter = await getBox(locators.meterRoot(page, 0));
    expect(firstMeter.y - bottom(description)).toBe(20);
  });

  test('Verify usage list: 12px between meters, 20px to the footer', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
  }, async ({ page }) => {
    await loadContent(page, { usageVariant: 'list' });
    await expect(locators.meterRoot(page)).toHaveCount(4);

    const meters = await Promise.all([0, 1, 2, 3].map((index) => getBox(locators.meterRoot(page, index))));
    const footer = await getBox(locators.footer(page));

    expect(meters[1].y - bottom(meters[0])).toBe(12);
    expect(meters[2].y - bottom(meters[1])).toBe(12);
    expect(meters[3].y - bottom(meters[2])).toBe(12);
    expect(footer.y - bottom(meters[3])).toBe(20);
  });

  test.fixme('Verify dropdown content is 340px wide by default', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    annotation: {
      type: 'issue',
      description: 'LimitsDropdownContent has no width: without w on the popper it shrinks to the content (248px with a short text) instead of 340px',
    },
  }, async ({ page }) => {
    await loadContent(page, {}, null);

    expect((await getBox(locators.popper(page))).width).toBe(FIGMA_WIDTH);
  });

  test.fixme('Verify dropdown content with long texts grows to 440px', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    annotation: {
      type: 'issue',
      description: 'LimitsDropdownContent max-width is 372px: with long texts and no w the popper stops at 374px instead of growing to 440px',
    },
  }, async ({ page }) => {
    await loadContent(page, { _description: LONG_TEXT.repeat(3) }, null);

    expect((await getBox(locators.popper(page))).width).toBe(FIGMA_MAX_WIDTH);
  });

  test.fixme('Verify dropdown content fills a 440px popper', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    annotation: {
      type: 'issue',
      description: 'LimitsDropdownContent max-width 372px: in a wider popper the content and the footer background stop at 372px, leaving a white strip on the right',
    },
  }, async ({ page }) => {
    await loadContent(page, {}, FIGMA_MAX_WIDTH);
    const popperWidth = await locators.popper(page).evaluate((element) => element.clientWidth);

    expect((await getBox(locators.footer(page))).width).toBe(popperWidth);
  });

  test('Verify long texts wrap inside a 340px dropdown', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
  }, async ({ page }) => {
    const title = `${LONG_TEXT} title`;
    const text = `${LONG_TEXT} description`;
    await loadContent(page, {
      _title: title,
      _description: text,
      usage_feature: 'Site Audit pages crawled per month across all projects',
      actions_secondaryViewType: 'button',
    });
    const popper = await getBox(locators.popper(page));

    expect(await locators.popper(page).evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
    expect((await getBox(page.getByText(title))).height).toBeGreaterThan(20);
    expect(right(await getBox(locators.meterRoot(page)))).toBeLessThanOrEqual(right(popper));
    expect(right(await getBox(page.getByText(text)))).toBeLessThanOrEqual(right(popper));
    expect(right(await getBox(locators.actions(page)))).toBeLessThanOrEqual(right(popper));
  });
});

/* =====================================================
@functional
Keyboard and mouse interactions - no snapshots here.
We verify states, visibility, and attributes.
===================================================== */
test.describe(`${TAG.FUNCTIONAL}`, () => {
  pairwiseMatrix.forEach(({ name, trustLine, meters, counters, ...props }) => {
    test(`Verify elements: ${name}`, {
      tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    }, async ({ page }) => {
      await loadContent(page, { ...props, ...trustLineProps(trustLine) });
      const popper = locators.popper(page);

      await test.step('Verify mandatory elements', async () => {
        await expect(locators.title(page)).toBeVisible();
        await expect(locators.description(page)).toBeVisible();
        await expect(locators.primaryCta(page)).toBeVisible();
      });

      await test.step('Verify usage meters and counters', async () => {
        await expect(popper.getByRole('meter')).toHaveCount(meters);
        for (const counter of counters) {
          await expect(popper).toContainText(counter);
        }
        if (counters.length === 0) {
          await expect(popper).not.toContainText(' used');
        }
      });

      await test.step('Verify secondary CTA and trust line', async () => {
        await expect(popper.getByRole('link', { name: SECONDARY_CTA })).toHaveCount(props.actions_secondaryViewType === 'link' ? 1 : 0);
        await expect(popper.getByRole('button', { name: SECONDARY_CTA })).toHaveCount(props.actions_secondaryViewType === 'button' ? 1 : 0);
        await expect(popper.getByText('Cancel anytime')).toHaveCount(trustLine === 'none' ? 0 : 1);
        await expect(locators.infoButton(page)).toHaveCount(trustLine === 'description' ? 1 : 0);
      });
    });
  });

  test('Verify usage meter on the top goes above the title', {
    tag: [TAG.PRIORITY_HIGH, ...TAGS],
  }, async ({ page }) => {
    await loadContent(page);

    const meter = await getBox(locators.meterRoot(page));
    const title = await getBox(locators.title(page));
    expect(bottom(meter)).toBeLessThan(title.y);
  });

  test('Verify usage list goes below the description', {
    tag: [TAG.PRIORITY_HIGH, ...TAGS],
  }, async ({ page }) => {
    await loadContent(page, { usageVariant: 'list' });

    const description = await getBox(locators.description(page));
    const firstMeter = await getBox(locators.meterRoot(page, 0));
    expect(firstMeter.y).toBeGreaterThan(bottom(description));
  });

  test('Verify tab order in the dropdown, cancellation details and closing with Escape', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...TAGS, '@tooltip', '@description-tooltip'],
  }, async ({ page }) => {
    await loadContent(page, { defaultVisible: false }, null);

    await test.step('Verify Enter on the trigger opens the dropdown', async () => {
      await page.keyboard.press('Tab');
      await expect(locators.trigger(page)).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(locators.popper(page)).toBeVisible();
    });

    await test.step('Verify tab order: primary CTA, secondary CTA, cancellation details', async () => {
      await page.keyboard.press('Tab');
      await expect(locators.primaryCta(page)).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: SECONDARY_CTA })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(locators.infoButton(page)).toBeFocused();
    });

    await test.step('Verify Enter opens cancellation details', async () => {
      await page.keyboard.press('Enter');
      await expect(locators.tooltip(page)).toBeVisible();
      await expect(locators.tooltip(page)).toContainText(TRUST_LINE_DETAILS);
    });

    await test.step('Verify the first Escape closes only the cancellation details', async () => {
      await page.keyboard.press('Escape');
      await expect(locators.tooltip(page)).toBeHidden();
      await expect(locators.popper(page)).toBeVisible();
    });

    await test.step('Verify the second Escape closes the dropdown and returns focus to the trigger', async () => {
      await page.keyboard.press('Escape');
      await expect(locators.popper(page)).toBeHidden();
      await expect(locators.trigger(page)).toBeFocused();
    });
  });

  test('Verify dropdown is a dialog labelled by the trigger, with the meter and controls', {
    tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...TAGS],
  }, async ({ page }) => {
    await loadContent(page);

    await expect(locators.popper(page)).toMatchAriaSnapshot(`
      - dialog "About":
        - meter "[Feature]"
        - text: Title Description, refer to the UX Copy page for the guidelines
        - button "Start free 7-day trial"
        - link "View demo"
        - text: Cancel anytime
        - button "Cancellation details"
    `);
  });

  test('Verify seamless purchase message goes after the trust line, under a divider', {
    tag: [TAG.PRIORITY_HIGH, ...TAGS],
  }, async ({ page }) => {
    await test.step('Verify there is no message without seamlessPurchase', async () => {
      await loadContent(page);
      await expect(locators.trustLine(page)).toBeVisible();
      await expect(locators.seamlessPurchase(page)).toHaveCount(0);
      await expect(locators.divider(page)).toHaveCount(0);
    });

    await test.step('Verify the message texts with the price and the product name', async () => {
      await loadContent(page, withSeamlessPurchase);
      await expect(locators.seamlessPurchase(page)).toContainText(SPN_TITLE);
      await expect(locators.seamlessPurchase(page)).toContainText('By clicking the button, you agree to add The BEST product to your subscription for 100$.');
      await expect(locators.primaryCta(page)).toBeEnabled();
      await expect(locators.secondaryButton(page)).toBeEnabled();
    });

    await test.step('Verify order in the footer: actions, trust line, divider, message', async () => {
      const trustLine = await getBox(locators.trustLine(page));
      const divider = await getBox(locators.divider(page));
      const message = await getBox(locators.seamlessPurchase(page));

      expect(divider.y).toBeGreaterThanOrEqual(bottom(trustLine));
      expect(message.y).toBeGreaterThanOrEqual(bottom(divider));
      expect(bottom(message)).toBeLessThanOrEqual(bottom(await getBox(locators.footer(page))));
    });
  });

  test('Verify processing state of the seamless purchase message disables the CTAs', {
    tag: [TAG.PRIORITY_HIGH, ...TAGS],
  }, async ({ page }) => {
    await test.step('Verify default processing text and disabled CTAs', async () => {
      await loadContent(page, { ...withSeamlessPurchase, spn_state: 'processing' });
      await expect(locators.seamlessPurchase(page)).toContainText(SPN_PROCESSING_TITLE);
      await expect(locators.seamlessPurchase(page)).toContainText('This process usually takes 15-45 seconds to complete.');
      await expect(locators.seamlessPurchase(page)).not.toContainText(SPN_TITLE);
      await expect(locators.primaryCta(page)).toBeDisabled();
      await expect(locators.secondaryButton(page)).toBeDisabled();
    });

    await test.step('Verify custom processing description replaces the default text', async () => {
      await loadContent(page, { ...withSeamlessPurchase, spn_state: 'processing', spn_processingDescription: 'custom' });
      await expect(locators.seamlessPurchase(page)).toContainText(SPN_PROCESSING_TITLE);
      await expect(locators.seamlessPurchase(page)).toContainText(SPN_CUSTOM_PROCESSING);
      await expect(locators.seamlessPurchase(page)).not.toContainText('15-45 seconds');
    });
  });

  test('Verify price details of the seamless purchase message open with Enter and close with Escape', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.KEYBOARD, ...TAGS, '@tooltip', '@description-tooltip'],
  }, async ({ page }) => {
    await test.step('Verify the details button is hidden by hideDescriptionTooltip', async () => {
      await loadContent(page, withSeamlessPurchase);
      await expect(locators.seamlessPurchase(page)).toBeVisible();
      await expect(locators.priceDetailsButton(page)).toHaveCount(0);
    });

    await test.step('Verify Enter opens the price details', async () => {
      await loadContent(page, { ...withSeamlessPurchase, spn_hideDescriptionTooltip: false });
      await locators.priceDetailsButton(page).focus();
      await page.keyboard.press('Enter');
      await expect(locators.priceDetails(page)).toBeVisible();
      await expect(locators.priceDetails(page)).toContainText('The cost is based on the period between the current date and your next billing date.');
    });

    await test.step('Verify Escape closes only the price details and returns focus to its button', async () => {
      await page.keyboard.press('Escape');
      await expect(locators.priceDetails(page)).toBeHidden();
      await expect(locators.popper(page)).toBeVisible();
      await expect(locators.priceDetailsButton(page)).toBeFocused();
    });
  });

  test('Verify every meter in the usage list has its own label', {
    tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...TAGS],
  }, async ({ page }) => {
    await loadContent(page, { usageVariant: 'list' });
    const meters = locators.popper(page).getByRole('meter');

    await expect(meters).toHaveCount(4);
    const labelIds = await meters.evaluateAll((elements) => elements.map((element) => element.getAttribute('aria-labelledby')));
    expect(new Set(labelIds).size).toBe(4);
    await expect(meters.nth(0)).toHaveAttribute('aria-valuenow', '0');
    await expect(meters.nth(3)).toHaveAttribute('aria-valuenow', '1000');
  });
});
