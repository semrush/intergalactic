import { expect, test } from '@semcore/testing-utils/playwright';
import type { Locator, Page } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const NOTICE = 'stories/components/limits/tests/examples/dropdown/dropdown-notice.tsx';
const SCREENSHOT_MARGIN = 8;
const TAGS = ['@limits', '@base-components', '@flex-box', '@button', '@dropdown-menu', '@link', '@select'];

const PRIMARY_CTA = 'Start free 7-day trial';
const SECONDARY_CTA = 'View demo';
/** Seamless purchase story defaults: price 100$, name "The BEST product". */
const SPN_TITLE = 'Today’s charge: 100$ (incl. tax)';
const SPN_PROCESSING_TITLE = 'Your payment is being processed...';
const SPN_CUSTOM_PROCESSING = 'Some custom text for processing';

const noticeProps = {
  _title: 'Title',
  _description: 'Description, refer to the UX Copy page for the guidelines',
  _locale: 'en',
  container: 'dropdown-menu',
  itemsCount: 4,
  actions_secondaryViewType: 'none',
  trustLine__show: false,
  trustLine_description: false,
};

const withSeamlessPurchase = { spn__show: true, actions_secondaryViewType: 'button' } as const;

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
  trustLine__show: trustLine !== 'none',
  trustLine_description: trustLine === 'description',
});

/** Story args of a matrix row: the row keeps short names, they also name the snapshots. */
const rowProps = ({ secondaryCta, trustLine, title, ...props }: (typeof pairwiseMatrix)[number]) => ({
  ...props,
  _title: title,
  actions_secondaryViewType: secondaryCta,
  ...trustLineProps(trustLine),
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
  primaryCta: (page: Page) => page.getByRole('button', { name: PRIMARY_CTA }),
  secondaryButton: (page: Page) => page.getByRole('button', { name: SECONDARY_CTA }),
  infoButton: (page: Page) => page.getByRole('button', { name: 'Cancellation details' }),
  trustLine: (page: Page) => locators.notice(page).locator('[data-ui-name="Limits.TrustLine"]'),
  divider: (page: Page) => locators.notice(page).locator('[data-ui-name="Divider"]'),
  seamlessPurchase: (page: Page) => page.locator('[data-ui-name="Limits.SeamlessPurchaseNotice"]'),
  priceDetailsButton: (page: Page) => page.getByRole('button', { name: 'How today’s charge is calculated' }),
  priceDetails: (page: Page) => page.getByRole('dialog', { name: 'How today’s charge is calculated' }),
};

/** The popper scales in on open; boxes are measured after the animation ends. The spinner of the processing state runs forever, so it is skipped. */
const waitForAnimations = (locator: Locator) =>
  locator.evaluate((element) => Promise.all(element.getAnimations({ subtree: true })
    .filter((animation) => animation.effect?.getTiming().iterations !== Infinity)
    .map((animation) => animation.finished)));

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
  pairwiseMatrix.forEach((row) => {
    const name = `${row.container}-${row.itemsCount}-title-${Boolean(row.title)}-secondary-${row.secondaryCta}-trust-${row.trustLine}`;

    test(`Verify dropdown notice: ${name}`, {
      tag: [TAG.PRIORITY_HIGH, ...TAGS],
    }, async ({ page }) => {
      await open(page, rowProps(row));
      await expectPopperScreenshot(page, `notice-${name}.png`);
    });
  });

  [
    { name: 'spn-default', props: {} },
    { name: 'spn-processing', props: { spn_state: 'processing' } },
  ].forEach(({ name, props }) => {
    test(`Verify dropdown notice with seamless purchase message: ${name}`, {
      tag: [TAG.PRIORITY_MEDIUM, ...TAGS],
    }, async ({ page }) => {
      await open(page, { ...withSeamlessPurchase, ...trustLineProps('true'), ...props });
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
        await open(page, { container, itemsCount: 7, actions_secondaryViewType: 'link', ...trustLineProps('true') });
        expect(await isScrollable(locators.scrollContainer(page))).toBe(false);
      });

      await test.step('Verify 8 items scroll', async () => {
        await open(page, { container, itemsCount: 8, actions_secondaryViewType: 'link', ...trustLineProps('true') });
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
    await loadPage(page, NOTICE, 'en', { ...noticeProps, actions_secondaryViewType: 'link' });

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
      await expect(page.getByRole('link', { name: SECONDARY_CTA })).toBeFocused();
    });
  });

  test('Verify Tab from the select trigger goes to the notice actions', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...TAGS],
  }, async ({ page }) => {
    await loadPage(page, NOTICE, 'en', { ...noticeProps, container: 'select', actions_secondaryViewType: 'link' });

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(locators.popper(page)).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(locators.primaryCta(page)).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: SECONDARY_CTA })).toBeFocused();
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
      await open(page, { container, actions_secondaryViewType: 'link', ...trustLineProps('description') });
      const list = locators.list(page, container);

      await expect(locators.item(page, container)).toHaveCount(noticeProps.itemsCount);
      await expect(list.getByRole('button')).toHaveCount(0);
      await expect(list.getByRole('link')).toHaveCount(0);
      await expect(locators.popper(page).getByRole('button', { name: PRIMARY_CTA })).toBeVisible();
      await expect(locators.popper(page).getByRole('link', { name: SECONDARY_CTA })).toBeVisible();
      await expect(locators.popper(page).getByRole('button', { name: 'Cancellation details' })).toBeVisible();
    });
  });
  test('Verify seamless purchase message goes after the trust line, under a divider', {
    tag: [TAG.PRIORITY_HIGH, ...TAGS],
  }, async ({ page }) => {
    await test.step('Verify there is no message without seamlessPurchase', async () => {
      await open(page, trustLineProps('true'));
      await expect(locators.trustLine(page)).toBeVisible();
      await expect(locators.seamlessPurchase(page)).toHaveCount(0);
      await expect(locators.divider(page)).toHaveCount(0);
    });

    await test.step('Verify the message texts with the price and the product name', async () => {
      await open(page, { ...withSeamlessPurchase, ...trustLineProps('true') });
      await expect(locators.seamlessPurchase(page)).toContainText(SPN_TITLE);
      await expect(locators.seamlessPurchase(page)).toContainText('By clicking the button, you agree to add The BEST product to your subscription for 100$.');
      await expect(locators.primaryCta(page)).toBeEnabled();
      await expect(locators.secondaryButton(page)).toBeEnabled();
    });

    await test.step('Verify order in the notice: trust line, divider, message', async () => {
      const trustLine = await getBox(locators.trustLine(page));
      const divider = await getBox(locators.divider(page));
      const message = await getBox(locators.seamlessPurchase(page));
      const notice = await getBox(locators.notice(page));

      expect(divider.y).toBeGreaterThanOrEqual(trustLine.y + trustLine.height);
      expect(message.y).toBeGreaterThanOrEqual(divider.y + divider.height);
      expect(message.y + message.height).toBeLessThanOrEqual(notice.y + notice.height);
    });
  });

  test('Verify processing state of the seamless purchase message disables the CTAs', {
    tag: [TAG.PRIORITY_HIGH, ...TAGS],
  }, async ({ page }) => {
    await test.step('Verify default processing text and disabled CTAs', async () => {
      await open(page, { ...withSeamlessPurchase, spn_state: 'processing' });
      await expect(locators.seamlessPurchase(page)).toContainText(SPN_PROCESSING_TITLE);
      await expect(locators.seamlessPurchase(page)).toContainText('This process usually takes 15-45 seconds to complete.');
      await expect(locators.seamlessPurchase(page)).not.toContainText(SPN_TITLE);
      await expect(locators.primaryCta(page)).toBeDisabled();
      await expect(locators.secondaryButton(page)).toBeDisabled();
    });

    await test.step('Verify custom processing description replaces the default text', async () => {
      await open(page, { ...withSeamlessPurchase, spn_state: 'processing', spn_processingDescription: 'custom' });
      await expect(locators.seamlessPurchase(page)).toContainText(SPN_PROCESSING_TITLE);
      await expect(locators.seamlessPurchase(page)).toContainText(SPN_CUSTOM_PROCESSING);
      await expect(locators.seamlessPurchase(page)).not.toContainText('15-45 seconds');
    });
  });

  test('Verify price details of the seamless purchase message open with Enter and close with Escape', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.KEYBOARD, ...TAGS, '@tooltip', '@description-tooltip'],
  }, async ({ page }) => {
    await test.step('Verify the details button is hidden by hideDescriptionTooltip', async () => {
      await open(page, withSeamlessPurchase);
      await expect(locators.seamlessPurchase(page)).toBeVisible();
      await expect(locators.priceDetailsButton(page)).toHaveCount(0);
    });

    await test.step('Verify Enter opens the price details', async () => {
      await open(page, { ...withSeamlessPurchase, spn_hideDescriptionTooltip: false });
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
});
