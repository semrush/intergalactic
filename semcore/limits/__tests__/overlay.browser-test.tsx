import { expect, test } from '@semcore/testing-utils/playwright';
import type { Locator, Page } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const LIST = 'stories/components/limits/tests/examples/overlay/List.tsx';
const INFO_CARDS = 'stories/components/limits/tests/examples/overlay/InfoCards.tsx';
const ACTION_CARDS = 'stories/components/limits/tests/examples/overlay/ActionCards.tsx';
const OVERLAY_TAGS = ['@limits', '@base-components', '@flex-box'];

const FIGMA_WIDTH = 800;
const NARROW_WIDTH = 360;
const LONG_TITLE = 'Upgrade your plan to keep crawling pages after you reach the monthly limit of your subscription';
const LONG_DESCRIPTION = 'To increase your daily report limit and get access to historical data, upgrade to a Guru plan. '.repeat(2);
const LONG_WORD = 'Seitenzugriffsberechtigungsverwaltungseinstellungen';

const texts = {
  short: {},
  long: { title: LONG_TITLE, description: LONG_DESCRIPTION },
} as const;

/** The trust line story control: any value except "no description" renders the details tooltip with a fixed text. */
const TRUST_LINE_DETAILS = 'Some description text';
const trustLines = {
  none: { trustLine__show: false },
  true: { trustLine__show: true, trustLine_description: 'no description' },
  description: { trustLine__show: true, trustLine_description: 'with description' },
} as const;

const secondaryLink = { actions_secondaryViewType: 'link' } as const;
const withUsage = { usage__show: true } as const;

/** "one" labels only the Guru card, so a single card (Guru) still shows its label. */
const promoLabels = {
  none: { cards_basicPromoLabel: '', cards_guruPromoLabel: '' },
  one: { cards_basicPromoLabel: '', cards_guruPromoLabel: 'Best for you' },
  both: { cards_basicPromoLabel: 'Billed today', cards_guruPromoLabel: 'Best for you' },
} as const;

/** Story args of the tier cards: one card is Guru, both cards get the same number of items. */
const cardArgs = (cards: 1 | 2, items: number) => ({
  cards_cardsViewType: cards === 1 ? 'guru' : 'both',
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
 * Cards: pairs that affect the layout — cards count × promo labels, cards count × items, cards count × footer, footer × items.
 * With the Figma variant (2 cards, footer, both labels, 4 items) these 5 rows cover all of them.
 */
const cardRows = [
  { cards: 1, footer: true, promo: 'none', items: 1 },
  { cards: 1, footer: true, promo: 'one', items: 8 },
  { cards: 1, footer: false, promo: 'both', items: 4 },
  { cards: 2, footer: false, promo: 'none', items: 1 },
  { cards: 2, footer: false, promo: 'one', items: 8 },
] as const;

const locators = {
  /** The wrapper around the region: it has the background and the backdrop blur. */
  overlay: (page: Page) => page.getByRole('region').locator('..'),
  region: (page: Page) => page.getByRole('region'),
  title: (page: Page) => page.getByRole('region').getByRole('heading').first(),
  description: (page: Page) => locators.title(page).locator('xpath=following-sibling::*[1]'),
  actions: (page: Page) => page.locator('[data-ui-name="Limits.Actions"]'),
  trustLine: (page: Page) => page.locator('[data-ui-name="Limits.TrustLine"]'),
  infoButton: (page: Page) => locators.trustLine(page).getByRole('button'),
  meter: (page: Page) => page.getByRole('meter'),
  list: (page: Page, index?: number) => {
    const base = page.getByRole('region').getByRole('list');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  item: (page: Page, index?: number) => {
    const base = locators.list(page, 0).getByRole('listitem');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  card: (page: Page, index?: number) => {
    const base = page.getByRole('group');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  promoLabel: (card: Locator) => card.getByText(/^(Billed today|Best for you)$/),
};

const getBox = async (locator: Locator) => {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();

  return box!;
};

const bottom = (box: { y: number; height: number }) => box.y + box.height;

const getOverflow = (locator: Locator) => locator.evaluate((element) => element.scrollWidth - element.clientWidth);

/**
 * The overlay fills the page, so its width is set by the viewport: the page has 8px margins on both sides.
 * The List story shows the usage meter by default; the tests turn it off unless they set it.
 */
const loadOverlay = async (page: Page, story: string, props: Record<string, unknown> = {}, width = FIGMA_WIDTH) => {
  await page.setViewportSize({ width: width + 16, height: 1000 });
  await loadPage(page, story, 'en', story === LIST ? { usage__show: false, ...props } : props);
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
      { name: 'figma-cards-footer-mandatory', story: INFO_CARDS, props: { ...promoLabels.both, ...trustLines.none } },
      { name: 'figma-cards-footer-trust-details', story: INFO_CARDS, props: { ...promoLabels.both, ...trustLines.description } },
    ].forEach(({ name, story, props }) => {
      test(`Verify ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
      }, async ({ page }) => {
        await loadOverlay(page, story, { ...props });

        await expect(locators.overlay(page)).toHaveScreenshot(`${name}.png`);
      });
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
          ...cardArgs(cards, items),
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
      test.fixme(`Verify narrow overlay ${name}`, {
        tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
        annotation: { type: 'issue', description: 'Narrow layout is partial: at 360px the cards wrap but stay 304px wide instead of 320px, the footer buttons stay in a row' },
      }, async ({ page }) => {
        await loadOverlay(page, story, {}, NARROW_WIDTH);

        await expect(locators.overlay(page)).toHaveScreenshot(`narrow-${name}.png`);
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
  test.describe('Layout by Figma', () => {
    test('Verify title is 20/24 semibold and description 16/24, centered, 12px between them', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS, '@typography'],
    }, async ({ page }) => {
      await loadOverlay(page, LIST);
      const title = locators.title(page);
      const description = locators.description(page);

      await test.step('Verify fonts and alignment', async () => {
        await expect(title).toHaveCSS('font-size', '20px');
        await expect(title).toHaveCSS('line-height', '24px');
        await expect(title).toHaveCSS('font-weight', '600');
        await expect(title).toHaveCSS('text-align', 'center');
        await expect(description).toHaveCSS('font-size', '16px');
        await expect(description).toHaveCSS('line-height', '24px');
      });

      await test.step('Verify 12px between the title and the description', async () => {
        expect((await getBox(description)).y - bottom(await getBox(title))).toBe(12);
      });
    });

    test.fixme('Verify 16px from the top of the overlay to the title and from the trust line to the bottom', {
      tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'The content has 20px padding on all sides: 20px above the title and below the footer instead of 16px (Figma: 20px only on the sides)' },
    }, async ({ page }) => {
      await loadOverlay(page, LIST);
      const region = await getBox(locators.region(page));

      expect((await getBox(locators.title(page))).y - region.y).toBe(16);
      expect(bottom(region) - bottom(await getBox(locators.trustLine(page)))).toBe(16);
    });

    test('Verify vertical spacing with the list: 16px to the list, 16px to the actions, 16px to the trust line', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadOverlay(page, LIST);
      const description = await getBox(locators.description(page));
      const list = await getBox(locators.list(page, 0));
      const actions = await getBox(locators.actions(page));
      const trustLine = await getBox(locators.trustLine(page));

      expect(list.y - bottom(description)).toBe(16);
      expect(actions.y - bottom(list)).toBe(16);
      expect(trustLine.y - bottom(actions)).toBe(16);
    });

    test('Verify vertical spacing with the cards: 24px to the cards, 16px to the actions', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadOverlay(page, INFO_CARDS);
      const card = await getBox(locators.card(page, 0));

      expect(card.y - bottom(await getBox(locators.description(page)))).toBe(24);
      expect((await getBox(locators.actions(page))).y - bottom(card)).toBe(16);
    });

    [1, 8].forEach((itemsCount) => {
      test(`Verify 8px between list items with ${itemsCount} item(s)`, {
        tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
      }, async ({ page }) => {
        await loadOverlay(page, LIST, { features_count: itemsCount });
        const items = locators.item(page);

        await expect(items).toHaveCount(itemsCount);
        for (let i = 1; i < itemsCount; i++) {
          expect((await getBox(items.nth(i))).y - bottom(await getBox(items.nth(i - 1)))).toBe(8);
        }
        expect((await getBox(locators.actions(page))).y - bottom(await getBox(locators.list(page, 0)))).toBe(16);
      });
    });

    test('Verify cards: 16px gap, 16px padding, 8px radius, accent background of the accent card', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadOverlay(page, INFO_CARDS);
      const [basic, guru] = [locators.card(page, 0), locators.card(page, 1)];

      expect((await getBox(guru)).x - (await getBox(basic)).x - (await getBox(basic)).width).toBe(16);
      for (const card of [basic, guru]) {
        await expect(card).toHaveCSS('padding', '16px');
        await expect(card).toHaveCSS('border-radius', '8px');
      }
      const accent = await page.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue('--intergalactic-limits-bg-accent').trim());
      expect(accent).not.toBe('');
      expect(await guru.evaluate((element, token) => {
        const probe = document.createElement('div');
        probe.style.backgroundColor = token;
        document.body.append(probe);
        const expected = getComputedStyle(probe).backgroundColor;
        probe.remove();

        return getComputedStyle(element).backgroundColor === expected;
      }, accent)).toBe(true);
    });

    test('Verify cards with a different number of items have the same height and CTAs on one line', {
      tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS, '@button'],
    }, async ({ page }) => {
      const unequalItems = { cards_basicFeaturesCount: 1, cards_guruFeaturesCount: 8 };

      await test.step('Verify info cards have the same height', async () => {
        await loadOverlay(page, INFO_CARDS, unequalItems);

        expect((await getBox(locators.card(page, 0))).height).toBe((await getBox(locators.card(page, 1))).height);
      });

      await test.step('Verify CTAs of action cards are at the bottom of both cards', async () => {
        await loadOverlay(page, ACTION_CARDS, unequalItems);
        const [basic, guru] = [locators.card(page, 0), locators.card(page, 1)];

        expect((await getBox(basic)).height).toBe((await getBox(guru)).height);
        for (const card of [basic, guru]) {
          expect(bottom(await getBox(card)) - bottom(await getBox(card.getByRole('button')))).toBe(17);
        }
      });
    });

    test('Verify footer and card CTAs are size L (44px), card CTA 16px under the list', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS, '@button'],
    }, async ({ page }) => {
      await test.step('Verify footer CTAs', async () => {
        await loadOverlay(page, LIST, { actions_secondaryViewType: 'button' });
        const buttons = locators.actions(page).getByRole('button');

        await expect(buttons).toHaveCount(2);
        for (const button of await buttons.all()) {
          expect(Math.round((await getBox(button)).height)).toBe(44);
        }
      });

      await test.step('Verify card CTAs', async () => {
        await loadOverlay(page, ACTION_CARDS);

        for (const card of await locators.card(page).all()) {
          const cta = card.getByRole('button');
          expect(Math.round((await getBox(cta)).height)).toBe(44);
          expect((await getBox(cta)).y - bottom(await getBox(card.getByRole('list')))).toBe(16);
        }
      });
    });

    test('Verify long description is not wider than 620px in a wide container', {
      tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadOverlay(page, LIST, { description: LONG_DESCRIPTION }, 1200);

      expect((await getBox(locators.description(page))).width).toBeLessThanOrEqual(620);
    });

    test('Verify long texts wrap without horizontal overflow', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      const cases = [
        { name: 'long title and description', props: texts.long },
        { name: 'one long word in the title', props: { title: LONG_WORD } },
        { name: 'eight items with a long one', props: { features_count: 8 } },
      ];

      for (const { name, props } of cases) {
        await test.step(`Verify ${name}`, async () => {
          await loadOverlay(page, LIST, { ...props });

          expect(await getOverflow(locators.region(page))).toBe(0);
          expect(await getOverflow(locators.list(page, 0))).toBe(0);
        });
      }
    });

    test.fixme('Verify an empty list adds no extra space before the actions', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'features={[]} renders an empty list, so its 16px gap doubles the space between the description and the actions' },
    }, async ({ page }) => {
      await loadOverlay(page, LIST, { features_count: 0 });

      expect((await getBox(locators.actions(page))).y - bottom(await getBox(locators.description(page)))).toBe(16);
    });
  });

  test.describe('Background and open defects by Figma', () => {
    test.fixme('Verify overlay background is overlay-limitation-secondary', {
      tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'The overlay has no background: it is transparent, only blurred' },
    }, async ({ page }) => {
      await loadOverlay(page, LIST);
      const expected = await page.evaluate(() => {
        const probe = document.createElement('div');
        probe.style.backgroundColor = 'var(--intergalactic-overlay-limitation-secondary)';
        document.body.append(probe);
        const color = getComputedStyle(probe).backgroundColor;
        probe.remove();

        return color;
      });

      expect(expected).not.toBe('rgba(0, 0, 0, 0)');
      await expect(locators.overlay(page)).toHaveCSS('background-color', expected);
    });

    test('Verify footer actions and the list are centered', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      const center = (box: { x: number; width: number }) => box.x + box.width / 2;

      for (const story of [LIST, INFO_CARDS]) {
        await test.step(`Verify ${story.split('/').pop()}`, async () => {
          await loadOverlay(page, story);
          const region = center(await getBox(locators.region(page)));
          const buttons = locators.actions(page).locator(':scope > *');
          const first = await getBox(buttons.first());
          const last = await getBox(buttons.last());

          expect(Math.abs((first.x + last.x + last.width) / 2 - region)).toBeLessThanOrEqual(1);
        });
      }

      await test.step('Verify list items are centered', async () => {
        await loadOverlay(page, LIST);

        expect(Math.abs(center(await getBox(locators.item(page, 0))) - center(await getBox(locators.region(page))))).toBeLessThanOrEqual(1);
      });
    });

    test.fixme('Verify overlay backdrop blur is 3px', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'backdrop-filter is blur(10px), Figma has 3px' },
    }, async ({ page }) => {
      await loadOverlay(page, LIST);

      await expect(locators.overlay(page)).toHaveCSS('backdrop-filter', 'blur(3px)');
    });

    test('Verify tier name is 18/24 semibold', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadOverlay(page, INFO_CARDS);
      const name = locators.card(page, 0).getByRole('heading');

      await expect(name).toHaveCSS('font-size', '18px');
      await expect(name).toHaveCSS('line-height', /^24/);
      await expect(name).toHaveCSS('font-weight', '600');
    });

    test.fixme('Verify two cards are 302px wide and fit the 620px content', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'Card width 270px is the content box: with paddings and border the card is 304px, the row is 624px and overflows the 620px content' },
    }, async ({ page }) => {
      await loadOverlay(page, INFO_CARDS);

      expect((await getBox(locators.card(page, 0))).width).toBe(302);
      expect(await getOverflow(locators.region(page))).toBe(0);
    });

    test.fixme('Verify promo label is 28px high and 11px above the card', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'Promo label is 32px high (8px paddings + 16px line) instead of 28px, and sits 10px above the card instead of 11px' },
    }, async ({ page }) => {
      await loadOverlay(page, INFO_CARDS);
      const card = locators.card(page, 1);
      const label = await getBox(locators.promoLabel(card));

      expect(Math.round(label.height)).toBe(28);
      expect(Math.round(label.y - (await getBox(card)).y)).toBe(-11);
    });

    test('Verify default card border is border-secondary', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadOverlay(page, INFO_CARDS);
      const expected = await page.evaluate(() => {
        const probe = document.createElement('div');
        probe.style.borderColor = 'var(--intergalactic-border-secondary)';
        document.body.append(probe);
        const color = getComputedStyle(probe).borderTopColor;
        probe.remove();

        return color;
      });

      await expect(locators.card(page, 0)).toHaveCSS('border-top-color', expected);
    });

    test.fixme('Verify narrow overlay: cards in a column, 320px wide, 20px side paddings, no overflow', {
      tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'Narrow layout is partial: at 360px the cards wrap into a column but stay 304px wide instead of 320px' },
    }, async ({ page }) => {
      await loadOverlay(page, INFO_CARDS, {}, NARROW_WIDTH);
      const region = await getBox(locators.region(page));
      const [first, second] = [await getBox(locators.card(page, 0)), await getBox(locators.card(page, 1))];

      expect(await getOverflow(locators.region(page))).toBe(0);
      expect(first.width).toBe(320);
      expect(second.y - bottom(first)).toBe(16);
      expect((await getBox(locators.description(page))).x - region.x).toBe(20);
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

    test('Verify trust line details open with Enter and close with Escape, focus returns to the trigger', {
      tag: [TAG.PRIORITY_MEDIUM, TAG.KEYBOARD, ...OVERLAY_TAGS, '@tooltip', '@description-tooltip'],
    }, async ({ page }) => {
      await loadOverlay(page, LIST, { ...trustLines.description });
      const trigger = locators.infoButton(page);

      await trigger.focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('dialog')).toContainText(TRUST_LINE_DETAILS);

      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toHaveCount(0);
      await expect(trigger).toBeFocused();
    });

    test('Verify clicking a CTA keeps the overlay in place', {
      tag: [TAG.PRIORITY_LOW, TAG.MOUSE, ...OVERLAY_TAGS, '@button'],
    }, async ({ page }) => {
      await loadOverlay(page, ACTION_CARDS);
      const before = await getBox(locators.region(page));

      await locators.card(page, 1).getByRole('button').click();

      await expect(locators.region(page)).toBeVisible();
      expect(await getBox(locators.region(page))).toEqual(before);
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
