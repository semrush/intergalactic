import type { Locator, Page } from '@semcore/testing-utils/playwright';
import { test, expect } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const EXAMPLES = 'stories/components/limits/tests/examples/modal';
const LIST = `${EXAMPLES}/List.tsx`;
const INFO_CARDS = `${EXAMPLES}/InfoCards.tsx`;
const ACTION_CARDS = `${EXAMPLES}/ActionCards.tsx`;
const STEPS = `${EXAMPLES}/AdvancedSteps.tsx`;
const IMAGE = `${EXAMPLES}/AdvancedImage.tsx`;
const CUSTOM = `${EXAMPLES}/AdvancedCustom.tsx`;

const MODAL_TAGS = ['@limits', '@modal', '@button'];
const ADVANCED_TAGS = [...MODAL_TAGS, '@base-components', '@flex-box'];

const WIDE = 1280;
const NARROW = 375;

const withUsage = { usage__show: true } as const;
const withTrustLine = { trustLine__show: true } as const;
const withSeamlessPurchase = { spn__show: true } as const;
const processing = { ...withSeamlessPurchase, spn_state: 'processing' } as const;
const secondaryLink = { actions_secondaryViewType: 'link' } as const;
const withAdditionalLink = { additionalLink__show: true } as const;

const PRIMARY_CTA = 'Start free 7-day trial';
const SECONDARY_CTA = 'View demo';

const locators = {
  dialog: (page: Page) => page.getByRole('dialog'),
  openButton: (page: Page) => page.getByRole('button', { name: 'Open modal' }),
  closeButton: (page: Page) => locators.dialog(page).getByRole('button', { name: 'Close' }),
  list: (page: Page) => locators.dialog(page).getByRole('list').first(),
  item: (page: Page, index = 0) => locators.list(page).getByRole('listitem').nth(index),
  card: (page: Page, index: number) => locators.dialog(page).getByRole('group').nth(index),
  primaryCta: (page: Page) => locators.dialog(page).getByRole('button', { name: PRIMARY_CTA }),
  secondaryCta: (page: Page) => locators.dialog(page).getByRole('button', { name: SECONDARY_CTA }),
};

const getBox = async (locator: Locator) => {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();

  return box!;
};

const bottom = (box: { y: number; height: number }) => box.y + box.height;

const getOverflow = (locator: Locator) => locator.evaluate((element) => element.scrollWidth - element.clientWidth);

/** The modal opens and closes with an animation. Infinite animations (the current step dot) never end and are skipped. */
const waitForAnimations = (page: Page) => page.evaluate(() => Promise.all(document.getAnimations()
  .filter((animation) => animation.effect?.getComputedTiming().iterations !== Infinity)
  .map((animation) => animation.finished)));

/** The examples open the modal on load; the List example has the usage meter off unless a test turns it on. */
const loadModal = async (page: Page, story: string, props: Record<string, unknown> = {}, width = WIDE) => {
  await page.setViewportSize({ width, height: 1000 });
  await loadPage(page, story, 'en', props);
  await expect(locators.dialog(page)).toBeVisible();
  await waitForAnimations(page);
};

/* =====================================================
@visual
Visual states, hover and focus styles, paddings, margins, and snapshots.
===================================================== */
test.describe(`${TAG.VISUAL}`, () => {
  test.describe('Figma variants', () => {
    [
      { name: 'list-no-additional-link', story: LIST, props: {}, tags: MODAL_TAGS },
      { name: 'list-usage-trust-link', story: LIST, props: { ...withUsage, ...withTrustLine, ...secondaryLink, ...withAdditionalLink }, tags: [...MODAL_TAGS, '@divider'] },
      { name: 'info-cards', story: INFO_CARDS, props: { ...withTrustLine, ...withAdditionalLink }, tags: [...MODAL_TAGS, '@divider'] },
      { name: 'action-cards', story: ACTION_CARDS, props: {}, tags: MODAL_TAGS },
      { name: 'steps', story: STEPS, props: { ...withTrustLine, ...withAdditionalLink }, tags: [...MODAL_TAGS, '@divider'] },
      { name: 'steps-trust-no-additional-link', story: STEPS, props: withTrustLine, tags: MODAL_TAGS },
      { name: 'image', story: IMAGE, props: { ...withTrustLine, ...withAdditionalLink }, tags: [...ADVANCED_TAGS, '@divider'] },
      { name: 'custom', story: CUSTOM, props: { ...withTrustLine, ...withAdditionalLink }, tags: [...ADVANCED_TAGS, '@divider'] },
      { name: 'spn', story: LIST, props: { ...withUsage, ...withTrustLine, ...withSeamlessPurchase, ...withAdditionalLink }, tags: [...MODAL_TAGS, '@divider'] },
      { name: 'spn-steps', story: STEPS, props: { ...withTrustLine, ...withSeamlessPurchase, ...withAdditionalLink }, tags: [...MODAL_TAGS, '@divider'] },
    ].forEach(({ name, story, props, tags }) => {
      test(`Verify modal ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_HIGH, ...tags],
      }, async ({ page }) => {
        await loadModal(page, story, props);

        await expect(page).toHaveScreenshot(`${name}.png`);
      });
    });
  });

  test.describe('Narrow screen', () => {
    [
      { name: 'list-spn', story: LIST, props: { ...withUsage, ...withTrustLine, ...withSeamlessPurchase, ...withAdditionalLink }, tags: [...MODAL_TAGS, '@divider'] },
      { name: 'info-cards', story: INFO_CARDS, props: { ...withTrustLine, ...withAdditionalLink }, tags: [...MODAL_TAGS, '@divider'] },
      { name: 'steps', story: STEPS, props: { ...withTrustLine, ...withAdditionalLink }, tags: [...MODAL_TAGS, '@divider'] },
    ].forEach(({ name, story, props, tags }) => {
      test(`Verify narrow modal ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_MEDIUM, ...tags],
      }, async ({ page }) => {
        await loadModal(page, story, props, NARROW);

        await expect(page).toHaveScreenshot(`narrow-${name}.png`);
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
  test.describe('Keyboard and mouse', () => {
    test('Verify dialog is named by its title, focus moves into it, Tab stays inside, Escape closes and returns focus to the trigger', {
      tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, TAG.ACCESSIBILITY, ...MODAL_TAGS],
    }, async ({ page }) => {
      await loadModal(page, LIST);

      await test.step('Verify dialog is modal and named by its title', async () => {
        await expect(page.getByRole('dialog', { name: 'Title' })).toHaveAttribute('aria-modal', 'true');
      });

      await locators.closeButton(page).click();
      await expect(locators.dialog(page)).toHaveCount(0);

      await test.step('Verify Enter on the trigger opens the modal with focus inside', async () => {
        await locators.openButton(page).focus();
        await page.keyboard.press('Enter');

        await expect(locators.dialog(page)).toBeVisible();
        await expect(locators.dialog(page).locator(':focus')).toHaveCount(1);
      });

      await test.step('Verify Tab moves through the CTAs and the Close button without leaving the modal', async () => {
        for (let i = 0; i < 6; i++) {
          await page.keyboard.press('Tab');
          await expect(locators.dialog(page).locator(':focus')).toHaveCount(1);
        }
        await locators.primaryCta(page).focus();
        await page.keyboard.press('Tab');
        await expect(locators.secondaryCta(page)).toBeFocused();
      });

      await test.step('Verify Escape closes the modal and returns focus to the trigger', async () => {
        await page.keyboard.press('Escape');

        await expect(locators.dialog(page)).toHaveCount(0);
        await expect(locators.openButton(page)).toBeFocused();
      });
    });
  });

  test.describe('Layout by Figma', () => {
    test.fixme('Verify 2 sections with image, no trust line and no link: list 24px above the CTAs', {
      tag: [TAG.PRIORITY_LOW, ...ADVANCED_TAGS],
      annotation: {
        type: 'issue',
        description: 'When the image section is taller than the left section, the extra height goes between the list and the CTAs: 30px instead of 24 (Figma 2143:46729: the text block is at the top, the free space is under the CTAs)',
      },
    }, async ({ page }) => {
      await loadModal(page, IMAGE);

      expect((await getBox(locators.primaryCta(page))).y - bottom(await getBox(locators.list(page)))).toBe(24);
    });

    test('Verify narrow screen with action cards: no horizontal overflow', {
      tag: [TAG.PRIORITY_MEDIUM, ...MODAL_TAGS],
    }, async ({ page }) => {
      await loadModal(page, ACTION_CARDS, {}, NARROW);

      expect(await getOverflow(locators.dialog(page))).toBe(0);
    });

    test.fixme('Verify list items are 16px in the 2 sections layout', {
      tag: [TAG.PRIORITY_LOW, ...MODAL_TAGS],
      annotation: { type: 'issue', description: 'In the 2 sections layout list items are 14px, Figma uses List.Item size 300 (16px)' },
    }, async ({ page }) => {
      await loadModal(page, STEPS);

      await expect(locators.item(page).getByText('requests/day')).toHaveCSS('font-size', '16px');
    });
  });

  test.describe('Reduced motion', () => {
    test('Verify image and steps do not animate with prefers-reduced-motion', {
      tag: [TAG.PRIORITY_MEDIUM, TAG.ACCESSIBILITY, ...ADVANCED_TAGS],
    }, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const animated = (locator: Locator) => locator.evaluate((root) => [...root.querySelectorAll('*')]
        .flatMap((element) => [getComputedStyle(element), getComputedStyle(element, '::before')])
        .filter((style) => style.animationName !== 'none' && style.animationIterationCount === 'infinite' || style.animationName.startsWith('resizeImage')).length);

      await loadModal(page, IMAGE);
      expect(await animated(locators.dialog(page))).toBe(0);

      await loadModal(page, STEPS);
      expect(await animated(locators.dialog(page))).toBe(0);
    });
  });
});
