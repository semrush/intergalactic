import { expect, test } from '@semcore/testing-utils/playwright';
import type { Page } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const DEMO_REPORT_NOTICE = 'stories/components/limits/tests/examples/notice/demo-report-notice.tsx';
const LONG_TITLE = 'Upgrade your plan to keep crawling pages after you reach the monthly limit of your subscription';
const NOTICE_TAGS = ['@limits', '@notice', '@button', '@tooltip', '@divider', '@link', '@typography'];
const DEMO_REPORT_TAGS = [...NOTICE_TAGS, '@input'];

const TITLE = 'You are viewing a live demo';
const DESCRIPTION = 'Description, refer to the UX Copy page for the guidelines';

const demoReportProps = {
  _title: TITLE,
  _description: DESCRIPTION,
  _locale: 'en',
  actions_secondaryViewType: 'none',
  trustLine__show: false,
  showBeforeActions: false,
};

const locators = {
  stand: (page: Page) => page.locator('#root'),
  region: (page: Page) => page.getByRole('region'),
  closeButton: (page: Page) => page.getByRole('button', { name: 'Close notification' }),
  infoButton: (page: Page) => page.getByRole('button', { name: 'Cancellation details' }),
  purchase: (page: Page) => page.locator('[data-ui-name="Limits.SeamlessPurchaseNotice"]'),
};

const getOverflow = (locator: ReturnType<Page['locator']>) =>
  locator.evaluate((element) => element.scrollWidth - element.clientWidth);

const getBox = async (locator: ReturnType<Page['locator']>) => {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();

  return box!;
};

/** The story has no width control: `w` is set on the notice after the page loads. */
const loadDemoReport = async (page: Page, { w, ...props }: Record<string, unknown>) => {
  await loadPage(page, DEMO_REPORT_NOTICE, 'en', props);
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

const purchaseInDemoReport = (spnState: string) => ({
  ...demoReportProps,
  spn__show: true,
  spn_price: '$100',
  spn_name: 'SuperApp',
  spn_state: spnState,
  spn_hideDescriptionTooltip: false,
});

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
  test.describe('Demo report notice', () => {
    [
      { name: 'demo-report-default', props: {} },
      { name: 'demo-report-all-actions', props: { actions_secondaryViewType: 'button', trustLine__show: true, showBeforeActions: true } },
      { name: 'demo-report-long-title-narrow', props: { _title: LONG_TITLE, actions_secondaryViewType: 'link', trustLine__show: true, w: 480 } },
    ].forEach(({ name, props }) => {
      test(`Verify ${name.replaceAll('-', ' ')}`, {
        tag: [TAG.PRIORITY_HIGH, ...DEMO_REPORT_TAGS],
      }, async ({ page }) => {
        await loadDemoReport(page, { ...demoReportProps, ...props });
        await expect(locators.stand(page)).toHaveScreenshot(`${name}.png`);
      });
    });
  });

  test.describe('Seamless purchase in the demo report notice', () => {
    purchaseStates.forEach(({ spnState, tags }) => {
      test(`Verify demo report notice with seamless purchase state=${spnState}`, {
        tag: [TAG.PRIORITY_HIGH, ...DEMO_REPORT_TAGS, ...tags],
      }, async ({ page }) => {
        await loadDemoReport(page, purchaseInDemoReport(spnState));
        await pauseSpinner(page);
        await expect(locators.stand(page)).toHaveScreenshot(`demo-report-purchase-${spnState}.png`);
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
  test.describe('Demo report notice', () => {
    test('Verify actions stay inside a narrow demo report notice', {
      tag: [TAG.PRIORITY_MEDIUM, ...DEMO_REPORT_TAGS],
    }, async ({ page }) => {
      await loadDemoReport(page, {
        ...demoReportProps,
        actions_secondaryViewType: 'link',
        trustLine__show: true,
        showBeforeActions: true,
        w: 480,
      });

      expect(await getOverflow(locators.region(page))).toBe(0);
    });

    test('Verify paddings and back button match Figma', {
      tag: [TAG.PRIORITY_MEDIUM, ...DEMO_REPORT_TAGS],
    }, async ({ page }) => {
      await loadDemoReport(page, { ...demoReportProps, w: 656 });

      const region = await getBox(locators.region(page));
      const back = await getBox(page.getByRole('button', { name: 'Back' }));
      const title = await getBox(page.getByText(TITLE));
      const text = await getBox(page.getByText(DESCRIPTION));

      await test.step('Verify notice paddings 12px 40px 16px 20px', async () => {
        await expect(locators.region(page)).toHaveCSS('padding', '12px 40px 16px 20px');
      });

      await test.step('Verify back button is 32px wide and 12px from the content', async () => {
        expect(back.x - region.x).toBe(20);
        expect(back.width).toBe(32);
        expect(title.x - (back.x + back.width)).toBe(12);
      });

      await test.step('Verify 12px between the title and the description', async () => {
        expect(text.y - (title.y + title.height)).toBe(12);
      });
    });

    test('Verify title is 16px bold', {
      tag: [TAG.PRIORITY_MEDIUM, ...DEMO_REPORT_TAGS],
    }, async ({ page }) => {
      await loadDemoReport(page, demoReportProps);

      await expect(page.getByText(TITLE)).toHaveCSS('font-size', '16px');
      await expect(page.getByText(TITLE)).toHaveCSS('font-weight', '700');
    });

    test('Verify description is not wider than 700px', {
      tag: [TAG.PRIORITY_LOW, ...DEMO_REPORT_TAGS],
    }, async ({ page }) => {
      await loadDemoReport(page, { ...demoReportProps, _description: 'Description '.repeat(30), w: 1200 });

      const description = await getBox(page.getByText(/^Description Description/));
      expect(description.width).toBeLessThanOrEqual(700);
    });
  });

  test.describe('Seamless purchase in the demo report notice', () => {
    purchaseStates.forEach(({ spnState, tags }) => {
      test(`Verify seamless purchase state=${spnState}: 16px under the actions, no own paddings`, {
        tag: [TAG.PRIORITY_HIGH, ...DEMO_REPORT_TAGS, ...tags],
      }, async ({ page }) => {
        await loadDemoReport(page, purchaseInDemoReport(spnState));
        const region = await getBox(locators.region(page));
        const block = await getBox(locators.purchase(page));
        const cta = await getBox(page.getByRole('button', { name: 'Start free 7-day trial' }));
        const firstLine = await getBox(locators.purchase(page).locator(':scope > p').first());

        await test.step('Verify 16px between the CTA and the first line, aligned with the CTA', async () => {
          expect(firstLine.y - (cta.y + cta.height)).toBe(16);
          expect(firstLine.x).toBe(cta.x);
        });

        await test.step('Verify no own paddings, 16px to the bottom of the notice', async () => {
          await expect(locators.purchase(page)).toHaveCSS('padding', '0px');
          expect(region.y + region.height - (block.y + block.height)).toBe(16);
        });
      });
    });
  });

  test('Verify cancellation details open to the right of the trigger', {
    tag: [TAG.PRIORITY_LOW, TAG.KEYBOARD, ...DEMO_REPORT_TAGS],
  }, async ({ page }) => {
    await loadDemoReport(page, {
      ...demoReportProps,
      trustLine__show: true,
      trustLine_description: true,
      w: 656,
    });

    await locators.infoButton(page).focus();
    await page.keyboard.press('Enter');
    const trigger = await getBox(locators.infoButton(page));
    const popper = await getBox(page.getByRole('dialog', { name: 'Cancellation details' }));

    expect(popper.x).toBeGreaterThanOrEqual(trigger.x + trigger.width);
  });

  test('Verify back button shows its label as a hint on hover and focus', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.KEYBOARD, TAG.MOUSE, ...DEMO_REPORT_TAGS],
  }, async ({ page }) => {
    await loadDemoReport(page, { ...demoReportProps, backLabel: 'Go back to Projects' });
    const back = page.getByRole('button', { name: 'Go back to Projects' });
    // The hint repeats aria-label for sighted users, so it is aria-hidden and has no tooltip role.
    const hint = page.locator('[data-ui-name="Hint"]');

    await test.step('Verify hint on keyboard focus', async () => {
      await page.keyboard.press('Tab');
      await expect(back).toBeFocused();
      await expect(hint).toHaveText('Go back to Projects');
    });

    await test.step('Verify hint on hover', async () => {
      await page.keyboard.press('Tab');
      await expect(hint).toBeHidden();
      await back.hover();
      await expect(hint).toHaveText('Go back to Projects');
    });
  });

  test('Verify back button is first in tab order and works with Enter', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...DEMO_REPORT_TAGS],
  }, async ({ page }) => {
    await loadDemoReport(page, { ...demoReportProps, showBeforeActions: true });
    const calls = countHandlerCalls(page);
    const back = page.getByRole('button', { name: 'Back' });

    await page.keyboard.press('Tab');
    await expect(back).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('textbox', { name: 'Domain' })).toBeFocused();

    await back.focus();
    await page.keyboard.press('Enter');
    await expect.poll(() => calls.count).toBe(1);
  });

  test('Verify demo report notice region, its name and back button', {
    tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...DEMO_REPORT_TAGS],
  }, async ({ page }) => {
    await loadDemoReport(page, demoReportProps);

    await expect(locators.region(page)).toMatchAriaSnapshot(`
      - region "You are viewing a live demo":
        - button "Back"
        - button "Start free 7-day trial"
    `);
  });

  test('Verify demo report notice has no live region and no close button', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.ACCESSIBILITY, ...DEMO_REPORT_TAGS],
  }, async ({ page }) => {
    await loadDemoReport(page, { ...demoReportProps, actions_secondaryViewType: 'link', trustLine__show: true });

    await expect(locators.region(page)).toBeVisible();
    await expect(page.locator('[aria-live]')).toHaveCount(0);
    await expect(locators.closeButton(page)).toHaveCount(0);
  });
});
