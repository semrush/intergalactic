import { expect, test } from '@semcore/testing-utils/playwright';
import type { Page } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const NOTICE = 'stories/components/limits/tests/examples/notice/notice.tsx';
const LONG_FEATURE = 'Site Audit pages crawled per month across all projects';
const METER_TAGS = ['@limits', '@notice', '@base-components', '@typography'];
const NOTICE_TAGS = ['@limits', '@notice', '@button', '@tooltip', '@divider', '@link', '@typography'];

/** Width of Limit.Notice in Figma (Paywall - Limit system, node 2099:26384). */
const FIGMA_WIDTH = 505;

/** Usage meter sits in the notice header: 20px padding on the left and 56px on the right for the close button. */
const METER_INSET = 76;

const TITLE = 'Title';
const DESCRIPTION = 'Description, refer to the UX Copy page for the guidelines';
const PRIMARY_CTA = 'Start free 7-day trial';
const SECONDARY_CTA = 'View demo';
/** The trust line story control renders the details tooltip with a fixed text. */
const TRUST_LINE_DETAILS = 'Some description text';

const noticeProps = {
  _title: TITLE,
  _description: DESCRIPTION,
  _locale: 'en',
  theme: 'default',
  closable: true,
  actions_secondaryViewType: 'link',
  trustLine__show: true,
  trustLine_description: true,
  usage__show: true,
  usage_value: 75,
  usage_feature: 'Audit',
  usage_state: 'normal',
  usage_min: 0,
  usage_max: 100,
};

type MeterProps = {
  value: number;
  feature: string;
  min?: number;
  max?: number;
  state?: string;
  theme?: string;
  w?: number;
};

/**
 * Usage meter is internal, so it is tested inside the notice; `w` is the width of the meter itself.
 * Secondary actions are off: the actions row does not wrap and would widen a narrow notice.
 */
const meterInNotice = ({ value, feature, min = 0, max = 100, state = 'normal', theme = 'default', w }: MeterProps) => ({
  ...noticeProps,
  actions_secondaryViewType: 'none',
  trustLine__show: false,
  usage_value: value,
  usage_feature: feature,
  usage_min: min,
  usage_max: max,
  usage_state: state,
  usage_theme: theme,
  w: w === undefined ? undefined : w + METER_INSET,
});

const locators = {
  stand: (page: Page) => page.locator('#root'),
  region: (page: Page) => page.getByRole('region'),
  meter: (page: Page) => page.getByRole('meter'),
  root: (page: Page) => locators.meter(page).locator('..'),
  title: (page: Page) => locators.root(page).locator(':scope > :first-child > :first-child'),
  counter: (page: Page) => locators.root(page).locator(':scope > :first-child > :last-child'),
  fill: (page: Page) => locators.meter(page).locator(':scope > *'),
  closeButton: (page: Page) => page.getByRole('button', { name: 'Close notification' }),
  infoButton: (page: Page) => page.getByRole('button', { name: 'Cancellation details' }),
  purchase: (page: Page) => page.locator('[data-ui-name="Limits.SeamlessPurchaseNotice"]'),
};

/**
 * Pairwise cover of state (2) × fill level (empty / partial / full) × feature length (2): 6 rows, the minimum for 3 × 2.
 * The partial class is taken at its boundaries, 1 and 99, so no separate boundary snapshots are needed.
 * Theme invert is left out: both notice backgrounds are light, so the white text is not visible; its colors are checked in @functional.
 */
const pairwiseMatrix = [
  { state: 'normal', value: 0, feature: 'Audit' },
  { state: 'normal', value: 1, feature: LONG_FEATURE },
  { state: 'normal', value: 100, feature: LONG_FEATURE },
  { state: 'warning', value: 99, feature: 'Audit' },
  { state: 'warning', value: 100, feature: 'Audit' },
  { state: 'warning', value: 0, feature: LONG_FEATURE },
] as const;

/** Decision table: which token colors the fill and the text for each state × theme. */
const colorTable = [
  { state: 'normal', theme: 'default', fill: '--intergalactic-limits-indicator-value-normal', text: '--intergalactic-text-primary' },
  { state: 'warning', theme: 'default', fill: '--intergalactic-limits-indicator-value-critical', text: '--intergalactic-text-primary' },
  { state: 'normal', theme: 'invert', fill: '--intergalactic-limits-indicator-value-normal-invert', text: '--intergalactic-text-primary-invert' },
  { state: 'warning', theme: 'invert', fill: '--intergalactic-limits-indicator-value-critical', text: '--intergalactic-text-primary-invert' },
] as const;

/**
 * Pairwise cover of secondaryCta (3) × trustLine (3) × theme (2) × usage (2) × closable (2):
 * 9 rows, the minimum for the 3 × 3 pair, cover all 57 value pairs.
 */
const noticeMatrix = [
  { theme: 'default', showUsage: false, closable: false, secondaryCta: 'none', trustLine: 'none' },
  { theme: 'default', showUsage: true, closable: true, secondaryCta: 'none', trustLine: 'true' },
  { theme: 'accent', showUsage: true, closable: false, secondaryCta: 'none', trustLine: 'description' },
  { theme: 'default', showUsage: false, closable: false, secondaryCta: 'link', trustLine: 'none' },
  { theme: 'accent', showUsage: false, closable: true, secondaryCta: 'link', trustLine: 'true' },
  { theme: 'default', showUsage: true, closable: true, secondaryCta: 'link', trustLine: 'description' },
  { theme: 'accent', showUsage: true, closable: true, secondaryCta: 'button', trustLine: 'none' },
  { theme: 'default', showUsage: false, closable: false, secondaryCta: 'button', trustLine: 'true' },
  { theme: 'default', showUsage: false, closable: false, secondaryCta: 'button', trustLine: 'description' },
] as const;

const trustLineProps = (trustLine: 'none' | 'true' | 'description') => ({
  trustLine__show: trustLine !== 'none',
  trustLine_description: trustLine === 'description',
});

/** Matrix rows keep their short keys, so the snapshot names stay the same. */
const rowProps = ({ showUsage, secondaryCta, trustLine, ...item }: typeof noticeMatrix[number]) => ({
  ...item,
  usage__show: showUsage,
  actions_secondaryViewType: secondaryCta,
  ...trustLineProps(trustLine),
});

const resolveTokenColor = (page: Page, token: string) =>
  page.evaluate((name) => {
    const probe = document.createElement('div');
    probe.style.color = `var(${name})`;
    document.body.appendChild(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();

    return color;
  }, token);

const countTextLines = (locator: ReturnType<Page['locator']>) =>
  locator.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);

    return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
  });

const getOverflow = (locator: ReturnType<Page['locator']>) =>
  locator.evaluate((element) => element.scrollWidth - element.clientWidth);

const getBox = async (locator: ReturnType<Page['locator']>) => {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();

  return box!;
};

/** The story has no width control: `w` is set on the notice after the page loads. */
const loadNotice = async (page: Page, { w, ...props }: Record<string, unknown>, lang = 'en') => {
  await loadPage(page, NOTICE, lang, props);
  if (typeof w === 'number') {
    await locators.region(page).evaluate((element, value) => {
      (element as HTMLElement).style.width = `${value}px`;
    }, w);
  }
};

/** Counts console.log calls: the stories log onClose and onBack events. */
const countHandlerCalls = (page: Page) => {
  const calls = { count: 0 };
  page.on('console', (message) => {
    if (message.type() === 'log') calls.count += 1;
  });

  return calls;
};

/** Seamless purchase message is checked in both states: processing has its own markup with a spinner. */
const purchaseStates = [
  { spnState: 'default', tags: ['@tooltip', '@description-tooltip'] },
  { spnState: 'processing', tags: ['@spin'] },
] as const;

const purchaseInNotice = (spnState: string, props: Record<string, unknown> = {}) => ({
  ...noticeProps,
  actions_secondaryViewType: 'none',
  trustLine__show: false,
  closable: false,
  spn__show: true,
  spn_price: '$100',
  spn_name: 'SuperApp',
  spn_state: spnState,
  spn_hideDescriptionTooltip: false,
  w: FIGMA_WIDTH,
  ...props,
});

const resolveTokenBackground = (page: Page, token: string) =>
  page.evaluate((name) => {
    const probe = document.createElement('div');
    probe.style.backgroundColor = `var(${name})`;
    document.body.appendChild(probe);
    const color = getComputedStyle(probe).backgroundColor;
    probe.remove();

    return color;
  }, token);

/** Stops the Spin animation at a fixed frame so processing snapshots are stable, as in spin.browser-test. */
const pauseSpinner = (page: Page) =>
  page.addStyleTag({
    content: `
      [data-ui-name="Spin"],
      [data-ui-name="Spin"] circle {
        animation-delay: -1s !important;
        animation-play-state: paused !important;
      }
    `,
  });

/* =====================================================
@visual
Visual states, hover and focus styles, paddings, margins, and snapshots.
===================================================== */
test.describe(`${TAG.VISUAL}`, () => {
  test.describe('Usage meter', () => {
    pairwiseMatrix.forEach((item) => {
      const name = `${item.state}-${item.value}-${item.feature === 'Audit' ? 'short' : 'long'}`;

      test(`Verify usage meter with state=${item.state}, value=${item.value}, ${item.feature === 'Audit' ? 'short' : 'long'} feature`, {
        tag: [TAG.PRIORITY_HIGH, ...METER_TAGS],
      }, async ({ page }) => {
        await loadNotice(page, meterInNotice(item));
        await expect(locators.root(page)).toHaveScreenshot(`${name}.png`);
      });
    });
  });

  test.describe('Notice', () => {
    noticeMatrix.forEach((item) => {
      const name = `notice-${item.theme}-usage-${item.showUsage}-closable-${item.closable}-secondary-${item.secondaryCta}-trust-${item.trustLine}`;

      test(`Verify notice with theme=${item.theme}, usage=${item.showUsage}, closable=${item.closable}, secondaryCta=${item.secondaryCta}, trustLine=${item.trustLine}`, {
        tag: [TAG.PRIORITY_HIGH, ...NOTICE_TAGS],
      }, async ({ page }) => {
        await loadNotice(page, { ...noticeProps, ...rowProps(item) });
        await expect(locators.stand(page)).toHaveScreenshot(`${name}.png`);
      });
    });
  });

  test.describe('Seamless purchase in the notice', () => {
    (['default', 'accent'] as const).forEach((theme) => {
      purchaseStates.forEach(({ spnState, tags }) => {
        test(`Verify notice theme=${theme} with seamless purchase state=${spnState}`, {
          tag: [TAG.PRIORITY_HIGH, ...NOTICE_TAGS, ...tags],
        }, async ({ page }) => {
          await loadNotice(page, purchaseInNotice(spnState, { theme }));
          await pauseSpinner(page);
          await expect(locators.stand(page)).toHaveScreenshot(`notice-${theme}-purchase-${spnState}.png`);
        });
      });
    });
  });
});

/* =====================================================
@functional
Keyboard and mouse interactions - no snapshots here.
We verify states, visibility, and attributes.
===================================================== */
test.describe(`${TAG.FUNCTIONAL}`, () => {
  test.describe('Usage meter', () => {
    test('Verify usage meter is not wider than 340px', {
      tag: [TAG.PRIORITY_MEDIUM, ...METER_TAGS],
    }, async ({ page }) => {
      await loadNotice(page, meterInNotice({ value: 10, feature: 'Audit', w: 600 }));

      const root = await getBox(locators.root(page));
      expect(root.width).toBe(340);
    });

    colorTable.forEach(({ state, theme, fill, text }) => {
      test(`Verify fill and text colors for state=${state}, theme=${theme}`, {
        tag: [TAG.PRIORITY_HIGH, ...METER_TAGS],
      }, async ({ page }) => {
        await loadNotice(page, meterInNotice({ state, theme, value: 50, feature: 'Audit' }));

        await test.step('Verify fill color', async () => {
          await expect(locators.fill(page)).toHaveCSS('background-color', await resolveTokenColor(page, fill));
        });

        await test.step('Verify title and counter colors', async () => {
          const color = await resolveTokenColor(page, text);
          await expect(locators.title(page)).toHaveCSS('color', color);
          await expect(locators.counter(page)).toHaveCSS('color', color);
        });
      });
    });

    test.describe('Long values in a 246px container', () => {
      const figmaCase = { value: 732, max: 1000, feature: 'Titel des Indikators', w: 246 };

      test('Verify title wraps and stays top-aligned with the counter', {
        tag: [TAG.PRIORITY_MEDIUM, ...METER_TAGS],
      }, async ({ page }) => {
        await loadNotice(page, meterInNotice({ ...figmaCase, value: 1234567, max: 10000000 }), 'de');

        const title = await getBox(locators.title(page));
        const counter = await getBox(locators.counter(page));

        expect(title.height).toBeGreaterThan(20);
        expect(counter.y).toBe(title.y);
      });

      test('Verify counter stays on one line', {
        tag: [TAG.PRIORITY_MEDIUM, ...METER_TAGS],
      }, async ({ page }) => {
        await loadNotice(page, meterInNotice({ ...figmaCase, feature: LONG_FEATURE }), 'de');

        expect(await countTextLines(locators.title(page))).toBeGreaterThan(1);
        expect(await countTextLines(locators.counter(page))).toBe(1);
      });

      test('Verify a long word in the title keeps 4px to the counter and does not overflow the container', {
        tag: [TAG.PRIORITY_MEDIUM, ...METER_TAGS],
      }, async ({ page }) => {
        await loadNotice(page, meterInNotice({ ...figmaCase, feature: 'Seitenzugriffsberechtigungsverwaltung' }), 'de');
        const root = await getBox(locators.root(page));
        const title = await getBox(locators.title(page));
        const counter = await getBox(locators.counter(page));

        await test.step('Verify at least 4px gap between title and counter', async () => {
          expect(counter.x - (title.x + title.width)).toBeGreaterThanOrEqual(4);
        });

        await test.step('Verify the counter stays inside the container', async () => {
          expect(counter.x + counter.width).toBeLessThanOrEqual(root.x + root.width);
        });
      });
    });
  });

  test.describe('Notice', () => {
    test('Verify usage counter does not go under the close button', {
      tag: [TAG.PRIORITY_MEDIUM, ...NOTICE_TAGS],
    }, async ({ page }) => {
      await loadNotice(page, { ...noticeProps, usage_feature: LONG_FEATURE, w: 400 });

      const close = await getBox(locators.closeButton(page));
      const counter = await getBox(locators.counter(page));

      expect(counter.x + counter.width).toBeLessThanOrEqual(close.x);
    });

    test('Verify actions stay inside a narrow notice', {
      tag: [TAG.PRIORITY_MEDIUM, ...NOTICE_TAGS],
    }, async ({ page }) => {
      await loadNotice(page, { ...noticeProps, ...trustLineProps('description'), w: 280 });

      expect(await getOverflow(locators.region(page))).toBe(0);
    });

    // Only en is supported for now; the other locales are translated and tested in a separate task.
    test.skip('Verify built-in texts are translated for locale=de', {
      tag: [TAG.PRIORITY_MEDIUM, ...NOTICE_TAGS],
    }, async ({ page }) => {
      // Only en.json has cancelAnytime, cancelAnytimeDetails, back and used.
      const errors: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      await loadNotice(page, { ...noticeProps, ...trustLineProps('description') }, 'de');

      await expect(page.getByText('cancelAnytime')).toHaveCount(0);
      await expect(page.getByText('used')).toHaveCount(0);
      expect(errors.filter((error) => error.includes('MISSING_TRANSLATION'))).toEqual([]);
    });

    test('Verify paddings and close button position match Figma', {
      tag: [TAG.PRIORITY_MEDIUM, ...NOTICE_TAGS],
    }, async ({ page }) => {
      await loadNotice(page, { ...noticeProps, actions_secondaryViewType: 'none', w: FIGMA_WIDTH });

      const region = await getBox(locators.region(page));
      const meter = await getBox(locators.root(page));
      const title = await getBox(page.getByText(TITLE, { exact: true }));
      const text = await getBox(page.getByText(DESCRIPTION));
      const cta = await getBox(page.getByRole('button', { name: PRIMARY_CTA }));
      const close = await getBox(locators.closeButton(page));

      await test.step('Verify header: usage meter 20px from the left and 12px from the top', async () => {
        expect(meter.x - region.x).toBe(20);
        expect(meter.y - region.y).toBe(12);
      });

      await test.step('Verify content: title 16px below the header, description 4px below the title', async () => {
        expect(title.x - region.x).toBe(20);
        expect(title.y - (meter.y + meter.height + 12 + 1)).toBe(16);
        expect(text.y - (title.y + title.height)).toBe(4);
      });

      await test.step('Verify footer: 16px above and below the actions', async () => {
        expect(cta.y - (text.y + text.height)).toBe(32);
        expect(region.y + region.height - (cta.y + cta.height)).toBe(16);
      });

      await test.step('Verify close button 16px from the right and 8px from the top', async () => {
        expect(region.x + region.width - (close.x + close.width)).toBe(16);
        expect(close.y - region.y).toBe(8);
      });
    });

    test('Verify accent theme shows the counter text without the progress bar', {
      tag: [TAG.PRIORITY_HIGH, ...NOTICE_TAGS],
    }, async ({ page }) => {
      await loadNotice(page, { ...noticeProps, theme: 'accent', w: FIGMA_WIDTH });

      await expect(page.getByText('75 of 100 Audit used')).toBeVisible();
      await expect(page.getByRole('meter')).toHaveCount(0);
    });

    test('Verify 8px between primary and secondary CTA', {
      tag: [TAG.PRIORITY_LOW, ...NOTICE_TAGS],
    }, async ({ page }) => {
      await loadNotice(page, { ...noticeProps, actions_secondaryViewType: 'button', w: FIGMA_WIDTH });

      const cta = await getBox(page.getByRole('button', { name: PRIMARY_CTA }));
      const secondary = await getBox(page.getByRole('button', { name: SECONDARY_CTA }));

      expect(secondary.x - (cta.x + cta.width)).toBe(8);
    });

    test('Verify description is not wider than 700px', {
      tag: [TAG.PRIORITY_LOW, ...NOTICE_TAGS],
    }, async ({ page }) => {
      await loadNotice(page, { ...noticeProps, _description: 'Description '.repeat(30), w: 1200 });

      const description = await getBox(page.getByText(/^Description Description/));
      expect(description.width).toBeLessThanOrEqual(700);
    });
  });

  test.describe('Seamless purchase in the notice', () => {
    purchaseStates.forEach(({ spnState, tags }) => {
      test(`Verify seamless purchase state=${spnState} sits under the actions with Figma paddings and the actions background`, {
        tag: [TAG.PRIORITY_HIGH, ...NOTICE_TAGS, ...tags],
      }, async ({ page }) => {
        await loadNotice(page, purchaseInNotice(spnState));
        const region = await getBox(locators.region(page));
        const block = await getBox(locators.purchase(page));
        const cta = await getBox(page.getByRole('button', { name: PRIMARY_CTA }));
        const firstLine = await getBox(locators.purchase(page).locator(':scope > p').first());

        await test.step('Verify 16px between the CTA and the first line', async () => {
          expect(firstLine.y - (cta.y + cta.height)).toBe(16);
        });

        await test.step('Verify 20px on the sides, 16px at the bottom, the block closes the notice', async () => {
          await expect(locators.purchase(page)).toHaveCSS('padding', '0px 20px 16px');
          expect(firstLine.x - region.x).toBe(20);
          expect(region.y + region.height - (block.y + block.height)).toBe(0);
        });

        await test.step('Verify the block has the actions background', async () => {
          await expect(locators.purchase(page)).toHaveCSS('background-color', await resolveTokenBackground(page, '--intergalactic-limits-bg-accent'));
        });
      });

      test(`Verify seamless purchase state=${spnState} has no own background in the accent theme`, {
        tag: [TAG.PRIORITY_MEDIUM, ...NOTICE_TAGS, ...tags],
      }, async ({ page }) => {
        await loadNotice(page, purchaseInNotice(spnState, { theme: 'accent' }));

        await expect(locators.purchase(page)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
      });

      test(`Verify seamless purchase state=${spnState} wraps inside a 280px notice`, {
        tag: [TAG.PRIORITY_MEDIUM, ...NOTICE_TAGS, ...tags],
      }, async ({ page }) => {
        await loadNotice(page, purchaseInNotice(spnState, { w: 280 }));
        const description = locators.purchase(page).locator(':scope > p').last();

        expect(await getOverflow(locators.purchase(page))).toBe(0);
        expect(await countTextLines(description)).toBeGreaterThan(1);
      });
    });
  });

  test('Verify tab order in the notice and closing it with Enter and Space', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...NOTICE_TAGS],
  }, async ({ page }) => {
    await loadNotice(page, { ...noticeProps, ...trustLineProps('description') });
    const calls = countHandlerCalls(page);

    await test.step('Verify tab order', async () => {
      await page.keyboard.press('Tab');
      await expect(page.getByRole('button', { name: PRIMARY_CTA })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: SECONDARY_CTA })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(locators.infoButton(page)).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(locators.closeButton(page)).toBeFocused();
    });

    await test.step('Verify Enter and Space call onClose', async () => {
      await page.keyboard.press('Enter');
      await expect.poll(() => calls.count).toBe(1);
      await page.keyboard.press('Space');
      await expect.poll(() => calls.count).toBe(2);
    });
  });

  test('Verify cancellation details open with Enter and close with Escape', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...NOTICE_TAGS],
  }, async ({ page }) => {
    await loadNotice(page, { ...noticeProps, ...trustLineProps('description') });
    const dialog = page.getByRole('dialog', { name: 'Cancellation details' });

    await locators.infoButton(page).focus();
    await page.keyboard.press('Enter');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText(TRUST_LINE_DETAILS);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(locators.infoButton(page)).toBeFocused();
  });

  test('Verify cancellation details open to the right of the trigger', {
    tag: [TAG.PRIORITY_LOW, TAG.KEYBOARD, ...NOTICE_TAGS],
  }, async ({ page }) => {
    await loadNotice(page, { ...noticeProps, ...trustLineProps('description'), w: FIGMA_WIDTH });

    await locators.infoButton(page).focus();
    await page.keyboard.press('Enter');
    const trigger = await getBox(locators.infoButton(page));
    const popper = await getBox(page.getByRole('dialog', { name: 'Cancellation details' }));

    expect(popper.x).toBeGreaterThanOrEqual(trigger.x + trigger.width);
  });

  purchaseStates.forEach(({ spnState, tags }) => {
    test(`Verify Tab after the CTA with seamless purchase state=${spnState}`, {
      tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...NOTICE_TAGS, ...tags],
    }, async ({ page }) => {
      await loadNotice(page, purchaseInNotice(spnState));

      await page.getByRole('button', { name: PRIMARY_CTA }).focus();
      await page.keyboard.press('Tab');
      if (spnState === 'default') {
        await expect(page.getByRole('button', { name: 'How today’s charge is calculated' })).toBeFocused();
      } else {
        await expect(locators.purchase(page).locator(':focus')).toHaveCount(0);
      }
    });
  });

  test('Verify screen readers get only the meter, not the visible header text', {
    tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...METER_TAGS],
  }, async ({ page }) => {
    await loadNotice(page, meterInNotice({ max: 1000, value: 732, feature: 'Audit' }));

    expect(await locators.root(page).ariaSnapshot()).toBe('- meter "Audit"');
  });

  test('Verify notice region, its name and controls', {
    tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...NOTICE_TAGS],
  }, async ({ page }) => {
    await loadNotice(page, { ...noticeProps, ...trustLineProps('description') });

    await expect(locators.region(page)).toMatchAriaSnapshot(`
      - region "Title":
        - meter "Audit"
        - button "Start free 7-day trial"
        - link "View demo"
        - button "Cancellation details"
        - button "Close notification"
    `);
  });
});
