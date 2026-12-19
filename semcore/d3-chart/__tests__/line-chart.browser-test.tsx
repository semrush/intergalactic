import type { Locator, Page } from '@semcore/testing-utils/playwright';
import { expect, test } from '@semcore/testing-utils/playwright';
import { loadPage } from '@semcore/testing-utils/shared/helpers';
import { TAG } from '@semcore/testing-utils/shared/tags';

const expectEachToBeHiddenFromA11y = async (locator: Locator) => {
  await expect(locator).not.toHaveCount(0);

  const exposed = await locator.evaluateAll((elements) =>
    elements
      .map((element, index) => (element.closest('[aria-hidden="true"]') ? null : index))
      .filter((index) => index !== null),
  );

  expect(exposed).toEqual([]);
};

export const locators = {
  plot: (page: Page) => page.locator('svg[data-ui-name="Plot"]'),
  line: (page: Page, index?: number) => {
    const base = page.locator('line');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  dots: (page: Page, index?: number) => {
    const base = page.locator('[data-ui-name="Line.Dots"]');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  lineNull: (page: Page) => page.locator('[data-ui-name="Line.Null"]'),
  group: (page: Page, index?: number) => {
    const base = page.locator('g');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  legend: (page: Page) => page.getByLabel('Chart legend'),
  legendItem: (page: Page, text?: string) =>
    text ? page.getByText(text) : page.locator('[data-ui-name="LegendFlex.LegendItem"]'),
  checkbox: (page: Page, index?: number) => {
    const base = page.locator('[data-ui-name="Checkbox"]');
    return typeof index === 'number' ? base.nth(index) : base;
  },
  /** `Chart.*` render `Tooltip`; the legacy stories render `HoverLine.Tooltip` / `HoverRect.Tooltip`. */
  tooltip: (page: Page) => page.locator('[data-ui-name="Tooltip"], [data-ui-name="HoverLine.Tooltip"], [data-ui-name="HoverRect.Tooltip"]'),
  linePath: (page: Page) => page.locator('path[data-ui-name="Line"]'),
  plotPath: (page: Page) => page.locator('svg[data-ui-name="Plot"] path'),
};

const BASIC_USAGE_STORY = 'stories/components/d3-chart/tests/examples/line-chart/basic-usage.tsx';
const PATTERN_DASHARRAY_STORY = 'stories/components/d3-chart/tests/examples/line-chart/pattern-dasharray.tsx';

/** Series count covering every default pattern, and the number of distinct default dasharrays. */
const PATTERN_SERIES_COUNT = 24;
const DASHARRAYS_COUNT = 12;
/** CUSTOM_DASHARRAYS of PATTERN_DASHARRAY_STORY ('3 3', '10 2', '1 5') as computed style. */
const CUSTOM_DASHES = ['3px, 3px', '10px, 2px', '1px, 5px'];

/** The dash each line is drawn with: '4.0 4' and '4 4' read the same, an invalid value reads 'none'. */
const readDashes = (lines: Locator) =>
  lines.evaluateAll((paths) => paths.map((path) => getComputedStyle(path).strokeDasharray));

/* =====================================================
@visual
Visual states, hover and focus styles, paddings, margins, and snapshots.
===================================================== */
test.describe(`${TAG.VISUAL}`, () => {
  test('Verify hoverLine works well', {
    tag: [TAG.PRIORITY_HIGH, TAG.MOUSE, '@line-chart', '@d3-chart'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/hover-line.tsx',
      'en',
    );

    await test.step('Verify hover line appears on mouse move', async () => {
      const chart = locators.plot(page).first();
      await chart.waitFor({ state: 'visible' });

      const box = await chart.boundingBox();
      if (!box) throw new Error('Bounding box not found');

      const targetX = 128.42;
      const targetY = 190.53;

      const hoverX = box.x + targetX;
      const hoverY = box.y + targetY;

      await page.mouse.move(hoverX, hoverY);

      await expectEachToBeHiddenFromA11y(locators.line(page));
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify interpolation renders correctly when dots can be hovered', {
    tag: [TAG.PRIORITY_HIGH, TAG.MOUSE, '@line-chart', '@d3-chart'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/interpolation.tsx',
      'en',
    );
    const chart = locators.plot(page).first();
    await chart.waitFor({ state: 'visible' });
    await page.waitForTimeout(500);

    await test.step('Verify tooltip on dot hover', async () => {
      await locators.dots(page, 4).hover();
      await expect(page).toHaveScreenshot();
    });
  });

  const variables = [
    {
      name: 'All features enabled, standard size',
      plotWidth: 500,
      plotHeight: 300,
      showXAxis: true,
      showYAxis: true,
      showTooltip: true,
      showTotalInTooltip: true,
      showLegend: true,
      showDots: true,
      patterns: false,
      duration: 0,
    },
    {
      name: 'Large size, minimal margins, no axes',
      plotWidth: 700,
      plotHeight: 400,
      showXAxis: false,
      showYAxis: false,
      showTooltip: true,
      showTotalInTooltip: false,
      showLegend: true,
      showDots: false,
      patterns: true,
      duration: 0,
    },
    {
      name: 'Minimal features, medium size',
      plotWidth: 450,
      plotHeight: 280,
      showXAxis: true,
      showYAxis: true,
      showTooltip: false,
      showTotalInTooltip: true,
      showLegend: true,
      showDots: false,
      patterns: true,
      duration: 0,
    },
    {
      name: 'No legend, mixed features',
      plotWidth: 550,
      plotHeight: 320,
      showXAxis: true,
      showYAxis: false,
      showTooltip: true,
      showTotalInTooltip: false,
      showLegend: false,
      showDots: true,
      patterns: false,
      duration: 0,
    },
  ];

  variables.forEach((vars, index) => {
    test(`Verify line chart with config ${vars.name}`, {
      tag: [
        index === 0 ? TAG.PRIORITY_HIGH : TAG.PRIORITY_MEDIUM,
        ...(vars.showTooltip ? [TAG.MOUSE] : []),
        '@line-chart',
        '@d3-chart',
        '@base-components',
        '@flex-box',
        '@checkbox',
      ],
    }, async ({ page }) => {
      await loadPage(page, BASIC_USAGE_STORY, 'en', vars);
      await locators.plot(page).waitFor({ state: 'visible' });
      await page.waitForTimeout(500);
      if (!vars.showTooltip) {
        await test.step('Verify chart renders correctly', async () => {
          await expect(page).toHaveScreenshot();
        });
      } else {
        await test.step('Verify tooltip appears on hover', async () => {
          const chart = locators.plot(page).first();
          const box = await chart.boundingBox();
          if (!box) throw new Error('Plot bounding box not found');
          await page.mouse.move(box.x + 50, box.y + 50);

          const tooltip = locators.tooltip(page);
          await tooltip.waitFor({ state: 'visible' });
          await expect(tooltip).toBeVisible();
          await expect(page).toHaveScreenshot();
        });
      }
    });
  });

  test('Verify render and interactions with Line and Dots', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.MOUSE, '@line-chart', '@d3-chart'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/line.tsx',
      'en',
    );

    const chart = locators.plot(page).first();
    await chart.waitFor({ state: 'visible' });
    await page.waitForTimeout(500);
    await test.step('Verify renders correctly', async () => {
      await locators.dots(page, 4).hover();
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify area with empty line renders and looks good', {
    tag: [TAG.PRIORITY_MEDIUM, '@line-chart', '@d3-chart'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/tests/examples/line-chart/line-area-with-empty.tsx',
      'en',
    );

    await test.step('Verify renders correctly', async () => {
      const chart = locators.plot(page).first();
      await chart.waitFor({ state: 'visible' });
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify area default props looks good', {
    tag: [TAG.PRIORITY_MEDIUM, '@line-chart', '@d3-chart'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/line-with-area.tsx',
      'en',
    );

    await test.step('Verify renders correctly', async () => {
      const chart = locators.plot(page).first();
      await chart.waitFor({ state: 'visible' });
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify curve prop', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.MOUSE, '@line-chart', '@d3-chart', '@base-components', '@flex-box', '@typography'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/curve.tsx',
      'en',
    );

    const chart = locators.plot(page).first();
    await chart.waitFor({ state: 'visible' });
    await page.waitForTimeout(500);

    await test.step('Verify tooltip shown correctly with dots', async () => {
      const box = await chart.first().boundingBox();
      if (!box) throw new Error('Bounding box not found');

      const targetX = 50;
      const targetY = 50;

      const hoverX = box.x + targetX;
      const hoverY = box.y + targetY;

      await page.mouse.move(hoverX, hoverY);

      await locators.tooltip(page).waitFor({ state: 'visible' });
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify dots partial display', {
    tag: [TAG.PRIORITY_MEDIUM, '@line-chart', '@d3-chart'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/dots-display-function.tsx',
      'en',
    );

    await test.step('Verify dots render partly', async () => {
      const chart = locators.plot(page).first();
      await chart.waitFor({ state: 'visible' });
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify time scale with tooltip', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.MOUSE, '@line-chart', '@d3-chart', '@base-components', '@flex-box', '@typography'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/time.tsx',
      'en',
    );

    await test.step('Verify chart with time scale renders correctly', async () => {
      const chart = locators.plot(page).first();
      await chart.waitFor({ state: 'visible' });
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot();
    });

    await test.step('Verify tooltip shows formatted date on hover', async () => {
      const chart = locators.plot(page).first();
      const box = await chart.boundingBox();
      if (!box) throw new Error('Plot bounding box not found');
      await page.mouse.move(box.x + 50, box.y + 50);

      const tooltip = locators.tooltip(page);
      await tooltip.waitFor({ state: 'visible' });
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify custom tooltip', {
    tag: [TAG.PRIORITY_MEDIUM, TAG.MOUSE, '@line-chart', '@d3-chart', '@base-components', '@flex-box', '@typography'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/tooltip.tsx',
      'en',
    );
    const chart = locators.plot(page).first();
    await chart.waitFor({ state: 'visible' });
    await page.waitForTimeout(500);

    await test.step('Verify custom tooltip appears on hover', async () => {
      const box = await chart.boundingBox();
      if (!box) throw new Error('Plot bounding box not found');
      await page.mouse.move(box.x + 50, box.y + 50);

      const tooltip = locators.tooltip(page);
      await tooltip.waitFor({ state: 'visible' });
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify patterns and symbols for dots mouse interactions', {
    tag: [TAG.PRIORITY_HIGH, TAG.MOUSE, '@line-chart', '@d3-chart', '@base-components', '@flex-box', '@chart-legend', '@checkbox'],
  }, async ({ page, browserName }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/legend-and-symbols-for-dots.tsx',
      'en',
    );

    const chart = locators.plot(page).first();
    await chart.waitFor({ state: 'visible' });
    await page.waitForTimeout(500);

    await test.step('Verify highlights when hover the checkbox', async () => {
      await locators.checkbox(page, 1).hover();
      // WebKit issue: dimmed lines with the reveal clip-path have their tail cut at a random point
      if (browserName !== 'webkit') {
        await expect(page).toHaveScreenshot('line-chart-patterns-legend-hover.png');
      }
    });

    await test.step('Verify not highlights when hover unchecked checkbox', async () => {
      await locators.checkbox(page, 1).click();
      await locators.checkbox(page, 1).hover();
      await page.waitForTimeout(200);
      await expect(page).toHaveScreenshot('line-chart-patterns-legend-unchecked-hover.png');
    });
  });

  test('Verify patterns and symbols for dots keyboard interactions', {
    tag: [TAG.PRIORITY_HIGH, TAG.KEYBOARD, '@line-chart', '@d3-chart', '@base-components', '@flex-box', '@chart-legend', '@checkbox'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/legend-and-symbols-for-dots.tsx',
      'en',
    );
    const chart = locators.plot(page).first();
    await chart.waitFor({ state: 'visible' });
    await page.waitForTimeout(500);
    const firstCheckbox = page.getByRole('checkbox', { name: 'Line 1' });
    const secondCheckbox = page.getByRole('checkbox', { name: 'Line 2' });

    await test.step('Verify highlights when focus the checkbox', async () => {
      await page.keyboard.press('Tab');
      await expect(firstCheckbox).toBeFocused();
      await expect(page).toHaveScreenshot();
    });

    await test.step('Verify highlights when uncheck and check the checkbox again', async () => {
      await page.keyboard.press('Space');
      await page.keyboard.press('Space');
      await page.waitForTimeout(200);
      await expect(firstCheckbox).toBeChecked();
      await expect(page).toHaveScreenshot();
    });

    await test.step('Verify highlights focus next checkbox', async () => {
      await page.keyboard.press('Space');
      await expect(firstCheckbox).not.toBeChecked();
      await page.keyboard.press('Tab');
      await page.waitForTimeout(200);
      await expect(secondCheckbox).toBeFocused();
      await expect(page).toHaveScreenshot();
    });
  });

  test('Verify forecast, potential and highlighted dots render', {
    tag: [TAG.PRIORITY_MEDIUM, '@d3-chart', '@base-components', '@flex-box', '@checkbox', '@line-chart'],
  }, async ({ page }) => {
    await loadPage(page, BASIC_USAGE_STORY, 'en', { dataType: 'both', highlightDots: 'mixed', duration: 0 });
    await locators.plot(page).first().waitFor({ state: 'visible' });
    await page.waitForTimeout(500);

    await test.step('Verify dashed forecast tail, gradient potential tail and highlight rings', async () => {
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
  test('Verify duration prop is applied to the chart', {
    tag: [TAG.PRIORITY_MEDIUM, '@line-chart', '@d3-chart'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/docs/examples/line-chart/line.tsx',
      'en',
    );

    await test.step('Verify dots animate with the default 500ms duration', async () => {
      await locators.plot(page).first().waitFor({ state: 'visible' });

      await expect(locators.plot(page).locator('circle').first()).toHaveCSS('transition-duration', '0.5s');
    });
  });

  test('Verify data line stroke width is 2px', {
    tag: [TAG.PRIORITY_MEDIUM, '@d3-chart', '@base-components', '@flex-box', '@checkbox', '@line-chart'],
  }, async ({ page }) => {
    await loadPage(page, BASIC_USAGE_STORY, 'en', { dataType: 'both' });
    await locators.plot(page).first().waitFor({ state: 'visible' });

    const lines = locators.linePath(page);
    await expect(lines).not.toHaveCount(0);

    await test.step('Verify main, forecast and potential segments all keep 2px stroke', async () => {
      for (let i = 0; i < (await lines.count()); i++) {
        await expect(lines.nth(i)).toHaveCSS('stroke-width', '2px');
      }
    });
  });

  test('Verify hovering a legend item keeps a chart with dots rendered', {
    tag: [TAG.PRIORITY_HIGH, TAG.MOUSE, '@line-chart', '@d3-chart', '@chart-legend', '@checkbox'],
  }, async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await loadPage(page, BASIC_USAGE_STORY, 'en', { showDots: true, duration: 0 });
    await locators.plot(page).waitFor({ state: 'visible' });
    await expect(locators.dots(page)).not.toHaveCount(0);

    await test.step('Hover the first legend item: the chart and its dots stay rendered', async () => {
      await locators.legendItem(page).first().hover();

      await expect(locators.plot(page)).toBeVisible();
      await expect(locators.dots(page)).not.toHaveCount(0);
      expect(pageErrors).toEqual([]);
    });
  });

  test.describe('Pattern dashes', () => {
    test('Verify any 12 neighbouring pattern lines get distinct dashes', {
      tag: [TAG.PRIORITY_HIGH, '@d3-chart', '@line-chart', '@base-components', '@flex-box', '@typography', '@checkbox'],
    }, async ({ page }) => {
      await loadPage(page, PATTERN_DASHARRAY_STORY, 'en', { seriesCount: PATTERN_SERIES_COUNT, patterns: true });

      const lines = locators.linePath(page);
      await expect(lines).toHaveCount(PATTERN_SERIES_COUNT);

      const dashes = await readDashes(lines);

      await test.step('Verify every line is dashed', async () => {
        expect(dashes.filter((dash) => dash === 'none')).toEqual([]);
      });

      await test.step('Verify a dash repeats only after a full cycle of 12 series', async () => {
        for (let start = 0; start <= PATTERN_SERIES_COUNT - DASHARRAYS_COUNT; start++) {
          const neighbours = dashes.slice(start, start + DASHARRAYS_COUNT);
          const uniqDashes = new Set(neighbours);

          expect(uniqDashes.size, `series ${start + 1}–${start + DASHARRAYS_COUNT}`).toBe(DASHARRAYS_COUNT);
        }
      });
    });

    test('Verify lines are solid without patterns', {
      tag: [TAG.PRIORITY_HIGH, '@d3-chart', '@line-chart', '@base-components', '@flex-box', '@typography', '@checkbox'],
    }, async ({ page }) => {
      await loadPage(page, PATTERN_DASHARRAY_STORY, 'en', { seriesCount: 3, patterns: false });

      const lines = locators.linePath(page);
      await expect(lines).toHaveCount(3);

      expect(await readDashes(lines)).toEqual(['none', 'none', 'none']);
    });

    test('Verify custom patterns apply their own dasharrays', {
      tag: [TAG.PRIORITY_MEDIUM, '@d3-chart', '@line-chart', '@base-components', '@flex-box', '@typography', '@checkbox'],
    }, async ({ page }) => {
      await loadPage(page, PATTERN_DASHARRAY_STORY, 'en', { seriesCount: 4, customPatterns: true });

      const lines = locators.linePath(page);
      await expect(lines).toHaveCount(4);

      expect(await readDashes(lines)).toEqual([...CUSTOM_DASHES, CUSTOM_DASHES[0]]);
    });
  });

  test('Verify forecast and potential render as separate dashed segments', {
    tag: [TAG.PRIORITY_MEDIUM, '@d3-chart', '@base-components', '@flex-box', '@checkbox', '@line-chart'],
  }, async ({ page }) => {
    await loadPage(page, BASIC_USAGE_STORY, 'en', { dataType: 'both', duration: 0 });
    await locators.plot(page).first().waitFor({ state: 'visible' });

    const lines = locators.plotPath(page);

    await test.step('Verify each of the two series renders a main, a forecast and a potential path', async () => {
      await expect(lines).toHaveCount(6);
    });

    await test.step('Verify tail segments are dashed and the main line is not', async () => {
      const dashed = await lines.evaluateAll((paths) =>
        paths.map((path) => path.getAttribute('stroke-dasharray')),
      );

      expect(dashed.filter((value) => value === '4 4')).toHaveLength(4);
      expect(dashed.filter((value) => value === null)).toHaveLength(2);
    });

    await test.step('Verify main line stops before the tail instead of drawing it twice', async () => {
      const pointCounts = await lines.evaluateAll((paths) =>
        paths
          .map((path) => path.getAttribute('d'))
          .filter((d): d is string => Boolean(d))
          .map((d) => (d.match(/L/g)?.length ?? 0) + 1),
      );

      expect(pointCounts.filter((count) => count === 15)).toHaveLength(2);
      expect(pointCounts.filter((count) => count === 3)).toHaveLength(2);
      expect(pointCounts.filter((count) => count === 4)).toHaveLength(2);
    });
  });

  test('Verify the potential segment is painted by a gradient that exists', {
    tag: [TAG.PRIORITY_MEDIUM, '@d3-chart', '@base-components', '@flex-box', '@checkbox', '@line-chart'],
  }, async ({ page }) => {
    await loadPage(page, BASIC_USAGE_STORY, 'en', { dataType: 'potential', duration: 0 });
    await locators.plot(page).first().waitFor({ state: 'visible' });

    const potential = page.locator('svg[data-ui-name="Plot"] path[stroke-dasharray="4 4"][d]').first();

    await test.step('Verify potential segment stroke references the potential gradient', async () => {
      await expect(potential).toHaveCSS('stroke', /^url\(".*-potential-gradient-line"\)$/);
    });

    await test.step('Verify referenced linearGradient exists in the DOM', async () => {
      const stroke = await potential.evaluate((el) => getComputedStyle(el).stroke);
      const gradientId = stroke.slice('url("#'.length, -'")'.length);
      await expect(page.locator(`linearGradient[id="${gradientId}"]`)).toHaveCount(1);
    });
  });

  test('Verify Line.Null attributes', {
    tag: [TAG.PRIORITY_HIGH, '@line-chart', '@d3-chart'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/tests/examples/line-chart/line-area-with-empty.tsx',
      'en',
    );

    await test.step('Verify Line.Null aria-hidden attribute', async () => {
      await locators.plot(page).first().waitFor({ state: 'visible' });

      const nullLine = locators.lineNull(page);
      await expect(nullLine).toHaveAttribute('aria-hidden', 'true');
    });
  });

  test('Verify Line.Null is painted with the null-series palette colour', {
    tag: [TAG.PRIORITY_MEDIUM, '@line-chart', '@d3-chart'],
  }, async ({ page }) => {
    await loadPage(
      page,
      'stories/components/d3-chart/tests/examples/line-chart/line-area-with-empty.tsx',
      'en',
    );
    await locators.plot(page).first().waitFor({ state: 'visible' });

    await test.step('Verify Line.Null stroke colour and dash', async () => {
      await expect(locators.lineNull(page).first()).toHaveCSS('stroke', 'oklch(0.9 0.009 234)');
      await expect(locators.lineNull(page).first()).toHaveCSS('stroke-dasharray', '4px');
    });
  });

  test('Verify interpolated points are dropped from the series without breaking it', {
    tag: [TAG.PRIORITY_MEDIUM, '@d3-chart', '@base-components', '@flex-box', '@checkbox', '@line-chart'],
  }, async ({ page }) => {
    await loadPage(page, BASIC_USAGE_STORY, 'en', { withInterpolatedGaps: true, duration: 0 });
    await locators.plot(page).first().waitFor({ state: 'visible' });

    const lines = locators.linePath(page);
    await expect(lines).toHaveCount(2);

    const pointCounts = await lines.evaluateAll((paths) =>
      paths
        .map((path) => path.getAttribute('d'))
        .filter((d): d is string => Boolean(d))
        .map((d) => (d.match(/L/g)?.length ?? 0) + 1),
    );

    await test.step('Verify untouched series keeps all 20 points', async () => {
      expect(pointCounts).toContain(20);
    });

    await test.step('Verify gapped series stays one path, short by exactly the three marked points', async () => {
      expect(pointCounts).toContain(17);
    });

    await test.step('Verify no gap leaks into the geometry as NaN', async () => {
      const ds = await lines.evaluateAll((paths) => paths.map((path) => path.getAttribute('d') ?? ''));

      expect(ds.filter((d) => d.includes('NaN'))).toEqual([]);
    });
  });

  test.describe('responsiveness', () => {
    const readPlotSize = async (page: Page) => {
      const plot = locators.plot(page).first();
      await plot.waitFor({ state: 'visible' });
      const width = Number(await plot.getAttribute('width'));
      const height = Number(await plot.getAttribute('height'));
      return { width, height };
    };

    test('Verify chart auto-sizes to its container and aspect derives the height', {
      tag: [TAG.PRIORITY_HIGH, '@line-chart', '@d3-chart', '@base-components', '@flex-box', '@checkbox'],
    }, async ({ page }) => {
      await test.step('Verify Plot renders with a measured non-zero size without plotWidth/plotHeight', async () => {
        await loadPage(page, BASIC_USAGE_STORY, 'en');
        await page.waitForTimeout(500);

        const { width, height } = await readPlotSize(page);
        expect(width).toBeGreaterThan(0);
        expect(height).toBeGreaterThan(0);
      });

      await test.step('Verify Plot height equals width / aspect and onResize reports the size', async () => {
        await loadPage(page, BASIC_USAGE_STORY, 'en', { aspect: 2 });
        await page.waitForTimeout(500);

        const { width, height } = await readPlotSize(page);
        expect(width).toBeGreaterThan(0);
        expect(Math.abs(height - width / 2)).toBeLessThanOrEqual(2);

        await expect(page.getByTestId('responsive-size')).toHaveText(
          /Measured plot size: [1-9]\d* x [1-9]\d*/,
        );
      });
    });

    test('Verify hMin clamps the aspect-derived height to the minimum', {
      tag: [TAG.PRIORITY_MEDIUM, '@line-chart', '@d3-chart', '@base-components', '@flex-box', '@checkbox'],
    }, async ({ page }) => {
      await loadPage(page, BASIC_USAGE_STORY, 'en', { aspect: 10, hMin: 120 });
      await page.waitForTimeout(500);

      await test.step('Verify Plot height (aspect 10 gives ~width/10) is clamped up to hMin', async () => {
        const { height } = await readPlotSize(page);
        expect(Math.abs(height - 120)).toBeLessThanOrEqual(1);
      });
    });

    test('Verify hMax clamps the aspect-derived height to the maximum', {
      tag: [TAG.PRIORITY_MEDIUM, '@line-chart', '@d3-chart', '@base-components', '@flex-box', '@checkbox'],
    }, async ({ page }) => {
      await loadPage(page, BASIC_USAGE_STORY, 'en', { aspect: 0.5, hMax: 180 });
      await page.waitForTimeout(500);

      await test.step('Verify Plot height (aspect 0.5 gives ~2*width) is clamped down to hMax', async () => {
        const { height } = await readPlotSize(page);
        expect(Math.abs(height - 180)).toBeLessThanOrEqual(1);
      });
    });

    test('Verify explicit plotWidth takes priority over container measurement', {
      tag: [TAG.PRIORITY_HIGH, '@line-chart', '@d3-chart', '@base-components', '@flex-box', '@checkbox'],
    }, async ({ page }) => {
      await loadPage(page, BASIC_USAGE_STORY, 'en', { useExplicitPlotWidth: true, plotWidth: 250 });
      await page.waitForTimeout(500);

      await test.step('Verify Plot width equals the explicit plotWidth, not the 500px container width', async () => {
        await expect(locators.plot(page).first()).toHaveAttribute('width', '250');
      });
    });
  });
});
