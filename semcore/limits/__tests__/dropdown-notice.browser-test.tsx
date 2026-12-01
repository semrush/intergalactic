import { expect, test } from '@semcore/testing-utils/playwright';
import type { Locator, Page } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const NOTICE = 'stories/components/limits/tests/examples/dropdown-notice.tsx';
const SCREENSHOT_MARGIN = 8;
const TAGS = ['@limits', '@base-components', '@flex-box', '@button', '@dropdown-menu', '@link', '@select'];

const noticeProps = {
  title: 'Title',
  text: 'Description, refer to the UX Copy page for the guidelines',
  locale: 'en',
  container: 'dropdown-menu',
  itemsCount: 4,
  secondaryCta: 'none',
  showTrustLine: false,
  trustLineDescription: '',
};

/** Pairwise cover of title (set / none) × secondaryCta (none / link / button) × trustLine (none / text / text with details). */
const pairwiseMatrix = [
  { title: 'Title', secondaryCta: 'none', trustLine: 'none' },
  { title: '', secondaryCta: 'none', trustLine: 'true' },
  { title: 'Title', secondaryCta: 'none', trustLine: 'description' },
  { title: '', secondaryCta: 'link', trustLine: 'none' },
  { title: 'Title', secondaryCta: 'link', trustLine: 'true' },
  { title: '', secondaryCta: 'link', trustLine: 'description' },
  { title: 'Title', secondaryCta: 'button', trustLine: 'none' },
  { title: '', secondaryCta: 'button', trustLine: 'true' },
  { title: 'Title', secondaryCta: 'button', trustLine: 'description' },
];

/** Full factorial of optional elements: 2 titles × 3 secondary CTAs × 3 trust lines = 18. */
const allCombinations = ['Title', ''].flatMap((title) =>
  pairwiseMatrix.map(({ secondaryCta, trustLine }) => ({ title, secondaryCta, trustLine })),
);

const containers = [
  { container: 'dropdown-menu', itemsCount: 4 },
  { container: 'dropdown-menu', itemsCount: 12 },
  { container: 'select', itemsCount: 4 },
  { container: 'select', itemsCount: 12 },
];

const trustLineProps = (trustLine: string) => ({
  showTrustLine: trustLine !== 'none',
  trustLineDescription: trustLine === 'description' ? 'Cancel in your profile settings before the next billing date' : '',
});

const locators = {
  trigger: (page: Page, container: string) =>
    container === 'select' ? page.getByRole('combobox', { name: 'Actions' }) : page.getByRole('button', { name: 'Actions' }),
  popper: (page: Page) => page.getByRole('dialog', { name: 'Actions' }),
  list: (page: Page, container: string) =>
    container === 'select' ? page.getByRole('listbox', { name: 'Actions' }) : page.getByRole('menu'),
  item: (page: Page, container: string, index?: number) => {
    const base = page.getByRole(container === 'select' ? 'option' : 'menuitem');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  scrollContainer: (page: Page) => locators.popper(page).locator('[data-ui-name="ScrollArea.Container"]'),
  notice: (page: Page) => page.locator('[data-ui-name="Limits.DropdownNotice"]'),
  primaryCta: (page: Page) => page.getByRole('button', { name: 'Upgrade to {plan}' }),
  infoButton: (page: Page) => page.getByRole('button', { name: 'Cancellation details' }),
};

/** The popper scales in on open; boxes are measured after the animation ends. */
const waitForAnimations = (locator: Locator) =>
  locator.evaluate((element) => Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished)));

const open = async (page: Page, props: Record<string, unknown>) => {
  await loadPage(page, NOTICE, 'en', { ...noticeProps, ...props });
  await locators.trigger(page, String(props.container ?? noticeProps.container)).click();
  await expect(locators.popper(page)).toBeVisible();
  await waitForAnimations(locators.popper(page));
};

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

const isScrollable = (locator: Locator) => locator.evaluate((element) => element.scrollHeight > element.clientHeight);

/* =====================================================
@visual
Visual states, hover and focus styles, paddings, margins, and snapshots.
===================================================== */
test.describe(`${TAG.VISUAL}`, () => {
  pairwiseMatrix.forEach(({ title, secondaryCta, trustLine }) => {
    test(`Verify dropdown notice with title=${Boolean(title)}, secondaryCta=${secondaryCta}, trustLine=${trustLine}`, {
      tag: [TAG.PRIORITY_HIGH, ...TAGS],
    }, async ({ page }) => {
      await open(page, { title, secondaryCta, ...trustLineProps(trustLine) });
      await expectPopperScreenshot(page, `notice-title-${Boolean(title)}-secondary-${secondaryCta}-trust-${trustLine}.png`);
    });
  });

  containers.forEach(({ container, itemsCount }) => {
    test(`Verify dropdown notice in ${container} with ${itemsCount} items`, {
      tag: [TAG.PRIORITY_HIGH, ...TAGS],
    }, async ({ page }) => {
      await open(page, { container, itemsCount, secondaryCta: 'link', ...trustLineProps('true') });
      await expectPopperScreenshot(page, `container-${container}-${itemsCount}.png`);
    });
  });

  test('Verify the notice under the list has square top corners and follows the popper at the bottom', {
    tag: [TAG.PRIORITY_LOW, ...TAGS],
  }, async ({ page }) => {
    await open(page, {});
    const notice = locators.notice(page);
    const innerRadius = await locators.popper(page).evaluate((element) => {
      const style = getComputedStyle(element);
      return `${parseFloat(style.borderBottomLeftRadius) - parseFloat(style.borderBottomWidth)}px`;
    });

    await test.step('Verify top corners are not rounded where the notice meets the list', async () => {
      await expect(notice).toHaveCSS('border-top-left-radius', '0px');
      await expect(notice).toHaveCSS('border-top-right-radius', '0px');
    });

    await test.step('Verify bottom corners match the inner radius of the popper', async () => {
      expect(innerRadius).not.toBe('0px');
      await expect(notice).toHaveCSS('border-bottom-left-radius', innerRadius);
      await expect(notice).toHaveCSS('border-bottom-right-radius', innerRadius);
    });
  });
});

/* =====================================================
@functional
Keyboard and mouse interactions - no snapshots here.
We verify states, visibility, and attributes.
===================================================== */
test.describe(`${TAG.FUNCTIONAL}`, () => {
  allCombinations.forEach(({ title, secondaryCta, trustLine }) => {
    test(`Verify elements with title=${Boolean(title)}, secondaryCta=${secondaryCta}, trustLine=${trustLine}`, {
      tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    }, async ({ page }) => {
      await open(page, { title, secondaryCta, ...trustLineProps(trustLine) });
      const notice = locators.notice(page);

      await test.step('Verify mandatory elements', async () => {
        await expect(notice.getByText(noticeProps.text)).toBeVisible();
        await expect(locators.primaryCta(page)).toBeVisible();
      });

      await test.step('Verify title', async () => {
        await expect(notice.getByText('Title', { exact: true })).toHaveCount(title ? 1 : 0);
      });

      await test.step('Verify secondary CTA and trust line', async () => {
        await expect(notice.getByRole('link', { name: 'See plans' })).toHaveCount(secondaryCta === 'link' ? 1 : 0);
        await expect(notice.getByRole('button', { name: 'See plans' })).toHaveCount(secondaryCta === 'button' ? 1 : 0);
        await expect(notice.getByText('Cancel anytime')).toHaveCount(trustLine === 'none' ? 0 : 1);
        await expect(locators.infoButton(page)).toHaveCount(trustLine === 'description' ? 1 : 0);
      });
    });
  });

  ['dropdown-menu', 'select'].forEach((container) => {
    test(`Verify ${container} list scrolls from 8 items and the notice stays visible under it`, {
      tag: [TAG.PRIORITY_HIGH, ...TAGS],
    }, async ({ page }) => {
      await test.step('Verify 7 items do not scroll', async () => {
        await open(page, { container, itemsCount: 7, secondaryCta: 'link', ...trustLineProps('true') });
        expect(await isScrollable(locators.scrollContainer(page))).toBe(false);
      });

      await test.step('Verify 8 items scroll', async () => {
        await open(page, { container, itemsCount: 8, secondaryCta: 'link', ...trustLineProps('true') });
        expect(await isScrollable(locators.scrollContainer(page))).toBe(true);
      });

      await test.step('Verify the notice is under the list, inside the popper', async () => {
        const popper = await getBox(locators.popper(page));
        const list = await getBox(locators.scrollContainer(page));
        const notice = await getBox(locators.notice(page));
        expect(notice.y).toBeGreaterThanOrEqual(list.y + list.height);
        expect(notice.y + notice.height).toBeLessThanOrEqual(popper.y + popper.height);
      });

      await test.step('Verify the notice does not move when the list is scrolled', async () => {
        const before = await getBox(locators.notice(page));
        await locators.scrollContainer(page).hover();
        await page.mouse.wheel(0, 200);
        await expect.poll(() => locators.scrollContainer(page).evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
        expect(await getBox(locators.notice(page))).toEqual(before);
      });
    });
  });

  test('Verify arrow keys move only through the menu items and Tab goes to the notice actions', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, NOTICE, 'en', { ...noticeProps, secondaryCta: 'link' });

    await test.step('Verify Enter opens the menu on the first item', async () => {
      await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      await expect(locators.item(page, 'dropdown-menu', 0)).toBeFocused();
    });

    await test.step('Verify ArrowDown past the last item stays in the menu', async () => {
      for (let step = 0; step < noticeProps.itemsCount; step++) {
        await page.keyboard.press('ArrowDown');
      }
      await expect(page.locator(':focus')).toHaveAttribute('role', 'menuitem');
    });

    await test.step('Verify Tab moves to the primary and then to the secondary CTA', async () => {
      await page.keyboard.press('Tab');
      await expect(locators.primaryCta(page)).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: 'See plans' })).toBeFocused();
    });
  });

  test('Verify Tab from the select trigger goes to the notice actions', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, NOTICE, 'en', { ...noticeProps, container: 'select', secondaryCta: 'link' });

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(locators.popper(page)).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(locators.primaryCta(page)).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'See plans' })).toBeFocused();
  });

  test('Verify click on the notice CTA does not select an option', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.MOUSE, ...TAGS],
  }, async ({ page }) => {
    await open(page, { container: 'select' });

    await locators.primaryCta(page).click();
    await expect(page.locator('[role="option"][aria-selected="true"]')).toHaveCount(0);
    await expect(locators.trigger(page, 'select')).toContainText('Select actions');
  });

  ['dropdown-menu', 'select'].forEach((container) => {
    test(`Verify ${container} list contains only items, the notice controls are outside it`, {
      tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...TAGS],
    }, async ({ page }) => {
      await open(page, { container, secondaryCta: 'link', ...trustLineProps('description') });
      const list = locators.list(page, container);

      await expect(locators.item(page, container)).toHaveCount(noticeProps.itemsCount);
      await expect(list.getByRole('button')).toHaveCount(0);
      await expect(list.getByRole('link')).toHaveCount(0);
      await expect(locators.popper(page).getByRole('button', { name: 'Upgrade to {plan}' })).toBeVisible();
      await expect(locators.popper(page).getByRole('link', { name: 'See plans' })).toBeVisible();
      await expect(locators.popper(page).getByRole('button', { name: 'Cancellation details' })).toBeVisible();
    });
  });
});
