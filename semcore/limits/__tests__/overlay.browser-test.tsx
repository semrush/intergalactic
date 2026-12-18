import { expect, test } from '@semcore/testing-utils/playwright';
import type { Locator, Page } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const LIST = 'stories/components/limits/tests/examples/overlay/List.tsx';
const INFO_CARDS = 'stories/components/limits/tests/examples/overlay/InfoCards.tsx';
const ACTION_CARDS = 'stories/components/limits/tests/examples/overlay/ActionCards.tsx';
const LIMITED_TABLE = 'stories/components/limits/tests/examples/overlay/LimitedTable.tsx';
const OVERLAY_TAGS = ['@limits', '@base-components', '@flex-box'];

const FIGMA_WIDTH = 800;
const NARROW_WIDTH = 360;
const LONG_TITLE = 'Upgrade your plan to keep crawling pages after you reach the monthly limit of your subscription';
const LONG_DESCRIPTION = 'To increase your daily report limit and get access to historical data, upgrade to a Guru plan. '.repeat(2);
const LONG_WORD = 'Seitenzugriffsberechtigungsverwaltungseinstellungen';

const texts = {
  short: {},
  long: { _title: LONG_TITLE, _description: LONG_DESCRIPTION },
} as const;

/** The trust line story controls. */
const trustLines = {
  none: { trustLine__show: false },
  true: { trustLine__show: true, trustLine_description: false },
  description: { trustLine__show: true, trustLine_description: true },
} as const;

const secondaryLink = { actions_secondaryViewType: 'link' } as const;

/** Seamless purchase story defaults: price 100$, name "The BEST product"; the price details button is hidden unless turned on. */
const PRICE_DETAILS = 'How today’s charge is calculated';
const withSeamlessPurchase = { spn__show: true } as const;
const withUsage = { usage__show: true } as const;

/** "one" labels only the Guru card, so a single card (Guru) still shows its label. */
const promoLabels = {
  none: { cards_basicPromoLabel: '', cards_guruPromoLabel: '' },
  one: { cards_basicPromoLabel: '', cards_guruPromoLabel: 'Best for you' },
  both: { cards_basicPromoLabel: 'Billed today', cards_guruPromoLabel: 'Best for you' },
} as const;

/** Story args of the tier cards: both cards get the same number of items. */
const cardArgs = (items: number) => ({
  cards_basicFeaturesCount: items,
  cards_guruFeaturesCount: items,
});

/**
 * Values are combined only inside an area where they affect each other; the Figma variants above cover the rest.
 * List: 1 and 8 items (4 is in the Figma variants), the long title and description once,
 * and the only footer pair missing from the Figma variants (no trust line + link).
 */
const listRows = [
  { name: 'list-items-1-trust-none-link', props: { features_count: 1, ...trustLines.none, ...secondaryLink } },
  { name: 'list-items-8-long-texts', props: { features_count: 8, ...texts.long } },
] as const;

/**
 * Cards: always 2, one card is not a valid case. Rows add promo labels and 1 / 8 items without the footer;
 * the Figma variant covers 2 cards with the footer, both labels and 4 items.
 */
const cardRows = [
  { cards: 2, footer: false, promo: 'none', items: 1 },
  { cards: 2, footer: false, promo: 'one', items: 8 },
] as const;

const locators = {
  /** The wrapper around the region: it has the background and the backdrop blur. */
  overlay: (page: Page) => page.getByRole('region').locator('..'),
  region: (page: Page) => page.getByRole('region'),
  trustLine: (page: Page) => page.locator('[data-ui-name="Limits.TrustLine"]'),
  infoButton: (page: Page) => locators.trustLine(page).getByRole('button'),
  list: (page: Page, index?: number) => {
    const base = page.getByRole('region').getByRole('list');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  card: (page: Page, index?: number) => {
    const base = page.getByRole('group');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  priceDetailsButton: (page: Page) => page.getByRole('button', { name: PRICE_DETAILS }),
  priceDetails: (page: Page) => page.getByRole('dialog', { name: PRICE_DETAILS }),
  secondaryCta: (page: Page) => page.getByRole('button', { name: 'View demo' }),
};

const getBox = async (locator: Locator) => {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();

  return box!;
};

const getOverflow = (locator: Locator) => locator.evaluate((element) => element.scrollWidth - element.clientWidth);

/**
 * The overlay is absolutely positioned and the example has no positioned parent, so it fills the viewport: its width is the viewport width.
 * The List story shows the usage meter by default; the tests turn it off unless they set it.
 */
const loadOverlay = async (page: Page, story: string, props: Record<string, unknown> = {}, width = FIGMA_WIDTH) => {
  await page.setViewportSize({ width, height: 1000 });
  // Baseline of these tests: trust line on without details, no usage meter (both groups are off in the stories).
  await loadPage(page, story, 'en', { _withLimitsProvider: true, ...trustLines.true, ...(story === LIST && { usage__show: false }), ...props });
};

/* =====================================================
@visual
Visual states, hover and focus styles, paddings, margins, and snapshots.
===================================================== */
test.describe(`${TAG.VISUAL}`, () => {
  test.describe('Figma variants', () => {
    /** Positive cases from the Figma frames "layout", "mandatory" and "all", wide screen. Cards without footer are in the cards rows below. */
    [
      { name: 'figma-list', story: LIST, props: { ...secondaryLink, ...trustLines.true } },
      { name: 'figma-list-usage', story: LIST, props: { ...withUsage, ...secondaryLink, ...trustLines.description } },
      { name: 'figma-cards-footer', story: INFO_CARDS, props: { ...promoLabels.both, ...trustLines.true } },
    ].forEach(({ name, story, props }) => {
      test(`Verify ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
      }, async ({ page }) => {
        await loadOverlay(page, story, { ...props });

        await expect(locators.overlay(page)).toHaveScreenshot(`${name}.png`);
      });
    });
  });

  test.describe('Seamless purchase', () => {
    /** The look of the message and its processing state are covered by the SeamlessPurchaseNotice tests; here only where it goes. */
    [
      { name: 'spn-default', story: INFO_CARDS, props: {}, tags: [...OVERLAY_TAGS, '@divider'] },
      { name: 'spn-cards-both-default', story: ACTION_CARDS, props: { cards_seamlessPurchaseCards: 'both' }, tags: OVERLAY_TAGS },
    ].forEach(({ name, story, props, tags }) => {
      test(`Verify ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_HIGH, ...tags],
      }, async ({ page }) => {
        await loadOverlay(page, story, { ...promoLabels.both, ...withSeamlessPurchase, ...props });

        await expect(locators.overlay(page)).toHaveScreenshot(`${name}.png`);
      });
    });

    /** The trust line has its own skeleton; here both skeletons are in the column layout, the notice test has the row one. */
    test('Verify skeletons of the trust line and seamless purchase while the texts provider is not loaded', {
      tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS, '@divider'],
    }, async ({ page }) => {
      await loadOverlay(page, LIST, { ...withSeamlessPurchase, _withLimitsProvider: false });

      await expect(locators.overlay(page)).toHaveScreenshot('list-skeleton.png');
    });
  });

  test.describe('List', () => {
    listRows.forEach(({ name, props }) => {
      test(`Verify overlay ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
      }, async ({ page }) => {
        await loadOverlay(page, LIST, { ...props });

        await expect(locators.overlay(page)).toHaveScreenshot(`${name}.png`);
      });
    });
  });

  test.describe('Cards', () => {
    cardRows.forEach(({ cards, footer, promo, items }) => {
      const name = `cards-${cards}-footer-${footer}-promo-${promo}-items-${items}`;

      test(`Verify overlay ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
      }, async ({ page }) => {
        await loadOverlay(page, footer ? INFO_CARDS : ACTION_CARDS, {
          ...cardArgs(items),
          ...promoLabels[promo],
        });

        await expect(locators.overlay(page)).toHaveScreenshot(`${name}.png`);
      });
    });
  });

  test.describe('Narrow screen', () => {
    [
      { name: 'list', story: LIST },
      { name: 'info-cards', story: INFO_CARDS },
      { name: 'action-cards', story: ACTION_CARDS },
    ].forEach(({ name, story }) => {
      test(`Verify narrow overlay ${name}`, {
        tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
      }, async ({ page }) => {
        await loadOverlay(page, story, {}, NARROW_WIDTH);

        await expect(locators.overlay(page)).toHaveScreenshot(`narrow-${name}.png`);
      });
    });
  });

  test('Verify overlay over table rows', {
    tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS, '@data-table'],
  }, async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 1000 });
    await loadPage(page, LIMITED_TABLE, 'en');
    const table = page.getByRole('grid', { name: 'Limited table example' });
    await expect(table.locator('[data-ui-name="Limits.Overlay"]')).toBeVisible();

    await page.keyboard.press('Tab');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');

    await expect(table).toHaveScreenshot('over-table.png');
  });
});

/* =====================================================
@functional
Keyboard and mouse interactions - no snapshots here.
We verify states, visibility, and attributes.
===================================================== */
test.describe(`${TAG.FUNCTIONAL}`, () => {
  test.describe('Layout by Figma', () => {
    test('Verify cards with a different number of items have the same height and CTAs on one line', {
      tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS, '@button'],
    }, async ({ page }) => {
      const unequalItems = { cards_basicFeaturesCount: 1, cards_guruFeaturesCount: 8 };

      await test.step('Verify info cards have the same height', async () => {
        await loadOverlay(page, INFO_CARDS, unequalItems);

        expect((await getBox(locators.card(page, 0))).height).toBe((await getBox(locators.card(page, 1))).height);
      });

      await test.step('Verify CTAs of action cards are on one line', async () => {
        await loadOverlay(page, ACTION_CARDS, unequalItems);
        const [basic, guru] = [locators.card(page, 0), locators.card(page, 1)];

        expect((await getBox(basic)).height).toBe((await getBox(guru)).height);
        expect((await getBox(basic.getByRole('button'))).y).toBe((await getBox(guru.getByRole('button'))).y);
      });
    });

    test('Verify one long word in the title wraps without horizontal overflow', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadOverlay(page, LIST, { _title: LONG_WORD });

      expect(await getOverflow(locators.region(page))).toBe(0);
      expect(await getOverflow(locators.list(page, 0))).toBe(0);
    });
  });

  test.describe('Seamless purchase', () => {
    test('Verify price details follow the trust line in tab order, open with Enter and close with Escape', {
      tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...OVERLAY_TAGS, '@tooltip', '@description-tooltip'],
    }, async ({ page }) => {
      await loadOverlay(page, LIST, { ...withSeamlessPurchase, ...trustLines.description, spn_hideDescriptionTooltip: false });

      await test.step('Verify tab order: CTAs, trust line details, price details', async () => {
        await locators.secondaryCta(page).focus();
        await page.keyboard.press('Tab');
        await expect(locators.infoButton(page)).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(locators.priceDetailsButton(page)).toBeFocused();
      });

      await test.step('Verify Enter opens price details, Escape closes them and returns focus', async () => {
        await page.keyboard.press('Enter');
        await expect(locators.priceDetails(page)).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(locators.priceDetails(page)).toHaveCount(0);
        await expect(locators.priceDetailsButton(page)).toBeFocused();
      });
    });
  });

  test.describe('Keyboard, mouse and accessibility', () => {
    test('Verify tab order: primary CTA, secondary CTA, trust line details', {
      tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...OVERLAY_TAGS, '@button', '@link', '@tooltip'],
    }, async ({ page }) => {
      await loadOverlay(page, LIST, { ...secondaryLink, ...trustLines.description });

      await page.keyboard.press('Tab');
      await expect(page.getByRole('button', { name: 'Start free 7-day trial' })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: 'View demo' })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(locators.infoButton(page)).toBeFocused();
    });

    test('Verify card CTAs go in tab order from left to right', {
      tag: [TAG.PRIORITY_MEDIUM, TAG.KEYBOARD, ...OVERLAY_TAGS, '@button'],
    }, async ({ page }) => {
      await loadOverlay(page, ACTION_CARDS);

      await page.keyboard.press('Tab');
      await expect(locators.card(page, 0).getByRole('button')).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(locators.card(page, 1).getByRole('button')).toBeFocused();
    });

    test('Verify accessibility tree of the overlay with cards', {
      tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadOverlay(page, INFO_CARDS, { ...promoLabels.both });

      await expect(locators.region(page)).toMatchAriaSnapshot(`
        - region "Title":
          - heading "Title" [level=3]
          - text: /Description/
          - group "Basic":
            - text: Billed today
            - heading "Basic" [level=4]
            - text: /\\$99/
            - list:
              - listitem: /requests\\/day/
              - listitem: /keywords to track\\/day/
              - listitem: /backlink reports\\/day/
              - listitem: /pages to crawl\\/month/
          - group "Guru":
            - text: Best for you
            - heading "Guru" [level=4]
            - text: /\\$200/
            - list:
              - listitem: /requests\\/day/
              - listitem: /keywords to track\\/day/
              - listitem: /backlink reports\\/day/
              - listitem: /pages to crawl\\/month/
          - button "Start free 7-day trial"
          - button "View demo"
          - text: Cancel anytime
      `);
    });
  });
});
