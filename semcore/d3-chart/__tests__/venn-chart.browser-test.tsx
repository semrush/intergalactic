import type { Page } from '@semcore/testing-utils/playwright';
import { expect, test } from '@semcore/testing-utils/playwright';
import { expectEachToHaveAttribute, loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

export const locators = {
  plot: (page: Page) => page.locator('svg[data-ui-name="Plot"]'),
  vennCircle: (page: Page, index?: number) => {
    const base = page.locator('[data-ui-name="Venn.Circle"]');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  vennIntersection: (page: Page, index?: number) => {
    const base = page.locator('[data-ui-name="Venn.Intersection"]');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  vennHalo: (page: Page, index?: number) => {
    const base = locators.plot(page).locator('circle:not([data-ui-name])');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  circle: (page: Page, index?: number) => {
    const base = page.locator('circle');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  button: (page: Page, index?: number) => {
    const base = page.locator('[data-ui-name="Button"]');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  legend: (page: Page) => page.getByLabel('Chart legend'),
  legendItem: (page: Page, text?: string) =>
    text ? page.getByText(text) : page.locator('[data-ui-name="Legend.Item"]'),
};

/* =====================================================
@visual
Visual states, hover and focus styles, paddings, margins, and snapshots.
===================================================== */
test.describe(`${TAG.VISUAL}`, () => {
  test('Verify basic usage', {
    tag: [TAG.PRIORITY_HIGH, TAG.MOUSE, '@venn-chart', '@d3-chart', '@base-components', '@flex-box', '@checkbox'],
  }, async ({ page }) => {
    await loadPage(page, 'stories/components/d3-chart/docs/examples/venn-chart/basic-usage.tsx', 'en');

    await locators.plot(page).first().waitFor({ state: 'visible' });

    await test.step('Verify highlights on hover', async () => {
      await locators.circle(page, 2).hover();
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify setting orientation', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.MOUSE, '@venn-chart', '@d3-chart', '@base-components', '@flex-box', '@button'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/venn-chart/setting-orientation.tsx',
      'en',
    );

    await test.step('Verify chart renders with default orientation', async () => {
      await locators.plot(page).first().waitFor({ state: 'visible' });
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot();
    });

    await test.step('Verify orientation switches on button click', async () => {
      await locators.button(page).first().click();
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot();
    });

    await test.step('Verify order switches on button click', async () => {
      await locators.button(page, 1).click();
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify legend and pattern fill hover styles', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.MOUSE, '@venn-chart', '@d3-chart', '@chart-legend', '@typography', '@checkbox'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/venn-chart/legend-and-pattern-fill.tsx',
      'en',
    );

    await test.step('Verify chart renders correctly', async () => {
      await locators.plot(page).first().waitFor({ state: 'visible' });
    });

    await test.step('Verify highlights by hover on legend item', async () => {
      const label = locators.legendItem(page, 'Good');
      await label.hover();
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify legend and pattern fill focus styles', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, '@venn-chart', '@d3-chart', '@chart-legend', '@typography', '@checkbox'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/venn-chart/legend-and-pattern-fill.tsx',
      'en',
    );

    await test.step('Verify chart renders correctly', async () => {
      await locators.plot(page).first().waitFor({ state: 'visible' });
    });

    await test.step('Verify highlights when focused', async () => {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot();
    });
  });
});

/* =====================================================
@functional
Keyboard and mouse interactions - no snapshots here.
We verify states, visibility, and attributes.
===================================================== */
test.describe(`${TAG.FUNCTIONAL}`, () => {
  test('Verify aria-hidden attributes on venn circles', {
    tag: [TAG.PRIORITY_HIGH, '@venn-chart', '@d3-chart', '@base-components', '@flex-box', '@checkbox'],
  }, async ({ page }) => {
    await loadPage(page, 'stories/components/d3-chart/docs/examples/venn-chart/basic-usage.tsx', 'en');

    await test.step('Verify venn circles have aria-hidden attribute', async () => {
      await locators.plot(page).first().waitFor({ state: 'visible' });
      await expectEachToHaveAttribute(locators.vennCircle(page), 'aria-hidden', 'true');
    });
  });

  test('Verify onClick callback in venn circle', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.MOUSE, '@venn-chart', '@d3-chart'],
  }, async ({ page }) => {
    const messages: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'log' && msg.text().startsWith('I call')) {
        messages.push(msg.text());
      }
    });

    await loadPage(
      page,
      'stories/components/d3-chart/tests/examples/venn-chart/on-click-venn.tsx',
      'en',
    );

    await test.step('Verify no calls on render', async () => {
      await locators.plot(page).first().waitFor({ state: 'visible' });
      expect(messages).toHaveLength(0);
    });

    await test.step('Verify callback triggered on circle click', async () => {
      const box = await locators.circle(page).first().boundingBox();
      if (!box) throw new Error('Bounding box not found');

      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      await page.waitForTimeout(100);

      await expect.poll(() => messages).toEqual(['I call on mount']);
    });
  });

  test('Verify aria-hidden attributes on venn intersections and halo circles', {
    tag: [TAG.PRIORITY_HIGH, '@venn-chart', '@d3-chart', '@base-components', '@flex-box', '@checkbox'],
  }, async ({ page }) => {
    await loadPage(page, 'stories/components/d3-chart/docs/examples/venn-chart/basic-usage.tsx', 'en');
    await locators.plot(page).first().waitFor({ state: 'visible' });

    await test.step('Verify venn intersections have aria-hidden attribute', async () => {
      await expectEachToHaveAttribute(locators.vennIntersection(page), 'aria-hidden', 'true');
    });

    await test.step('Verify each venn circle has one halo circle with aria-hidden attribute', async () => {
      await expect(locators.vennHalo(page)).toHaveCount(await locators.vennCircle(page).count());
      await expectEachToHaveAttribute(locators.vennHalo(page), 'aria-hidden', 'true');
    });
  });

  test('Verify onClickVennItem is called with the intersection key', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.MOUSE, '@venn-chart', '@d3-chart', '@base-components', '@flex-box', '@checkbox'],
  }, async ({ page }) => {
    const clickedKeys: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'log' && msg.text().startsWith('venn click:')) {
        clickedKeys.push(msg.text().replace('venn click:', '').trim());
      }
    });

    await loadPage(page, 'stories/components/d3-chart/tests/examples/venn-chart/basic-usage.tsx', 'en', {
      data: { 'A': 200, 'B': 200, 'A/B': 100 },
      legendProps: { legendMap: { A: { label: 'A' }, B: { label: 'B' } } },
      onClickVennItem: 'function (key) { console.log(\'venn click: \' + key); }',
    });
    await locators.plot(page).first().waitFor({ state: 'visible' });

    await test.step('Verify no calls on render', async () => {
      await expect(locators.vennIntersection(page)).toHaveCount(1);
      expect(clickedKeys).toHaveLength(0);
    });

    await test.step('Verify click on the intersection passes its key', async () => {
      const box = await locators.vennIntersection(page, 0).boundingBox();
      if (!box) throw new Error('Bounding box not found');

      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);

      await expect.poll(() => clickedKeys).toEqual(['A/B']);
    });
  });
});
