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

const trustLines = {
  none: { trustLine: false },
  true: { trustLine: true, trustLineDescription: '' },
  description: { trustLine: true, trustLineDescription: 'Cancel in your profile settings before the next billing date' },
} as const;

/** "one" labels only the Guru card, so a single card (Guru) still shows its label. */
const promoLabels = {
  none: { basicPromoLabel: '', guruPromoLabel: '' },
  one: { basicPromoLabel: '', guruPromoLabel: 'Best for you' },
  both: { basicPromoLabel: 'Billed today', guruPromoLabel: 'Best for you' },
} as const;

/** Pairwise: usage × trustLine × secondaryCta × itemsCount × text; 9 rows cover every pair of values. */
const listMatrix = [
  { usage: false, trust: 'true', secondary: 'button', items: 8, text: 'long' },
  { usage: true, trust: 'true', secondary: 'link', items: 1, text: 'short' },
  { usage: false, trust: 'description', secondary: 'button', items: 4, text: 'short' },
  { usage: true, trust: 'none', secondary: 'link', items: 4, text: 'long' },
  { usage: false, trust: 'none', secondary: 'button', items: 1, text: 'long' },
  { usage: true, trust: 'description', secondary: 'link', items: 8, text: 'short' },
  { usage: true, trust: 'description', secondary: 'button', items: 1, text: 'long' },
  { usage: false, trust: 'none', secondary: 'link', items: 8, text: 'short' },
  { usage: false, trust: 'true', secondary: 'button', items: 4, text: 'long' },
] as const;

/** Pairwise: cardsCount × trustLine × secondaryCta × promo × text; 9 rows. */
const infoCardsMatrix = [
  { cards: 1, trust: 'true', secondary: 'button', promo: 'both', text: 'long' },
  { cards: 2, trust: 'true', secondary: 'link', promo: 'none', text: 'short' },
  { cards: 1, trust: 'description', secondary: 'button', promo: 'one', text: 'short' },
  { cards: 2, trust: 'none', secondary: 'link', promo: 'one', text: 'long' },
  { cards: 1, trust: 'none', secondary: 'button', promo: 'none', text: 'long' },
  { cards: 2, trust: 'description', secondary: 'link', promo: 'both', text: 'short' },
  { cards: 2, trust: 'description', secondary: 'button', promo: 'none', text: 'long' },
  { cards: 1, trust: 'none', secondary: 'link', promo: 'both', text: 'short' },
  { cards: 1, trust: 'true', secondary: 'button', promo: 'one', text: 'long' },
] as const;

/** Pairwise: cardsCount × promo × itemsCount × text; 9 rows. */
const actionCardsMatrix = [
  { cards: 1, promo: 'both', items: 8, text: 'long' },
  { cards: 1, promo: 'none', items: 1, text: 'short' },
  { cards: 2, promo: 'one', items: 1, text: 'long' },
  { cards: 2, promo: 'both', items: 4, text: 'short' },
  { cards: 2, promo: 'one', items: 8, text: 'short' },
  { cards: 2, promo: 'none', items: 4, text: 'long' },
  { cards: 1, promo: 'one', items: 4, text: 'long' },
  { cards: 1, promo: 'both', items: 1, text: 'long' },
  { cards: 2, promo: 'none', items: 8, text: 'short' },
] as const;

const locators = {
  overlay: (page: Page) => page.locator('[data-ui-name="Limits.Overlay"]').first(),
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

/* =====================================================
@visual
Visual states, hover and focus styles, paddings, margins, and snapshots.
===================================================== */
test.describe(`${TAG.VISUAL}`, () => {
  test.describe('List', () => {
    listMatrix.forEach(({ usage, trust, secondary, items, text }) => {
      const name = `list-usage-${usage}-trust-${trust}-${secondary}-items-${items}-${text}`;

      test(`Verify overlay ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
      }, async ({ page }) => {
        await loadPage(page, LIST, 'en', {
          w: FIGMA_WIDTH,
          showUsage: usage,
          ...trustLines[trust],
          secondaryCtaView: secondary,
          itemsCount: items,
          ...texts[text],
        });

        await expect(locators.overlay(page)).toHaveScreenshot(`${name}.png`);
      });
    });
  });

  test.describe('Info cards', () => {
    infoCardsMatrix.forEach(({ cards, trust, secondary, promo, text }) => {
      const name = `info-cards-${cards}-trust-${trust}-${secondary}-promo-${promo}-${text}`;

      test(`Verify overlay ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
      }, async ({ page }) => {
        await loadPage(page, INFO_CARDS, 'en', {
          w: FIGMA_WIDTH,
          cardsCount: cards,
          ...trustLines[trust],
          secondaryCtaView: secondary,
          ...promoLabels[promo],
          ...texts[text],
        });

        await expect(locators.overlay(page)).toHaveScreenshot(`${name}.png`);
      });
    });
  });

  test.describe('Action cards', () => {
    actionCardsMatrix.forEach(({ cards, promo, items, text }) => {
      const name = `action-cards-${cards}-promo-${promo}-items-${items}-${text}`;

      test(`Verify overlay ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
      }, async ({ page }) => {
        await loadPage(page, ACTION_CARDS, 'en', {
          w: FIGMA_WIDTH,
          cardsCount: cards,
          ...promoLabels[promo],
          itemsCount: items,
          ...texts[text],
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
        annotation: { type: 'issue', description: 'No narrow layout: at 360px the cards stay in a row and overflow the overlay, the text has no 20px side paddings' },
      }, async ({ page }) => {
        await loadPage(page, story, 'en', { w: NARROW_WIDTH });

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
    test('Verify title is 20/24 semibold and description 16/24, centered, 12px between them, 16px from the top', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS, '@typography'],
    }, async ({ page }) => {
      await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH });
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

      await test.step('Verify 16px from the top and 12px between the title and the description', async () => {
        const titleBox = await getBox(title);

        expect(titleBox.y - (await getBox(locators.region(page))).y).toBe(16);
        expect((await getBox(description)).y - bottom(titleBox)).toBe(12);
      });
    });

    test('Verify vertical spacing with the list: 16px to the list, 16px to the actions, 16px to the trust line and the bottom', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH });
      const description = await getBox(locators.description(page));
      const list = await getBox(locators.list(page, 0));
      const actions = await getBox(locators.actions(page));
      const trustLine = await getBox(locators.trustLine(page));

      expect(list.y - bottom(description)).toBe(16);
      expect(actions.y - bottom(list)).toBe(16);
      expect(trustLine.y - bottom(actions)).toBe(16);
      expect(bottom(await getBox(locators.region(page))) - bottom(trustLine)).toBe(16);
    });

    test('Verify vertical spacing with the cards: 24px to the cards, 16px to the actions', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadPage(page, INFO_CARDS, 'en', { w: FIGMA_WIDTH });
      const card = await getBox(locators.card(page, 0));

      expect(card.y - bottom(await getBox(locators.description(page)))).toBe(24);
      expect((await getBox(locators.actions(page))).y - bottom(card)).toBe(16);
    });

    [1, 8].forEach((itemsCount) => {
      test(`Verify 8px between list items with ${itemsCount} item(s)`, {
        tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
      }, async ({ page }) => {
        await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH, itemsCount });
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
      await loadPage(page, INFO_CARDS, 'en', { w: FIGMA_WIDTH });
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

    test('Verify cards with a different number of items have the same height', {
      tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadPage(page, INFO_CARDS, 'en', {
        w: FIGMA_WIDTH,
        basicCard: { title: 'Basic', price: { value: '$99', period: 'mo' }, items: [{ description: 'requests/day', count: 10 }] },
        itemsCount: 8,
      });

      expect((await getBox(locators.card(page, 0))).height).toBe((await getBox(locators.card(page, 1))).height);
    });

    test('Verify footer and card CTAs are size L (44px), card CTA 16px under the list', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS, '@button'],
    }, async ({ page }) => {
      await test.step('Verify footer CTAs', async () => {
        await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH, secondaryCtaView: 'button' });
        const buttons = locators.actions(page).getByRole('button');

        await expect(buttons).toHaveCount(2);
        for (const button of await buttons.all()) {
          expect(Math.round((await getBox(button)).height)).toBe(44);
        }
      });

      await test.step('Verify card CTAs', async () => {
        await loadPage(page, ACTION_CARDS, 'en', { w: FIGMA_WIDTH });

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
      await loadPage(page, LIST, 'en', { w: 1200, description: LONG_DESCRIPTION });

      expect((await getBox(locators.description(page))).width).toBeLessThanOrEqual(620);
    });

    test('Verify long texts wrap without horizontal overflow', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      const cases = [
        { name: 'long title and description', props: texts.long },
        { name: 'one long word in the title', props: { title: LONG_WORD } },
        { name: 'eight items with a long one', props: { itemsCount: 8 } },
      ];

      for (const { name, props } of cases) {
        await test.step(`Verify ${name}`, async () => {
          await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH, ...props });

          expect(await getOverflow(locators.region(page))).toBe(0);
          expect(await getOverflow(locators.list(page, 0))).toBe(0);
        });
      }
    });

    test.fixme('Verify an empty list adds no extra space before the actions', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'features={[]} renders an empty list, so its 16px gap doubles the space between the description and the actions' },
    }, async ({ page }) => {
      await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH, features: [] });

      expect((await getBox(locators.actions(page))).y - bottom(await getBox(locators.description(page)))).toBe(16);
    });
  });

  test.describe('Background and open defects by Figma', () => {
    test.fixme('Verify overlay background is overlay-limitation-secondary', {
      tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'The overlay has no background: it is transparent, only blurred' },
    }, async ({ page }) => {
      await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH });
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

    test.fixme('Verify footer actions and the list are centered', {
      tag: [TAG.PRIORITY_HIGH, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'The inner content is not centered after the overlay got a wrapper: actions and list stretch to the content width and their items stick to the left' },
    }, async ({ page }) => {
      const center = (box: { x: number; width: number }) => box.x + box.width / 2;

      for (const story of [LIST, INFO_CARDS]) {
        await test.step(`Verify ${story.split('/').pop()}`, async () => {
          await loadPage(page, story, 'en', { w: FIGMA_WIDTH });
          const region = center(await getBox(locators.region(page)));
          const buttons = locators.actions(page).locator(':scope > *');
          const first = await getBox(buttons.first());
          const last = await getBox(buttons.last());

          expect(Math.abs((first.x + last.x + last.width) / 2 - region)).toBeLessThanOrEqual(1);
        });
      }

      await test.step('Verify list items are centered', async () => {
        await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH });

        expect(Math.abs(center(await getBox(locators.item(page, 0))) - center(await getBox(locators.region(page))))).toBeLessThanOrEqual(1);
      });
    });

    test.fixme('Verify overlay backdrop blur is 3px', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'backdrop-filter is blur(6px), Figma has 3px' },
    }, async ({ page }) => {
      await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH });

      await expect(locators.overlay(page)).toHaveCSS('backdrop-filter', 'blur(3px)');
    });

    test.fixme('Verify tier name is 20/24 semibold', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'Tier name uses Text size 300 (16/24) instead of heading 5 (20/24)' },
    }, async ({ page }) => {
      await loadPage(page, INFO_CARDS, 'en', { w: FIGMA_WIDTH });
      const name = locators.card(page, 0).getByRole('heading');

      await expect(name).toHaveCSS('font-size', '20px');
      await expect(name).toHaveCSS('line-height', '24px');
    });

    test.fixme('Verify two cards are 302px wide and fit the 620px content', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'Card width 270px is the content box: with paddings and border the card is 304px, the row is 624px and overflows the 620px content' },
    }, async ({ page }) => {
      await loadPage(page, INFO_CARDS, 'en', { w: FIGMA_WIDTH });

      expect((await getBox(locators.card(page, 0))).width).toBe(302);
      expect(await getOverflow(locators.region(page))).toBe(0);
    });

    test.fixme('Verify promo label is 28px high and 11px above the card', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'Promo label is 30px high and centered on the card border (top -15px)' },
    }, async ({ page }) => {
      await loadPage(page, INFO_CARDS, 'en', { w: FIGMA_WIDTH });
      const card = locators.card(page, 1);
      const label = await getBox(locators.promoLabel(card));

      expect(Math.round(label.height)).toBe(28);
      expect(Math.round(label.y - (await getBox(card)).y)).toBe(-11);
    });

    test.fixme('Verify default card border is border-secondary', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'Default card border uses border-primary instead of border-secondary' },
    }, async ({ page }) => {
      await loadPage(page, INFO_CARDS, 'en', { w: FIGMA_WIDTH });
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

    test.fixme('Verify usage meter is 260px wide', {
      tag: [TAG.PRIORITY_LOW, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'Usage meter takes its own max-width 340px instead of 260px in the overlay' },
    }, async ({ page }) => {
      await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH, showUsage: true });

      expect((await getBox(locators.meter(page).locator('..'))).width).toBe(260);
    });

    test.fixme('Verify narrow overlay: cards and actions in a column, 20px side paddings, no overflow', {
      tag: [TAG.PRIORITY_MEDIUM, ...OVERLAY_TAGS],
      annotation: { type: 'issue', description: 'No narrow layout: at 360px the cards stay in a row and overflow the overlay by 132px, the text has no side paddings' },
    }, async ({ page }) => {
      await loadPage(page, INFO_CARDS, 'en', { w: NARROW_WIDTH });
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
      await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH, secondaryCtaView: 'link', ...trustLines.description });

      await page.keyboard.press('Tab');
      await expect(page.getByRole('button', { name: 'Start free 7-day trial' })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: 'See plans' })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(locators.infoButton(page)).toBeFocused();
    });

    test('Verify card CTAs go in tab order from left to right', {
      tag: [TAG.PRIORITY_MEDIUM, TAG.KEYBOARD, ...OVERLAY_TAGS, '@button'],
    }, async ({ page }) => {
      await loadPage(page, ACTION_CARDS, 'en', { w: FIGMA_WIDTH });

      await page.keyboard.press('Tab');
      await expect(locators.card(page, 0).getByRole('button')).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(locators.card(page, 1).getByRole('button')).toBeFocused();
    });

    test('Verify trust line details open with Enter and close with Escape, focus returns to the trigger', {
      tag: [TAG.PRIORITY_MEDIUM, TAG.KEYBOARD, ...OVERLAY_TAGS, '@tooltip', '@description-tooltip'],
    }, async ({ page }) => {
      await loadPage(page, LIST, 'en', { w: FIGMA_WIDTH, ...trustLines.description });
      const trigger = locators.infoButton(page);

      await trigger.focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('dialog')).toContainText(trustLines.description.trustLineDescription);

      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toHaveCount(0);
      await expect(trigger).toBeFocused();
    });

    test('Verify clicking a CTA keeps the overlay in place', {
      tag: [TAG.PRIORITY_LOW, TAG.MOUSE, ...OVERLAY_TAGS, '@button'],
    }, async ({ page }) => {
      await loadPage(page, ACTION_CARDS, 'en', { w: FIGMA_WIDTH });
      const before = await getBox(locators.region(page));

      await locators.card(page, 1).getByRole('button').click();

      await expect(locators.region(page)).toBeVisible();
      expect(await getBox(locators.region(page))).toEqual(before);
    });

    test('Verify accessibility tree of the overlay with cards', {
      tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...OVERLAY_TAGS],
    }, async ({ page }) => {
      await loadPage(page, INFO_CARDS, 'en', { w: FIGMA_WIDTH, ...promoLabels.both });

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
