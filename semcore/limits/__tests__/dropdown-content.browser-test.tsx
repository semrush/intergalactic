import { expect, test } from '@semcore/testing-utils/playwright';
import type { Locator, Page } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const CONTENT = 'stories/components/limits/tests/examples/dropdown-content.tsx';
const SCREENSHOT_MARGIN = 8;
const TAGS = ['@limits', '@base-components', '@flex-box', '@button', '@dropdown', '@link'];

/** Width of Limit.Dropdown in Figma (Paywall - Limit system, node 2122:33006). */
const FIGMA_WIDTH = 340;
const FIGMA_MAX_WIDTH = 440;
const LONG_TEXT = 'Analyze up to 500 keywords per report, export the results and compare your positions with competitors';

const contentProps = {
  title: 'Title',
  text: 'Description, refer to the UX Copy page for the guidelines',
  locale: 'en',
  secondaryCta: 'link',
  showTrustLine: true,
  trustLineDescription: 'Cancel in your profile settings before the next billing date',
  usageVariant: 'header',
  withMeterIndicator: true,
  usageFeature: '[Feature]',
  usageValue: 100,
  usageMax: 100,
  usageState: 'warning',
  usageListCount: 4,
  defaultVisible: true,
  w: FIGMA_WIDTH,
};

/** Usage meter variants from Figma: none, one meter on the top, a list under the description; each with or without the bar. */
const usageVariants = [
  { name: 'none', usageVariant: 'none', withMeterIndicator: false, meters: 0, counters: [] },
  { name: 'header-with-bar', usageVariant: 'header', withMeterIndicator: true, meters: 1, counters: ['100 of 100 used'] },
  { name: 'header-without-bar', usageVariant: 'header', withMeterIndicator: false, meters: 0, counters: ['100 of 100 [Feature] used'] },
  {
    name: 'list-with-bar',
    usageVariant: 'list',
    withMeterIndicator: true,
    meters: 4,
    counters: ['0 of 1,000 used', '732 of 1,000 used', '872 of 1,000 used', '1,000 of 1,000 used'],
  },
  {
    name: 'list-without-bar',
    usageVariant: 'list',
    withMeterIndicator: false,
    meters: 0,
    counters: ['0 of 1,000 Title used', '732 of 1,000 Title used', '872 of 1,000 Title used', '1,000 of 1,000 Title used'],
  },
];

/** Footer variants: secondary CTA (none / link / button) × trust line (none / text / text with details). */
const footerVariants = [
  { secondaryCta: 'none', trustLine: 'none' },
  { secondaryCta: 'none', trustLine: 'true' },
  { secondaryCta: 'none', trustLine: 'description' },
  { secondaryCta: 'link', trustLine: 'none' },
  { secondaryCta: 'link', trustLine: 'true' },
  { secondaryCta: 'link', trustLine: 'description' },
  { secondaryCta: 'button', trustLine: 'none' },
  { secondaryCta: 'button', trustLine: 'true' },
  { secondaryCta: 'button', trustLine: 'description' },
];

/** Full factorial of optional elements from Figma: 5 usage variants × 9 footer variants = 45. */
const allCombinations = usageVariants.flatMap((usage) => footerVariants.map((footer) => ({ usage, ...footer })));

const trustLineProps = (trustLine: string) => ({
  showTrustLine: trustLine !== 'none',
  trustLineDescription: trustLine === 'description' ? contentProps.trustLineDescription : '',
});

const locators = {
  trigger: (page: Page) => page.getByRole('button', { name: 'About' }),
  popper: (page: Page) => page.getByRole('dialog', { name: 'About' }),
  meterRoot: (page: Page, index?: number) => {
    const base = page.getByRole('meter').locator('..');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  title: (page: Page) => page.getByText(contentProps.title, { exact: true }).first(),
  description: (page: Page) => page.getByText(contentProps.text),
  primaryCta: (page: Page) => page.getByRole('button', { name: 'Start 7-day free trial' }),
  actions: (page: Page) => locators.primaryCta(page).locator('..'),
  footer: (page: Page) => locators.actions(page).locator('..'),
  trustLine: (page: Page) => page.locator('[data-ui-name="Limits.TrustLine"]'),
  infoButton: (page: Page) => page.getByRole('button', { name: 'Cancellation details' }),
  tooltip: (page: Page) => page.getByRole('dialog', { name: 'Cancellation details' }),
};

/** The popper scales in on open; boxes are measured after the animation ends. */
const waitForAnimations = (locator: Locator) =>
  locator.evaluate((element) => Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished)));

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

const bottom = (box: { y: number; height: number }) => box.y + box.height;
const right = (box: { x: number; width: number }) => box.x + box.width;

/* =====================================================
@visual
Visual states, hover and focus styles, paddings, margins, and snapshots.
===================================================== */
test.describe(`${TAG.VISUAL}`, () => {
  usageVariants.forEach((usage) => {
    test(`Verify dropdown content with usage=${usage.name} and a full footer`, {
      tag: [TAG.PRIORITY_HIGH, ...TAGS],
    }, async ({ page }) => {
      await loadPage(page, CONTENT, 'en', { ...contentProps, ...usage });
      await expectPopperScreenshot(page, `usage-${usage.name}.png`);
    });
  });

  footerVariants.forEach(({ secondaryCta, trustLine }) => {
    test(`Verify dropdown content with secondaryCta=${secondaryCta}, trustLine=${trustLine}`, {
      tag: [TAG.PRIORITY_HIGH, ...TAGS],
    }, async ({ page }) => {
      await loadPage(page, CONTENT, 'en', { ...contentProps, secondaryCta, ...trustLineProps(trustLine) });
      await expectPopperScreenshot(page, `footer-${secondaryCta}-trust-${trustLine}.png`);
    });
  });

  test('Verify Figma layout with mandatory elements only', {
    tag: [TAG.PRIORITY_HIGH, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', { ...contentProps, usageVariant: 'none', secondaryCta: 'none', ...trustLineProps('none') });
    await expectPopperScreenshot(page, 'figma-mandatory.png');
  });

  test('Verify Figma layout with two usage meters in the list', {
    tag: [TAG.PRIORITY_HIGH, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', { ...contentProps, usageVariant: 'list', usageListCount: 2, secondaryCta: 'none', ...trustLineProps('true') });
    await expectPopperScreenshot(page, 'figma-list-layout.png');
  });

  test('Verify paddings and gaps with the usage meter on the top', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', contentProps);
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
    await loadPage(page, CONTENT, 'en', { ...contentProps, secondaryCta: 'button' });

    const primary = await getBox(locators.primaryCta(page));
    const secondary = await getBox(page.getByRole('button', { name: 'See plans' }));
    expect(secondary.x - right(primary)).toBe(16);
  });

  test.fixme('Verify 8px between the title and the description', {
    tag: [TAG.PRIORITY_LOW, ...TAGS],
    annotation: {
      type: 'issue',
      description: 'The content block uses a 4px gap (--intergalactic-spacing-1x) between the title and the description; the Text block in Figma has an 8px gap',
    },
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', contentProps);

    const title = await getBox(locators.title(page));
    const description = await getBox(locators.description(page));
    expect(description.y - bottom(title)).toBe(8);
  });

  test.fixme('Verify 20px from the description to the usage list divider', {
    tag: [TAG.PRIORITY_LOW, ...TAGS],
    annotation: {
      type: 'issue',
      description: 'The usage list sits inside the content block, so the 4px gap after the description adds to its 20px margin-top: 24px instead of 20px (Figma 2801:26491)',
    },
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', { ...contentProps, usageVariant: 'list' });

    const description = await getBox(locators.description(page));
    const list = await getBox(locators.meterRoot(page, 0).locator('..'));
    expect(list.y - bottom(description)).toBe(20);
  });

  test('Verify usage list: 20px from the divider to the first meter, 12px between meters, 20px to the footer', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', { ...contentProps, usageVariant: 'list' });
    await expect(locators.meterRoot(page)).toHaveCount(4);

    const list = await getBox(locators.meterRoot(page, 0).locator('..'));
    const meters = await Promise.all([0, 1, 2, 3].map((index) => getBox(locators.meterRoot(page, index))));
    const footer = await getBox(locators.footer(page));

    expect(meters[0].y - list.y).toBe(1 + 20);
    expect(meters[1].y - bottom(meters[0])).toBe(12);
    expect(meters[2].y - bottom(meters[1])).toBe(12);
    expect(meters[3].y - bottom(meters[2])).toBe(12);
    expect(footer.y - bottom(meters[3])).toBe(20);
  });

  test.fixme('Verify dropdown content is 340px wide by default', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    annotation: {
      type: 'issue',
      description: 'LimitsDropdownContent has no width: without w on the popper it stretches to the viewport (Figma: width 340px, max-width 440px)',
    },
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', { ...contentProps, w: undefined });

    expect((await getBox(locators.popper(page))).width).toBe(FIGMA_WIDTH);
  });

  test.fixme('Verify dropdown content with long texts is not wider than 440px', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    annotation: {
      type: 'issue',
      description: 'LimitsDropdownContent has no max-width: with long texts and no w on the popper it stretches to the viewport (Figma: max-width 440px)',
    },
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', { ...contentProps, text: LONG_TEXT.repeat(3), w: undefined });

    expect((await getBox(locators.popper(page))).width).toBeLessThanOrEqual(FIGMA_MAX_WIDTH);
  });

  test('Verify long texts wrap inside a 340px dropdown', {
    tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
  }, async ({ page }) => {
    const title = `${LONG_TEXT} title`;
    const text = `${LONG_TEXT} description`;
    await loadPage(page, CONTENT, 'en', {
      ...contentProps,
      title,
      text,
      usageFeature: 'Site Audit pages crawled per month across all projects',
      secondaryCta: 'button',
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
  allCombinations.forEach(({ usage, secondaryCta, trustLine }) => {
    test(`Verify elements with usage=${usage.name}, secondaryCta=${secondaryCta}, trustLine=${trustLine}`, {
      tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    }, async ({ page }) => {
      await loadPage(page, CONTENT, 'en', { ...contentProps, ...usage, secondaryCta, ...trustLineProps(trustLine) });
      const popper = locators.popper(page);

      await test.step('Verify mandatory elements', async () => {
        await expect(locators.title(page)).toBeVisible();
        await expect(locators.description(page)).toBeVisible();
        await expect(locators.primaryCta(page)).toBeVisible();
      });

      await test.step('Verify usage meters and counters', async () => {
        await expect(popper.getByRole('meter')).toHaveCount(usage.meters);
        for (const counter of usage.counters) {
          await expect(popper).toContainText(counter);
        }
        if (usage.counters.length === 0) {
          await expect(popper).not.toContainText(' used');
        }
      });

      await test.step('Verify secondary CTA and trust line', async () => {
        await expect(popper.getByRole('link', { name: 'See plans' })).toHaveCount(secondaryCta === 'link' ? 1 : 0);
        await expect(popper.getByRole('button', { name: 'See plans' })).toHaveCount(secondaryCta === 'button' ? 1 : 0);
        await expect(popper.getByText('Cancel anytime')).toHaveCount(trustLine === 'none' ? 0 : 1);
        await expect(locators.infoButton(page)).toHaveCount(trustLine === 'description' ? 1 : 0);
      });
    });
  });

  test('Verify usage meter on the top goes above the title', {
    tag: [TAG.PRIORITY_HIGH, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', contentProps);

    const meter = await getBox(locators.meterRoot(page));
    const title = await getBox(locators.title(page));
    expect(bottom(meter)).toBeLessThan(title.y);
  });

  test('Verify usage list goes below the description', {
    tag: [TAG.PRIORITY_HIGH, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', { ...contentProps, usageVariant: 'list' });

    const description = await getBox(locators.description(page));
    const firstMeter = await getBox(locators.meterRoot(page, 0));
    expect(firstMeter.y).toBeGreaterThan(bottom(description));
  });

  [1, 2, 4].forEach((count) => {
    test(`Verify usage list of ${count} item(s) renders a meter per item`, {
      tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    }, async ({ page }) => {
      await loadPage(page, CONTENT, 'en', { ...contentProps, usageVariant: 'list', usageListCount: count });

      await expect(locators.popper(page).getByRole('meter')).toHaveCount(count);
    });
  });

  test('Verify tab order in the dropdown, cancellation details and closing with Escape', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...TAGS, '@tooltip', '@description-tooltip'],
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', { ...contentProps, defaultVisible: false });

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
      await expect(page.getByRole('link', { name: 'See plans' })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(locators.infoButton(page)).toBeFocused();
    });

    await test.step('Verify Enter opens cancellation details', async () => {
      await page.keyboard.press('Enter');
      await expect(locators.tooltip(page)).toBeVisible();
      await expect(locators.tooltip(page)).toContainText(contentProps.trustLineDescription);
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
    await loadPage(page, CONTENT, 'en', contentProps);

    await expect(locators.popper(page)).toMatchAriaSnapshot(`
      - dialog "About":
        - meter "[Feature]"
        - text: Title Description, refer to the UX Copy page for the guidelines
        - button "Start 7-day free trial"
        - link "See plans"
        - text: Cancel anytime
        - button "Cancellation details"
    `);
  });

  test('Verify every meter in the usage list has its own label', {
    tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', { ...contentProps, usageVariant: 'list' });
    const meters = locators.popper(page).getByRole('meter');

    await expect(meters).toHaveCount(4);
    const labelIds = await meters.evaluateAll((elements) => elements.map((element) => element.getAttribute('aria-labelledby')));
    expect(new Set(labelIds).size).toBe(4);
    await expect(meters.nth(0)).toHaveAttribute('aria-valuenow', '0');
    await expect(meters.nth(3)).toHaveAttribute('aria-valuenow', '1000');
  });

  test('Verify usage counter without the bar is readable text, not a meter', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.ACCESSIBILITY, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, CONTENT, 'en', { ...contentProps, withMeterIndicator: false });

    await expect(locators.popper(page).getByRole('meter')).toHaveCount(0);
    await expect(locators.popper(page)).toContainText('100 of 100 [Feature] used');
  });
});
