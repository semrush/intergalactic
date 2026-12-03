import { expect, test } from '@semcore/testing-utils/playwright';
import type { Locator, Page } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const NOTICE = 'stories/components/limits/tests/examples/seamless-purchase-notice.tsx';
const MODAL = 'stories/components/limits/tests/examples/seamless-purchase-result-modal.tsx';
const NOTICE_TAGS = ['@limits', '@base-components', '@flex-box'];
const MODAL_TAGS = ['@limits', '@button', '@modal'];
const SCREENSHOT_MARGIN = 8;

const noticeProps = { price: '$100', name: 'SuperApp', state: 'default', w: 310 };
const modalProps = {
  state: 'success',
  title: 'SuperApp is added to your subscription',
  description: 'You can start using it right now.',
  supportLink: 'https://example.com/support',
  visible: true,
};

/** Each visible variant once: the optional info button hidden, plus the processing state. */
const noticeVariants = [
  { name: 'default', props: {} },
  { name: 'hide-description-tooltip', props: { hideDescriptionTooltip: true } },
  { name: 'processing', props: { state: 'processing' } },
] as const;

const modalVariants = [
  { state: 'success', buttons: ['Close', 'Got it'] },
  { state: 'error', buttons: ['Close', 'Try again', 'Contact support'] },
] as const;

const locators = {
  stand: (page: Page) => page.locator('#root'),
  root: (page: Page) => page.locator('[data-ui-name="Limits.SeamlessPurchaseNotice"]'),
  paragraph: (page: Page, index?: number) => {
    const base = locators.root(page).locator(':scope > p');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  infoButton: (page: Page) => page.getByRole('button', { name: 'Show more details' }),
  tooltip: (page: Page) => page.getByRole('dialog', { name: 'Show more details' }),
  openButton: (page: Page) => page.getByRole('button', { name: 'Open modal' }),
  modal: (page: Page) => page.locator('[data-ui-name="Limits.SeamlessPurchaseNoticeResultModal"]'),
  modalButton: (page: Page, name: string) =>
    name === 'Contact support'
      ? locators.modal(page).getByRole('link', { name })
      : locators.modal(page).getByRole('button', { name, exact: true }),
  modalTitle: (page: Page) => locators.modal(page).getByText(modalProps.title),
  modalDescription: (page: Page) => locators.modal(page).getByText(modalProps.description),
};

const getBox = async (locator: Locator) => {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();

  return box!;
};

const bottom = (box: { y: number; height: number }) => box.y + box.height;

const waitForAnimations = (locator: Locator) =>
  locator.evaluate((element) => Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished)));

const openModal = async (page: Page, props: Record<string, unknown>) => {
  await loadPage(page, MODAL, 'en', { ...modalProps, ...props });
  await expect(locators.modal(page)).toBeVisible();
  await waitForAnimations(locators.modal(page));
};

const resolveTokenColor = (page: Page, token: string) =>
  page.evaluate((name) => {
    const probe = document.createElement('div');
    probe.style.color = `var(${name})`;
    document.body.appendChild(probe);
    const color = getComputedStyle(probe).color;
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
  test.describe('Seamless purchase notice', () => {
    noticeVariants.forEach(({ name, props }) => {
      test(`Verify seamless purchase notice: ${name}`, {
        tag: [TAG.PRIORITY_HIGH, ...NOTICE_TAGS],
      }, async ({ page }) => {
        await loadPage(page, NOTICE, 'en', { ...noticeProps, ...props });
        await pauseSpinner(page);
        await expect(locators.stand(page)).toHaveScreenshot(`seamless-purchase-notice-${name}.png`);
      });
    });

    test('Verify title is semibold primary, description is secondary, 4px between them', {
      tag: [TAG.PRIORITY_MEDIUM, ...NOTICE_TAGS],
    }, async ({ page }) => {
      await loadPage(page, NOTICE, 'en', noticeProps);
      const title = locators.paragraph(page, 0);
      const description = locators.paragraph(page, 1);
      const titleText = title.getByText('Today’s charge: $100 (incl. tax)');

      await test.step('Verify title is semibold primary', async () => {
        await expect(titleText).toHaveCSS('font-weight', '600');
        await expect(titleText).toHaveCSS('color', await resolveTokenColor(page, '--intergalactic-text-primary'));
      });

      await test.step('Verify description is secondary', async () => {
        await expect(description).toHaveCSS('color', await resolveTokenColor(page, '--intergalactic-text-secondary'));
      });

      await test.step('Verify 4px between title and description', async () => {
        expect((await getBox(description)).y - bottom(await getBox(title))).toBe(4);
      });
    });

    test('Verify standalone title and description are 14/20 in both states', {
      tag: [TAG.PRIORITY_MEDIUM, ...NOTICE_TAGS, '@spin'],
    }, async ({ page }) => {
      const states = [
        { state: 'default', title: /^Today’s charge/ },
        { state: 'processing', title: 'Your payment is being processed...' },
      ];

      for (const { state, title } of states) {
        await test.step(`Verify state=${state}`, async () => {
          await loadPage(page, NOTICE, 'en', { ...noticeProps, state });

          for (const text of [locators.root(page).getByText(title), locators.paragraph(page, 1)]) {
            await expect(text).toHaveCSS('font-size', '14px');
            await expect(text).toHaveCSS('line-height', /^20/);
          }

          for (const paragraph of [locators.paragraph(page, 0), locators.paragraph(page, 1)]) {
            expect(Math.round((await getBox(paragraph)).height) % 20).toBe(0);
          }
        });
      }
    });

    test('Verify processing title: 6px between spinner and text, 4px to the description', {
      tag: [TAG.PRIORITY_MEDIUM, ...NOTICE_TAGS, '@spin'],
    }, async ({ page }) => {
      await loadPage(page, NOTICE, 'en', { ...noticeProps, state: 'processing' });
      const title = locators.paragraph(page, 0);
      const description = locators.paragraph(page, 1);

      await expect(title.getByRole('img', { name: 'Loading…' })).toHaveAttribute('width', '16');
      await expect(title).toHaveCSS('gap', '6px');
      await expect(title).toHaveCSS('align-items', 'center');
      expect((await getBox(description)).y - bottom(await getBox(title))).toBe(4);
    });

    test('Verify "15-45 seconds" is bold in the default processing description', {
      tag: [TAG.PRIORITY_LOW, ...NOTICE_TAGS],
    }, async ({ page }) => {
      await loadPage(page, NOTICE, 'en', { ...noticeProps, state: 'processing' });

      await expect(locators.paragraph(page, 1).getByText('15-45 seconds', { exact: true })).toHaveCSS('font-weight', '700');
      await expect(locators.paragraph(page, 1)).toHaveCSS('font-weight', '400');
    });

    test('Verify price details open to the right, the second paragraph is italic', {
      tag: [TAG.PRIORITY_LOW, ...NOTICE_TAGS, '@tooltip', '@description-tooltip'],
    }, async ({ page }) => {
      await loadPage(page, NOTICE, 'en', noticeProps);
      await locators.infoButton(page).click();
      await expect(locators.tooltip(page)).toBeVisible();
      await waitForAnimations(locators.tooltip(page));

      await test.step('Verify the details open to the right of the info button', async () => {
        const trigger = await getBox(locators.infoButton(page));
        expect((await getBox(locators.tooltip(page))).x).toBeGreaterThanOrEqual(trigger.x + trigger.width);
      });

      await test.step('Verify only the second paragraph is italic', async () => {
        await expect(locators.tooltip(page).getByText(/^All prices are in US dollars/)).toHaveCSS('font-style', 'italic');
        await expect(locators.tooltip(page).getByText(/^The cost is based on/)).toHaveCSS('font-style', 'normal');
      });
    });
  });

  test.describe('Result modal', () => {
    modalVariants.forEach(({ state }) => {
      test(`Verify ${state} result modal`, {
        tag: [TAG.PRIORITY_HIGH, ...MODAL_TAGS],
      }, async ({ page }) => {
        await openModal(page, { state });
        const box = await getBox(locators.modal(page));

        await expect(page).toHaveScreenshot(`seamless-purchase-result-modal-${state}.png`, {
          clip: {
            x: box.x - SCREENSHOT_MARGIN,
            y: box.y - SCREENSHOT_MARGIN,
            width: box.width + SCREENSHOT_MARGIN * 2,
            height: box.height + SCREENSHOT_MARGIN * 2,
          },
        });
      });
    });

    test('Verify modal paddings and 24px between illustration, text and button', {
      tag: [TAG.PRIORITY_MEDIUM, ...MODAL_TAGS],
    }, async ({ page }) => {
      await openModal(page, { state: 'success' });
      const illustration = await getBox(locators.modal(page).locator('svg[data-ui-name="Congrats"]'));
      const title = await getBox(locators.modalTitle(page));
      const description = await getBox(locators.modalDescription(page));
      const button = await getBox(locators.modalButton(page, 'Got it'));

      await expect(locators.modal(page)).toHaveCSS('padding', '40px');
      expect(illustration.width).toBe(130);
      expect(title.y - bottom(illustration)).toBe(24);
      expect(button.y - bottom(description)).toBe(24);
    });

    test('Verify error modal: 12px between Try again and Contact support', {
      tag: [TAG.PRIORITY_LOW, ...MODAL_TAGS, '@link'],
    }, async ({ page }) => {
      await openModal(page, { state: 'error' });
      const button = await getBox(locators.modalButton(page, 'Try again'));

      expect((await getBox(locators.modalButton(page, 'Contact support'))).y - bottom(button)).toBe(12);
    });

    test('Verify 8px between modal title and description', {
      tag: [TAG.PRIORITY_MEDIUM, ...MODAL_TAGS],
    }, async ({ page }) => {
      await openModal(page, { state: 'success' });

      expect((await getBox(locators.modalDescription(page))).y - bottom(await getBox(locators.modalTitle(page)))).toBe(8);
    });

    test('Verify modal title is 20/24 and centered', {
      tag: [TAG.PRIORITY_MEDIUM, ...MODAL_TAGS],
    }, async ({ page }) => {
      await openModal(page, { state: 'success' });
      const title = locators.modalTitle(page);
      const titleBox = await getBox(title);
      const descriptionBox = await getBox(locators.modalDescription(page));

      await expect(title).toHaveCSS('font-size', '20px');
      await expect(title).toHaveCSS('line-height', '24px');
      await expect(title).toHaveCSS('text-align', 'center');
      expect(titleBox.x + titleBox.width / 2).toBeCloseTo(descriptionBox.x + descriptionBox.width / 2, 0);
    });

    test('Verify wrapped modal description is centered', {
      tag: [TAG.PRIORITY_MEDIUM, ...MODAL_TAGS],
    }, async ({ page }) => {
      await openModal(page, { state: 'success', description: 'You can start using it right now. '.repeat(3) });

      await expect(locators.modal(page).getByText(/^You can start using it right now/)).toHaveCSS('text-align', 'center');
    });

    test('Verify modal description is 16/24', {
      tag: [TAG.PRIORITY_LOW, ...MODAL_TAGS],
    }, async ({ page }) => {
      const descriptions = [
        { state: 'success', text: /^You can start using it right now/ },
        { state: 'error', text: /^Please try again later/ },
      ];

      for (const { state, text } of descriptions) {
        await test.step(`Verify state=${state}`, async () => {
          await openModal(page, { state, description: 'You can start using it right now. '.repeat(3) });
          const description = locators.modal(page).getByText(text);

          await expect(description).toHaveCSS('font-size', '16px');
          await expect(description).toHaveCSS('line-height', '24px');
        });
      }
    });

    test('Verify result modals are 440px wide', {
      tag: [TAG.PRIORITY_LOW, ...MODAL_TAGS],
    }, async ({ page }) => {
      for (const { state } of modalVariants) {
        await openModal(page, { state });
        expect((await getBox(locators.modal(page))).width).toBe(440);
      }
    });
  });
});

/* =====================================================
@functional
Keyboard and mouse interactions - no snapshots here.
We verify states, visibility, and attributes.
===================================================== */
test.describe(`${TAG.FUNCTIONAL}`, () => {
  test('Verify price details open with Enter and close with Escape', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...NOTICE_TAGS, '@tooltip', '@description-tooltip'],
  }, async ({ page }) => {
    await loadPage(page, NOTICE, 'en', noticeProps);

    await test.step('Verify info button is the only tab stop', async () => {
      await page.keyboard.press('Tab');
      await expect(locators.infoButton(page)).toBeFocused();
    });

    await test.step('Verify Enter opens the details', async () => {
      await page.keyboard.press('Enter');
      await expect(locators.tooltip(page)).toBeVisible();
      await expect(locators.tooltip(page)).toContainText('The cost is based on the period between the current date and your next billing date.');
      await expect(locators.tooltip(page)).toContainText(/All prices are in US dollars and include tax/);
    });

    await test.step('Verify Tab reaches the tax link that leads to the knowledge base', async () => {
      const taxLink = locators.tooltip(page).getByRole('link', { name: 'tax' });
      await expect(taxLink).toHaveAttribute('href', 'https://www.semrush.com/kb/251-taxes-collected');
      await page.keyboard.press('Tab');
      await expect(taxLink).toBeFocused();
    });

    await test.step('Verify Escape closes the details and keeps focus on the button', async () => {
      await page.keyboard.press('Escape');
      await expect(locators.tooltip(page)).toBeHidden();
      await expect(locators.infoButton(page)).toBeFocused();
    });
  });

  test('Verify processing state has no tab stops', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.KEYBOARD, ...NOTICE_TAGS],
  }, async ({ page }) => {
    await loadPage(page, NOTICE, 'en', { ...noticeProps, state: 'processing' });

    await page.keyboard.press('Tab');
    await expect(locators.root(page).locator(':focus')).toHaveCount(0);
  });

  modalVariants.forEach(({ state, buttons }) => {
    test(`Verify ${state} modal focus: Close first, Tab cycles inside, Escape returns focus to the trigger`, {
      tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, ...MODAL_TAGS],
    }, async ({ page }) => {
      await loadPage(page, MODAL, 'en', { ...modalProps, state, visible: false });

      await test.step('Verify Enter on the trigger opens the modal with focus on Close', async () => {
        await locators.openButton(page).focus();
        await page.keyboard.press('Enter');
        await expect(locators.modal(page)).toBeVisible();
        await expect(locators.modalButton(page, 'Close')).toBeFocused();
      });

      await test.step('Verify Tab goes through the modal controls and wraps', async () => {
        for (const name of [...buttons.slice(1), buttons[0]]) {
          await page.keyboard.press('Tab');
          await expect(locators.modalButton(page, name)).toBeFocused();
        }
      });

      await test.step('Verify Escape closes the modal and returns focus to the trigger', async () => {
        await page.keyboard.press('Escape');
        await expect(locators.modal(page)).toBeHidden();
        await expect(locators.openButton(page)).toBeFocused();
      });
    });
  });

  test('Verify success modal shows the given texts and closes with Got it and with the close button', {
    tag: [TAG.PRIORITY_HIGH, TAG.MOUSE, ...MODAL_TAGS],
  }, async ({ page }) => {
    await openModal(page, { state: 'success' });

    await test.step('Verify the given title and description are shown', async () => {
      await expect(locators.modalTitle(page)).toBeVisible();
      await expect(locators.modalDescription(page)).toBeVisible();
    });

    await test.step('Verify Got it closes the modal', async () => {
      await locators.modalButton(page, 'Got it').click();
      await expect(locators.modal(page)).toBeHidden();
    });

    await test.step('Verify the close button closes the reopened modal', async () => {
      await locators.openButton(page).click();
      await expect(locators.modal(page)).toBeVisible();
      await locators.modalButton(page, 'Close').click();
      await expect(locators.modal(page)).toBeHidden();
    });
  });

  test('Verify Try again keeps the error modal open and Contact support leads to supportLink', {
    tag: [TAG.PRIORITY_HIGH, TAG.MOUSE, ...MODAL_TAGS, '@link'],
  }, async ({ page }) => {
    await openModal(page, { state: 'error' });
    const logs: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'log') logs.push(message.text());
    });

    await locators.modalButton(page, 'Try again').click();
    await expect.poll(() => logs).toEqual(['try again']);
    await expect(locators.modal(page)).toBeVisible();
    await expect(locators.modalButton(page, 'Contact support')).toHaveAttribute('href', modalProps.supportLink);
  });

  test('Verify accessibility tree of the notice', {
    tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...NOTICE_TAGS],
  }, async ({ page }) => {
    await loadPage(page, NOTICE, 'en', noticeProps);

    await expect(locators.root(page)).toMatchAriaSnapshot(`
      - paragraph:
        - text: "Today’s charge: $100 (incl. tax)"
        - button "Show more details"
      - paragraph: By clicking the button, you agree to add SuperApp to your subscription for $100.
    `);
  });

  test('Verify modal is modal, the illustration is hidden and Close is named', {
    tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...MODAL_TAGS],
  }, async ({ page }) => {
    for (const { state, illustration } of [{ state: 'success', illustration: 'Congrats' }, { state: 'error', illustration: 'PageError' }]) {
      await test.step(`Verify ${state} modal`, async () => {
        await openModal(page, { state });
        await expect(locators.modal(page)).toHaveAttribute('role', 'dialog');
        await expect(locators.modal(page)).toHaveAttribute('aria-modal', 'true');
        await expect(locators.modal(page).locator(`svg[data-ui-name="${illustration}"]`)).toHaveAttribute('aria-hidden', 'true');
        await expect(locators.modalButton(page, 'Close')).toBeVisible();
      });
    }
  });

  test('Verify modal is named by its level 2 heading', {
    tag: [TAG.PRIORITY_HIGH, TAG.ACCESSIBILITY, ...MODAL_TAGS],
  }, async ({ page }) => {
    for (const { state, title } of [
      { state: 'success', title: modalProps.title },
      { state: 'error', title: 'Something went wrong' },
    ]) {
      await test.step(`Verify ${state} modal`, async () => {
        await openModal(page, { state });
        await expect(locators.modal(page).getByRole('heading', { level: 2, name: title })).toBeVisible();
        await expect(page.getByRole('dialog', { name: title })).toBeVisible();
      });
    }
  });
});
