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

/**
 * Pairwise cover of secondaryCta (3) × trustLine (3) × title (2) × container (2) × itemsCount (2):
 * 9 rows, the minimum for the 3 × 3 pair, cover all 57 value pairs. Which parts render is checked in the unit test.
 */
const pairwiseMatrix = [
  { secondaryCta: 'none', trustLine: 'none', title: '', container: 'select', itemsCount: 4 },
  { secondaryCta: 'none', trustLine: 'true', title: 'Title', container: 'select', itemsCount: 12 },
  { secondaryCta: 'none', trustLine: 'description', title: 'Title', container: 'dropdown-menu', itemsCount: 4 },
  { secondaryCta: 'link', trustLine: 'none', title: 'Title', container: 'dropdown-menu', itemsCount: 4 },
  { secondaryCta: 'link', trustLine: 'true', title: '', container: 'dropdown-menu', itemsCount: 4 },
  { secondaryCta: 'link', trustLine: 'description', title: '', container: 'select', itemsCount: 12 },
  { secondaryCta: 'button', trustLine: 'none', title: 'Title', container: 'dropdown-menu', itemsCount: 12 },
  { secondaryCta: 'button', trustLine: 'true', title: '', container: 'dropdown-menu', itemsCount: 4 },
  { secondaryCta: 'button', trustLine: 'description', title: 'Title', container: 'select', itemsCount: 4 },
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
  pairwiseMatrix.forEach(({ trustLine, ...props }) => {
    const name = `${props.container}-${props.itemsCount}-title-${Boolean(props.title)}-secondary-${props.secondaryCta}-trust-${trustLine}`;

    test(`Verify dropdown notice: ${name}`, {
      tag: [TAG.PRIORITY_HIGH, ...TAGS],
    }, async ({ page }) => {
      await open(page, { ...props, ...trustLineProps(trustLine) });
      await expectPopperScreenshot(page, `notice-${name}.png`);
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
