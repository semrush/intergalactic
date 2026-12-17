import { I18nProvider } from '@semcore/core/lib/utils/enhances/WithI18n';
import Icon from '@semcore/icon/Video/m';
import { runDependencyCheckTests, runTranslationsCheckTest } from '@semcore/testing-utils/shared-tests';
import { render, fireEvent, cleanup, queryAllByAttribute, queryByAttribute, userEvent, waitFor } from '@semcore/testing-utils/testing-library';
import { expect, test, describe, beforeEach, vi, afterEach, type MockInstance } from '@semcore/testing-utils/vitest';
import { scaleLinear, scaleBand } from 'd3-scale';
import React from 'react';

import {
  Area,
  BAD,
  DATA_TYPE,
  FORECAST,
  GOOD,
  HIGHLIGHT_DOT,
  INSIGHTFUL,
  interpolateValue,
  Plot,
  POTENTIAL,
  YAxis,
  XAxis,
  makeDataHintsContainer,
  Chart,
  ChartLegend,
  HoverLine,
  Donut,
  // @ts-expect-error src/index.js has no declarations, and DATA_TYPE/FORECAST/HIGHLIGHT_DOT are missing from src/types
} from '../src';
import { PlotA11yView } from '../src/a11y/PlotA11yView';
import type { VennChartProps } from '../src/component/Chart/VennChart.type';
import { calculateBubbleDomain, getBubbleChartValueScale, getIndexFromData } from '../src/utils';
import { TextMeasurer } from '../src/utils/TextMeasurer';

const width = 500;
const height = 500;
const date = new Date();

const xScale = scaleLinear().range([10, 100]).domain([0, 10]);
const yScale = scaleLinear().range([100, 10]).domain([0, 10]);

const ChartOptions = {
  area: {
    data: Array(10)
      .fill({})
      .map(() => {
        return {
          time: new Date(date.setDate(date.getDate() + 5)),
          line: Math.random() * 10,
        };
      }),
  },
  bubble: {
    data: [
      { x: 2, y: 3, value: 5040, label: 'label 1' },
      { x: 1, y: 9, value: 40, label: 'label 2' },
      { x: 6, y: 2, value: 45634, label: 'label 3' },
      { x: 4, y: 7, value: 245, label: 'label 4' },
      { x: 9, y: 5, value: 7462, label: 'label 5' },
    ],
  },
  donut: {
    data: {
      a: 3,
      b: 1,
      c: 2,
    },
  },
  line: {
    data: Array(20)
      .fill({})
      .map((_, i) => ({
        x: i,
        y: Math.random() * 10,
      })),
  },
  radar: {
    data: {
      categories: ['Variable 1', 'Variable 2', 'Variable 3', 'Variable 4', 'Variable 5', 'Variable 6'],
      data_1: [1, 3, 5, 5, 9, 2],
      data_2: [5, 2, 1, 2, 7, 6],
    },
  },
  scatterPlot: {
    data: Array(20)
      .fill({})
      .map((_, i) => ({
        x: i,
        y: Math.random() * 10,
      })),
  },
  venn: {
    data: {
      'G': 200,
      'F': 200,
      'C': 500,
      'U': 1,
      'G/F': 100,
      'G/C': 100,
      'F/C': 100,
      'G/F/C': 100,
    },
    legendMap: {
      G: { label: 'Good' },
      F: { label: 'Fast' },
      C: { label: 'Clean' },
      U: { label: 'Uniq' },
    },
  },
};

const PlotTest = React.forwardRef((props, ref) => (
  <Plot ref={ref} data={ChartOptions.line.data} scale={[xScale, yScale]} width={100} height={100} {...props} />
));

describe('d3-chart Translations exports', () => {
  runTranslationsCheckTest('@semcore/d3-chart');
  runTranslationsCheckTest('@semcore/d3-chart', 'a11y/translations/module');
  runTranslationsCheckTest('@semcore/d3-chart', 'a11y/translations/view');
});

describe('d3-chart Dependency imports', () => {
  runDependencyCheckTests('d3-chart');
});

describe('Plot', () => {
  beforeEach(cleanup);

  test.concurrent('should render nothing without data and scale', () => {
    const { queryByText } = render(<Plot>Test</Plot>);
    expect(queryByText(/Test/)).toBeNull();
  });
});

describe('YAxis', () => {
  beforeEach(cleanup);

  test(
    'should call YAxis.Grid children function once per tick',
    () => {
      expect.assertions(2);

      render(
        <Plot data={ChartOptions.line.data} scale={[xScale, yScale]} width={100} height={100}>
          <YAxis ticks={[0, 1]}>
            <YAxis.Grid>
              {(props: any) => {
                expect(props).toBeTruthy();
                return props;
              }}
            </YAxis.Grid>
          </YAxis>
        </Plot>,
      );
    },
  );

  test(
    'should call YAxis.Ticks children function once per tick',
    () => {
      /* Called once per tick. Measuring multiline ticks no longer needs a rootRef,
         so the extra re-render after the initial render is gone. */
      expect.assertions(2);

      render(
        <Plot data={ChartOptions.line.data} scale={[xScale, yScale]} width={100} height={100}>
          <YAxis ticks={[0, 1]}>
            <YAxis.Ticks>
              {(props: any) => {
                expect(props).toBeTruthy();
                return props;
              }}
            </YAxis.Ticks>
          </YAxis>
        </Plot>,
      );
    },
  );

  test('should set data-ui-name on YAxis.Ticks', () => {
    const { queryByTestId } = render(
      <Plot data={ChartOptions.line.data} scale={[xScale, yScale]} width={100} height={100}>
        <YAxis ticks={[0]}>
          <YAxis.Ticks data-testid='test' />
        </YAxis>
      </Plot>,
    );
    expect((queryByTestId('test')!.attributes as any)['data-ui-name']).toBeTruthy();
    expect((queryByTestId('test')!.attributes as any)['data-ui-name'].value).toBe('Axis.Ticks');
  });

  test('should support changing the tag of YAxis.Ticks', () => {
    const { queryByTestId } = render(
      <Plot data={ChartOptions.line.data} scale={[xScale, yScale]} width={100} height={100}>
        <YAxis ticks={[0]}>
          <YAxis.Ticks data-testid='test' tag='foreignObject' />
        </YAxis>
      </Plot>,
    );
    expect(queryByTestId('test')!.tagName).toBe('foreignObject');
  });
});

describe('XAxis', () => {
  beforeEach(cleanup);

  test.concurrent('should support hover for custom XAxis.Ticks', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => (cb as any)());
    class EventEmitter {
      emit() { }
      subscribe() { }
    }

    const eventEmitter = new EventEmitter();
    eventEmitter.emit = vi.fn();
    const { getAllByTestId } = render(
      <Plot
        data={ChartOptions.line.data}
        scale={[xScale, yScale]}
        width={100}
        height={130}
        eventEmitter={eventEmitter}
      >
        <XAxis>
          <XAxis.Ticks tag='foreignObject' width='12' height='12'>
            {() => ({
              children: (
                <svg viewBox='0 0 12 12' width='12' height='12' data-testid='tick'>
                  <path
                    xmlns='http://www.w3.org/2000/svg'
                    d='M9,0 L3,0 C1.344,0 0,1.343 0,3 L0,6 C0,7.657 1.344,9 3,9 L3,11.323 C3,11.925 3.729,12.227 4.154,11.801 L6.955,9 L9,9 C10.656,9 12,7.657 12,6 L12,3 C12,1.343 10.656,0 9,0'
                  />
                </svg>
              ),
            })}
          </XAxis.Ticks>
        </XAxis>
      </Plot>,
    );

    // Keep fireEvent: this test asserts one exact mouseMove emission.
    fireEvent.mouseMove(getAllByTestId('tick')[9]);
    expect(eventEmitter.emit).toHaveBeenCalledTimes(2); // onMouseMoveRoot, onMouseLeaveChart
    (window.requestAnimationFrame as any).mockRestore();
  });
});

describe('utils', () => {
  beforeEach(cleanup);

  test.concurrent('should support getIndexFromData for Line, Bar chart', () => {
    const data = [
      { x: 1, y: 'test' },
      { x: 2, y: 'describe' },
    ];
    const yScale = scaleBand()
      .range([100, 10])
      .domain(data.map((d) => d.y));

    expect(getIndexFromData(data, xScale, 'x', 2)).toBe(1);
    expect((getIndexFromData as any)(data, yScale, 'y', 'test')).toBe(0);
  });
});

describe('Focus skip to content after plot', () => {
  beforeEach(cleanup);

  test('should skip to the first focusable element after the plot in nested markup', async () => {
    const data = Array(20)
      .fill({})
      .map((d, i) => ({
        x: i,
        y: Math.abs(Math.sin(Math.exp(i))) * 10,
      }));
    const hints = makeDataHintsContainer();

    const PlotComponent: React.FC = () => {
      const triggerRef = React.useRef(null);
      const plotRef = React.useRef<HTMLDivElement>(null);

      return (
        <>
          <div ref={plotRef}>
            <PlotA11yView
              id='plotView'
              payload={data}
              plotRef={plotRef}
              plotLabel='plot label'
              locale='en'
              config={{}}
              hints={hints}
              triggerRef={triggerRef}
              onCloseHandler={() => {}}
            />
          </div>
          <div className='one'>
            <div className='two'>
              <div className='tree'>some text</div>
            </div>
          </div>
          <div>some data</div>
          <div className='one'>
            <div className='two' tabIndex={0} data-testid='focusableElement-1'>
              <div className='tree'>some text 2</div>
            </div>
          </div>
        </>
      );
    };

    const { getByTestId } = render(<PlotComponent />);

    await userEvent.keyboard('[Tab]');
    await userEvent.keyboard('[Tab]');
    await userEvent.keyboard('[Enter]');

    expect(getByTestId('focusableElement-1')).toHaveFocus();
  });

  test('should skip to the first focusable element after the plot in nested and shifted markup', async () => {
    const data = Array(20)
      .fill({})
      .map((d, i) => ({
        x: i,
        y: Math.abs(Math.sin(Math.exp(i))) * 10,
      }));
    const hints = makeDataHintsContainer();

    const PlotComponent: React.FC = () => {
      const triggerRef = React.useRef(null);
      const plotRef = React.useRef<HTMLDivElement>(null);

      return (
        <>
          <div ref={plotRef}>
            <PlotA11yView
              id='plotView'
              payload={data}
              plotRef={plotRef}
              plotLabel='plot label'
              locale='en'
              config={{}}
              hints={hints}
              triggerRef={triggerRef}
              onCloseHandler={() => {}}
            />
          </div>
          <div className='one'>
            <div className='two'>
              <div />
              <div />
              <div className='tree'>some text 3</div>
            </div>
          </div>
          <div>some data</div>
          <div className='one'>
            <div />
            <div />
            <div className='two' tabIndex={0} data-testid='focusableElement-2'>
              <div className='tree'>some text 4</div>
            </div>
          </div>
        </>
      );
    };

    const { getByTestId } = render(<PlotComponent />);

    await userEvent.keyboard('[Tab]');
    await userEvent.keyboard('[Tab]');
    await userEvent.keyboard('[Enter]');

    expect(getByTestId('focusableElement-2')).toHaveFocus();
  });
});

const PLOT = { plotWidth: 500, plotHeight: 300, duration: 0 } as const;

const makeAreaData = (count = 6) =>
  Array.from({ length: count }, (_, i) => ({
    time: new Date(2024, 0, 1 + i * 5),
    line: i + 1,
  }));

const areaDots = (container: HTMLElement) =>
  queryAllByAttribute('data-ui-name', container, (value: string) =>
    Boolean(value?.endsWith('Dots')),
  );

const areaPaths = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('path')).filter((path) => {
    const mask = path.getAttribute('mask') ?? '';
    if (mask.includes('forecast') || mask.includes('potential')) return true;

    return path.getAttribute('data-ui-name')?.endsWith('Area') ?? false;
  });

const drawnAreaPaths = (container: HTMLElement) =>
  areaPaths(container).filter((path) => (path.getAttribute('d') ?? '').length > 0);

const mainAreaPaths = (container: HTMLElement) =>
  drawnAreaPaths(container).filter((path) => !path.getAttribute('mask'));

const vertices = (path: Element | undefined) => (path?.getAttribute('d') ?? '').split('L').length;

const rings = (container: HTMLElement) => container.querySelectorAll('circle[r="11.5"]');
const halos = (container: HTMLElement) => container.querySelectorAll('circle[r="8.5"]');

const renderArea = (props: Record<string, unknown> = {}) =>
  render(
    <Chart.Area groupKey='time' data={makeAreaData()} aria-label='Area chart' {...PLOT} {...props} />,
  );

describe('Chart.Area', () => {
  beforeEach(cleanup);

  test.concurrent('should call onClickArea and return correct data index', async () => {
    const onClickHandler = vi.fn();

    const { container } = render(
      <Chart.Area
        groupKey='time'
        data={ChartOptions.area.data}
        plotWidth={width}
        plotHeight={height}
        aria-label='Area chart'
        onClickArea={onClickHandler}
        showDots
      />,
    );

    const dots = queryAllByAttribute('data-ui-name', container, 'Area.Dots');
    const dotsCoords = dots.map((dot) => ({
      x: parseFloat(dot.getAttribute('cx') || '0'),
      y: parseFloat(dot.getAttribute('cy') || '0'),
    }));

    const firstCallIndex = 0;
    const secondCallIndex = dots.length - 1;

    // Keep fireEvent: chart index resolution depends on explicit SVG coordinates.
    [firstCallIndex, secondCallIndex].forEach((index) => {
      fireEvent.click(dots[index], {
        clientX: dotsCoords[index].x,
        clientY: dotsCoords[index].y,
      });
    });

    expect(onClickHandler).toHaveBeenCalledTimes(2);
    expect(onClickHandler.mock.calls[0][0]).toBe(firstCallIndex);
    expect(onClickHandler.mock.calls[1][0]).toBe(secondCallIndex);
  });

  test.concurrent('should not throw if onClickArea is not provided', async () => {
    const { container } = render(
      <Chart.Area
        groupKey='time'
        data={ChartOptions.area.data}
        plotWidth={width}
        plotHeight={height}
        aria-label='Area chart'
        showDots
      />,
    );
    const dots = queryAllByAttribute('data-ui-name', container, 'Area.Dots');
    expect(dots.length).toBeGreaterThan(0);

    await userEvent.click(dots[0]);
  });

  describe('HIGHLIGHT_DOT equivalence classes', () => {
    beforeEach(cleanup);

    const withHighlight = (highlight: unknown) => {
      const data: any[] = makeAreaData();
      data[2] = { ...data[2], [HIGHLIGHT_DOT]: highlight };
      return data;
    };

    test.each([
      ['GOOD', GOOD],
      ['BAD', BAD],
      ['INSIGHTFUL', INSIGHTFUL],
    ])('%s draws one ring and one halo around the marked point', (_name, highlight) => {
      const { container } = renderArea({ data: withHighlight(highlight), showDots: false });

      expect(rings(container)).toHaveLength(1);
      expect(halos(container)).toHaveLength(1);
    });

    test('each class resolves to its own colour reference', () => {
      const colourOf = (highlight: unknown) => {
        cleanup();
        const { container } = renderArea({ data: withHighlight(highlight), showDots: false });
        return halos(container)[0]?.getAttribute('color');
      };

      expect(colourOf(GOOD)).toContain('chart-data-success');
      expect(colourOf(BAD)).toContain('chart-data-critical');
      // INSIGHTFUL is the only class that points at a gradient rather than a flat token.
      expect(colourOf(INSIGHTFUL)).toMatch(/^url\(#dotGradient_/);
    });

    test('an unmarked dataset draws no highlight decorations', () => {
      const { container } = renderArea({ showDots: true });

      expect(rings(container)).toHaveLength(0);
      expect(halos(container)).toHaveLength(0);
    });
  });

  describe('DATA_TYPE equivalence classes', () => {
    beforeEach(cleanup);

    const withTail = (marker: symbol) => {
      const base = makeAreaData();
      const last = base[base.length - 1];
      return [
        ...base,
        { ...last, [DATA_TYPE]: marker },
        { time: new Date(2024, 1, 5), line: 9, [DATA_TYPE]: marker },
      ] as any[];
    };

    test.each([
      ['FORECAST', FORECAST],
      ['POTENTIAL', POTENTIAL],
    ])('%s data adds a second drawn segment', (_name, marker) => {
      const { container } = renderArea({ data: withTail(marker) });

      expect(drawnAreaPaths(container)).toHaveLength(2);
    });

    test('the forecast segment is dashed and masked', () => {
      const { container } = renderArea({ data: withTail(FORECAST) });
      const dashed = container.querySelectorAll('path[stroke-dasharray="4 4"]');
      const masked = drawnAreaPaths(container).filter((path) =>
        path.getAttribute('mask')?.includes('forecast'),
      );

      expect(dashed.length).toBeGreaterThan(0);
      expect(masked).toHaveLength(1);
    });

    test('marked points are excluded from the main segment', () => {
      const plain = renderArea().container;
      const plainVertices = vertices(mainAreaPaths(plain)[0]);
      cleanup();

      const marked: any[] = makeAreaData();
      marked[2] = { ...marked[2], [DATA_TYPE]: FORECAST };
      const { container } = renderArea({ data: marked });

      expect(vertices(mainAreaPaths(container)[0])).toBe(plainVertices - 2);
    });
  });

  describe('interpolateValue gaps', () => {
    beforeEach(cleanup);

    /** A gap in the middle of `line2`, with real values on both sides to bridge between. */
    const withGap = () => {
      const data: any[] = makeAreaData().map((point) => ({ ...point, line2: point.line + 1 }));
      data[2] = { ...data[2], line2: interpolateValue };
      return data;
    };

    test('a gap does not break the unstacked series', () => {
      const { container } = renderArea({ data: withGap(), stacked: false, showDots: true });

      mainAreaPaths(container).forEach((path) => {
        expect(path.getAttribute('d') ?? '').not.toContain('NaN');
      });
      expect(mainAreaPaths(container).length).toBeGreaterThan(0);
    });

    test('the interpolated point gets no dot of its own', () => {
      const plain = renderArea({
        data: makeAreaData().map((point) => ({ ...point, line2: point.line + 1 })),
        stacked: false,
        showDots: true,
      }).container;
      const plainDots = areaDots(plain).length;
      cleanup();

      const { container } = renderArea({ data: withGap(), stacked: false, showDots: true });

      expect(areaDots(container)).toHaveLength(plainDots - 1);
    });

    test.fails('a gap does not break the stacked series', () => {
      expect(() => renderArea({ data: withGap(), stacked: true })).not.toThrow();
    });
  });

  describe('boundary values', () => {
    beforeEach(cleanup);

    test.fails('renders an empty dataset without throwing', () => {
      expect(() => renderArea({ data: [] })).not.toThrow();
    });

    test.each([1, 2])('renders a %i-point dataset without producing NaN geometry', (count) => {
      const { container } = renderArea({ data: makeAreaData(count), showDots: true });
      const paths = areaPaths(container);

      // Guard: an empty selection would make the loop below assert nothing at all.
      expect(paths.length).toBeGreaterThan(0);
      paths.forEach((path) => {
        expect(path.getAttribute('d') ?? '').not.toContain('NaN');
      });
    });

    test('a one-point forecast run produces no NaN in the segment geometry', () => {
      const data: any[] = [
        ...makeAreaData(),
        { time: new Date(2024, 1, 5), line: 9, [DATA_TYPE]: FORECAST },
      ];

      const { container } = renderArea({ data });
      const paths = areaPaths(container);

      // Guard: an empty selection would make the loop below assert nothing at all.
      expect(paths.length).toBeGreaterThan(0);
      paths.forEach((path) => {
        expect(path.getAttribute('d') ?? '').not.toContain('NaN');
      });
    });

    test('a dataset marked FORECAST end to end leaves the main segment empty', () => {
      const data = makeAreaData().map((point) => ({ ...point, [DATA_TYPE]: FORECAST }));

      const { container } = renderArea({ data });

      expect(drawnAreaPaths(container)).toHaveLength(1);
    });
  });

  describe('stacked interaction', () => {
    beforeEach(cleanup);

    test('Chart.Area is stacked by default', () => {
      const { container } = renderArea();

      expect(queryAllByAttribute('data-ui-name', container, 'StackedArea').length).toBeGreaterThan(0);
    });

    test('stacked={false} is deprecated but still switches the rendering', () => {
      const { container } = renderArea({ stacked: false });

      expect(queryAllByAttribute('data-ui-name', container, 'StackedArea')).toHaveLength(0);
    });

    test('marking a point FORECAST does not move the stack baseline of the other series', () => {
      const base = [
        { time: new Date(2024, 0, 1), a: 1, b: 2 },
        { time: new Date(2024, 0, 6), a: 2, b: 2 },
        { time: new Date(2024, 0, 11), a: 3, b: 2 },
        { time: new Date(2024, 0, 16), a: 4, b: 2 },
      ];
      const plain = render(
        <Chart.Area groupKey='time' data={base} aria-label='Area chart' {...PLOT} />,
      ).container;
      const plainPaths = mainAreaPaths(plain).length;
      cleanup();

      const marked: any[] = [...base];
      marked[2] = { ...marked[2], [DATA_TYPE]: FORECAST };
      const { container } = render(
        <Chart.Area groupKey='time' data={marked} aria-label='Area chart' {...PLOT} />,
      );

      expect(mainAreaPaths(container)).toHaveLength(plainPaths);
    });
  });
});

const barHighlights = (container: HTMLElement) => container.querySelectorAll('path[mask$="-fade-mask)"]');

const renderBar = (data: Record<PropertyKey, unknown>[]) =>
  render(<Chart.Bar groupKey='category' data={data} aria-label='Bar chart' {...PLOT} />);

describe('Chart.Bar', () => {
  describe('HIGHLIGHT_DOT equivalence classes', () => {
    beforeEach(cleanup);

    test('each class resolves to its own colour reference', () => {
      const { container } = renderBar([
        { category: 'Category 0', bar: 5, [HIGHLIGHT_DOT]: GOOD },
        { category: 'Category 1', bar: 5, [HIGHLIGHT_DOT]: BAD },
        { category: 'Category 2', bar: 5, [HIGHLIGHT_DOT]: INSIGHTFUL },
      ]);
      const fills = Array.from(barHighlights(container), (highlight) => highlight.getAttribute('fill') ?? '');

      expect(fills).toHaveLength(3);
      expect(fills[0]).toContain('chart-data-success');
      expect(fills[1]).toContain('chart-data-critical');
      // INSIGHTFUL is the only class that points at a gradient rather than a flat token.
      const gradientId = fills[2].match(/^url\(#(.+-potential-gradient)\)$/)?.[1];
      expect(gradientId).toBeDefined();
      expect(container.querySelector(`[id="${gradientId}"]`)).not.toBeNull();
    });

    test('a zero value draws neither the bar nor its highlight', () => {
      const { container } = renderBar([
        { category: 'Category 0', bar: 5, [HIGHLIGHT_DOT]: GOOD },
        { category: 'Category 1', bar: 0, [HIGHLIGHT_DOT]: GOOD },
        { category: 'Category 2', bar: 3, [HIGHLIGHT_DOT]: GOOD },
      ]);

      expect(queryAllByAttribute('data-ui-name', container, 'GroupBar.Bar')).toHaveLength(2);
      expect(barHighlights(container)).toHaveLength(2);
    });
  });
});

const scoreBarRow = (container: HTMLElement, category: string) =>
  Array.from(container.querySelectorAll('li')).find((row) => row.textContent?.startsWith(category));

const renderScoreBar = (data: { category: string; value: number }[]) =>
  render(<Chart.ScoreBar data={data} duration={0} aria-label='ScoreBar chart' />);

describe('Chart.ScoreBar', () => {
  describe('percent boundary values', () => {
    beforeEach(cleanup);

    test.each([
      [4, '0%'],
      [5, '1%'],
    ])('a value of %i out of 1000 shows %s', (value, percent) => {
      const { container } = renderScoreBar([
        { category: 'Small', value },
        { category: 'Rest', value: 1000 - value },
      ]);

      expect(scoreBarRow(container, 'Small')?.textContent).toContain(percent);
    });

    test('the background fills the rest of the row', () => {
      const { container } = renderScoreBar([
        { category: 'Small', value: 5 },
        { category: 'Rest', value: 995 },
      ]);
      const background = scoreBarRow(container, 'Small')?.querySelector('[aria-hidden] > :last-child');

      expect(background?.getAttribute('style')).toContain('width: 99%');
    });
  });

  test('an empty dataset renders an empty list', () => {
    const { container } = renderScoreBar([]);

    expect(container.querySelector('ul')).not.toBeNull();
    expect(container.querySelectorAll('li')).toHaveLength(0);
  });
});

describe('calculateBubbleDomain', () => {
  const shift = (key: 'x' | 'y', delta: number) =>
    ChartOptions.bubble.data.map((item) => ({ ...item, [key]: item[key] + delta }));

  const datasets = {
    'basic data': ChartOptions.bubble.data,
    'y shifted by +100': shift('y', 100),
    'y shifted by -50': shift('y', -50),
    'x shifted by +100': shift('x', 100),
  };
  // Ranges as Chart.Bubble builds them for a 500x200 plot: X grows to the right, Y grows upwards.
  const ranges = { x: [30, 492], y: [170, 8] } as const;

  for (const [name, data] of Object.entries(datasets)) {
    for (const key of ['x', 'y'] as const) {
      test(`should fit every bubble on the ${key} axis without an empty band for ${name}`, () => {
        const range: [number, number] = [...ranges[key]];
        const domain = calculateBubbleDomain(data, key, range);
        const scale = scaleLinear().domain(domain).range(range);
        const radius = getBubbleChartValueScale(data, 'value');
        const [low, high] = [Math.min(...range), Math.max(...range)];

        for (const item of data) {
          const center = scale(item[key]);
          const r = radius(item.value);
          expect(center - r).toBeGreaterThanOrEqual(low - 1);
          expect(center + r).toBeLessThanOrEqual(high + 1);
        }

        const values = data.map((item) => item[key]);
        const [min, max] = [Math.min(...values), Math.max(...values)];
        const span = max - min;
        expect(domain[0]).toBeGreaterThanOrEqual(min - span);
        expect(domain[1]).toBeLessThanOrEqual(max + span);
      });
    }
  }
});

describe('Chart.Bubble', () => {
  beforeEach(cleanup);

  test.concurrent('should call onClickBubble and return correct data index', () => {
    const onClickHandler = vi.fn();

    const { container } = render(
      <Chart.Bubble onClickBubble={onClickHandler} data={ChartOptions.bubble.data} plotWidth={width} plotHeight={height} aria-label='Bubble chart' />,
    );

    const bubbles = queryAllByAttribute('data-ui-name', container, 'Bubble.Circle');
    expect(bubbles.length).toBeGreaterThan(0);

    const bubblesCords = bubbles.map((bubble) => ({
      x: parseFloat(bubble.getAttribute('cx') || '0'),
      y: parseFloat(bubble.getAttribute('cy') || '0'),
    }));

    // Bubbles are drawn sorted by value, so the expected index is looked up by the bubble's label.
    const dataIndexOf = (bubble: Element) => {
      const texts = Array.from(bubble.parentElement?.querySelectorAll('text') ?? [], (text) => text.textContent);
      return ChartOptions.bubble.data.findIndex((item) => texts.includes(item.label));
    };

    const firstCallIndex = 0;
    const secondCallIndex = bubbles.length - 1;

    // Keep fireEvent: chart index resolution depends on explicit SVG coordinates.
    [firstCallIndex, secondCallIndex].forEach((index) => {
      fireEvent.click(bubbles[index], {
        clientX: bubblesCords[index].x,
        clientY: bubblesCords[index].y,
      });
    });

    expect(onClickHandler).toHaveBeenCalledTimes(2);
    expect(onClickHandler.mock.calls[0][0]).toBe(dataIndexOf(bubbles[firstCallIndex]));
    expect(onClickHandler.mock.calls[1][0]).toBe(dataIndexOf(bubbles[secondCallIndex]));
  });

  test.concurrent('should not throw if onClickBubble is not provided', () => {
    const { container } = render(
      <Chart.Bubble data={ChartOptions.bubble.data} plotWidth={width} plotHeight={height} aria-label='Bubble chart' />,
    );

    const bubbles = queryAllByAttribute('data-ui-name', container, 'Bubble.Circle');
    expect(bubbles.length).toBeGreaterThan(0);

    // Keep fireEvent: userEvent triggers OutsideClick internals for this SVG target in jsdom.
    expect(() => fireEvent.click(bubbles[0])).not.toThrow();
  });
});

describe('Chart.Donut', () => {
  beforeEach(cleanup);

  test.concurrent('should call onClickPie and return correct data key', async () => {
    const onClickHandler = vi.fn();

    const { container } = render(
      <Chart.Donut onClickPie={onClickHandler} plotWidth={width} plotHeight={height} data={ChartOptions.donut.data} aria-label='Donut chart' />,
    );

    const pies = queryAllByAttribute('data-ui-name', container, 'Donut.Pie');

    expect(pies.length).toBe(Object.keys(ChartOptions.donut.data).length);

    await userEvent.click(pies[0]);
    await userEvent.click(pies[pies.length - 1]);

    expect(onClickHandler).toBeCalledTimes(2);
    expect(onClickHandler.mock.calls[0][0]).toBe('a');
    expect(onClickHandler.mock.calls[1][0]).toBe('c');
  });

  test.concurrent('should not throw if onClickPie is not provided', async () => {
    const { container } = render(
      <Chart.Donut plotWidth={width} plotHeight={height} data={ChartOptions.donut.data} aria-label='Donut chart' />,
    );

    const pies = queryAllByAttribute('data-ui-name', container, 'Donut.Pie');
    expect(pies.length).toBeGreaterThan(0);

    await userEvent.click(pies[0]);
  });
});

const DONUT_THICKNESS = 12;
const DONUT_CORNER_RADIUS = 2;

const getPieGeometry = (pie: Element) => {
  const d = pie.getAttribute('d') ?? '';
  // Skip the small arcs of the rounded corners, keep only the ring arcs
  const radii = [...new Set([...d.matchAll(/A([\d.]+),/g)].map((match) => Number(match[1])))]
    .filter((radius) => radius > DONUT_CORNER_RADIUS);
  const outerRadius = Math.max(...radii);
  const innerRadius = radii.length > 1 ? Math.min(...radii) : 0;

  return { outerRadius, innerRadius, thickness: outerRadius - innerRadius };
};

const renderDonut = (
  donutProps: Record<string, unknown> = {},
  [plotWidth, plotHeight]: [number, number] = [300, 300],
) => {
  const { container } = render(
    <Plot width={plotWidth} height={plotHeight} data={ChartOptions.donut.data}>
      <Donut {...donutProps}>
        <Donut.Pie dataKey='a' name='Pie 1' />
        <Donut.Pie dataKey='b' name='Pie 2' />
        <Donut.Pie dataKey='c' name='Pie 3' />
      </Donut>
    </Plot>,
  );

  return queryAllByAttribute('data-ui-name', container, 'Donut.Pie').map(getPieGeometry);
};

describe('Donut geometry', () => {
  beforeEach(cleanup);

  test.concurrent('should render a 12px thick ring by default', async () => {
    const [pie] = renderDonut();

    // outerRadius = 300 / 2 = 150
    expect(pie.outerRadius).toBe(150);
    expect(pie.innerRadius).toBe(150 - DONUT_THICKNESS);
    expect(pie.thickness).toBe(DONUT_THICKNESS);
  });

  test.concurrent('should keep the 12px thickness regardless of the plot size', async () => {
    const sizes: [number, number][] = [
      [300, 300],
      [120, 120],
      [60, 60],
      [40, 40],
    ];

    for (const size of sizes) {
      const [pie] = renderDonut({}, size);

      expect(pie.thickness, `plot ${size[0]}x${size[1]}`).toBe(DONUT_THICKNESS);
    }
  });

  test.concurrent('should keep the 12px thickness for a semi donut', async () => {
    const [pie] = renderDonut({ halfsize: true }, [300, 150]);

    expect(pie.thickness).toBe(DONUT_THICKNESS);
  });

  test.concurrent('should let an explicit innerRadius override the default', async () => {
    const [pie] = renderDonut({ innerRadius: 50 });

    expect(pie.innerRadius).toBe(50);
    expect(pie.outerRadius).toBe(150);
  });

  test.concurrent('should render a full pie when innerRadius is explicitly 0', async () => {
    const [pie] = renderDonut({ innerRadius: 0 });

    expect(pie.innerRadius).toBe(0);
    expect(pie.thickness).toBe(150);
  });

  test.concurrent('should clamp the inner radius to 0 instead of going negative', async () => {
    // outerRadius = 20 / 2 = 10 < DONUT_THICKNESS
    const [pie] = renderDonut({}, [20, 20]);

    expect(pie.outerRadius).toBe(10);
    expect(pie.innerRadius).toBe(0);
  });

  test('should not change pie geometry on hover', async () => {
    const { container } = render(
      <Plot width={300} height={300} data={ChartOptions.donut.data}>
        <Donut duration={0}>
          <Donut.Pie dataKey='a' name='Pie 1' />
          <Donut.Pie dataKey='b' name='Pie 2' />
        </Donut>
      </Plot>,
    );
    const pies = queryAllByAttribute('data-ui-name', container, 'Donut.Pie');
    const before = pies.map(getPieGeometry);

    await userEvent.hover(pies[0]);

    expect(pies.map(getPieGeometry)).toEqual(before);
    expect(before[0].thickness).toBe(DONUT_THICKNESS);
  });
});

const SCORE_DONUT_PLOT = { plotWidth: 300, plotHeight: 300, duration: 0 } as const;

const renderScoreDonut = (props: Record<string, unknown> = {}) =>
  render(
    <Chart.ScoreDonut data={{ value: 40 }} aria-label='Score donut chart' {...SCORE_DONUT_PLOT} {...props} />,
  );

const scoreDonutPies = (container: HTMLElement) => queryAllByAttribute('data-ui-name', container, 'Donut.Pie');

/** Angle (in degrees, clockwise from 12 o'clock) of the first point of a pie path. */
const pieStartDegrees = (pie: Element) => {
  const start = (pie.getAttribute('d') ?? '').match(/^M([-\d.e]+),([-\d.e]+)/);

  if (!start) return Number.NaN;

  return ((Math.atan2(Number(start[1]), -Number(start[2])) * 180) / Math.PI + 360) % 360;
};

/**
 * Angle (in degrees) swept by the pie at `index`, measured from its start to the start of the next pie.
 * Rounded corners and the pad angle shift every pie start equally, so they cancel out.
 */
const pieSweepDegrees = (container: HTMLElement, index: number) => {
  const pies = scoreDonutPies(container);
  let sweep = pieStartDegrees(pies[(index + 1) % pies.length]) - pieStartDegrees(pies[index]);

  if (sweep <= 0) sweep += 360;

  return sweep;
};

describe('Chart.ScoreDonut', () => {
  beforeEach(cleanup);

  describe('data.value equivalence classes', () => {
    test('should split a valid value into value and other pies', async () => {
      const { container } = renderScoreDonut({ data: { value: 40 } });
      const [valuePie, otherPie] = scoreDonutPies(container);

      expect(scoreDonutPies(container)).toHaveLength(2);
      expect(pieSweepDegrees(container, 0)).toBeCloseTo(144, 0);
      expect(pieSweepDegrees(container, 1)).toBeCloseTo(216, 0);
      expect(otherPie.getAttribute('mask')).toMatch(/^url\(#.+-mask\)$/);
      expect(valuePie.getAttribute('mask')).toBeNull();
    });

    test('should keep a fractional value proportional', async () => {
      const { container } = renderScoreDonut({ data: { value: 33.33 } });

      expect(pieSweepDegrees(container, 0)).toBeCloseTo(120, 0);
    });

    test('should ignore extra keys in data', async () => {
      const { container, getAllByText } = renderScoreDonut({ data: { value: 40, test: 60 }, showLegend: true });

      expect(scoreDonutPies(container)).toHaveLength(2);
      expect(getAllByText('value')).toHaveLength(1);
      expect(container.textContent).not.toContain('test');
    });
  });

  describe('data.value boundary values', () => {
    test('should render only the other pie for value 0', async () => {
      const { container, getByText } = renderScoreDonut({ data: { value: 0 }, showLegend: true });
      const pies = scoreDonutPies(container);

      expect(pies).toHaveLength(1);
      expect(pies[0].getAttribute('mask')).not.toBeNull();
      expect(getByText('0.00%')).toBeTruthy();
    });

    test('should render only the value pie for value 100', async () => {
      const { container } = renderScoreDonut({ data: { value: 100 } });
      const pies = scoreDonutPies(container);

      expect(pies).toHaveLength(1);
      expect(pies[0].getAttribute('mask')).toBeNull();
    });

    test('should split value 50 into two equal halves', async () => {
      const { container } = renderScoreDonut({ data: { value: 50 } });

      expect(pieSweepDegrees(container, 0)).toBeCloseTo(180, 0);
      expect(pieSweepDegrees(container, 1)).toBeCloseTo(180, 0);
    });

    test.each([0.01, 0.99, 1, 1.01])(
      'should keep a tiny value %s visible as about a 1%% slice',
      async (value) => {
        const { container } = renderScoreDonut({ data: { value } });

        // Donut enlarges a slice below 1% of the total to 1% of it, i.e. ~0.99% of the new total.
        expect(scoreDonutPies(container)).toHaveLength(2);
        expect(pieSweepDegrees(container, 0)).toBeGreaterThan(3.5);
      },
    );

    test.each([99, 99.99])('should keep a tiny other slice visible for value %s', async (value) => {
      const { container } = renderScoreDonut({ data: { value } });

      expect(scoreDonutPies(container)).toHaveLength(2);
      expect(pieSweepDegrees(container, 1)).toBeGreaterThan(3.5);
    });
  });

  describe('innerRadius boundary values', () => {
    test('should render a 12px ring by default', async () => {
      const { container } = renderScoreDonut();
      const [pie] = scoreDonutPies(container);

      expect(getPieGeometry(pie).thickness).toBe(DONUT_THICKNESS);
    });

    test('should render a full pie for innerRadius 0', async () => {
      const { container } = renderScoreDonut({ innerRadius: 0 });
      const [pie] = scoreDonutPies(container);

      expect(getPieGeometry(pie).innerRadius).toBe(0);
    });

    test('should render a 1px ring for innerRadius = outerRadius - 1', async () => {
      const { container } = renderScoreDonut({ innerRadius: 149 });
      const [pie] = scoreDonutPies(container);

      expect(getPieGeometry(pie).thickness).toBe(1);
    });

    test('should not crash for innerRadius >= outerRadius', async () => {
      expect(() => renderScoreDonut({ innerRadius: 200 })).not.toThrow();
    });
  });

  describe('legend visibility (decision table)', () => {
    test.each([
      ['undefined', undefined, false],
      ['true', true, true],
      ['false', false, false],
    ])('showLegend %s', async (_, showLegend, expectedVisible) => {
      const { queryByLabelText, container } = renderScoreDonut(
        showLegend === undefined ? {} : { showLegend },
      );

      expect(Boolean(queryByLabelText('Chart legend'))).toBe(expectedVisible);
      expect(scoreDonutPies(container)).toHaveLength(2);
    });
  });

  describe('legend item content (decision table)', () => {
    const renderWithLegend = (legendMapValue?: Record<string, unknown>) =>
      renderScoreDonut({
        showLegend: true,
        legendProps: { legendType: 'Table', ...(legendMapValue ? { legendMap: { value: legendMapValue } } : {}) },
      });

    test('should compute percent and value columns without legendMap', async () => {
      const { getByText } = renderWithLegend();

      expect(getByText('value')).toBeTruthy();
      expect(getByText('40.00%')).toBeTruthy();
      expect(getByText('40')).toBeTruthy();
    });

    test('should use a custom label and keep the computed columns', async () => {
      const { getByText, queryByText } = renderWithLegend({ label: 'SEO score' });

      expect(getByText('SEO score')).toBeTruthy();
      expect(queryByText('value')).toBeNull();
      expect(getByText('40.00%')).toBeTruthy();
    });

    test('should render count after the label', async () => {
      const { getByText } = renderWithLegend({ count: 12 });

      expect(getByText('(12)')).toBeTruthy();
    });

    test('should prefer additionalInfo over count', async () => {
      const { getByText, queryByText } = renderWithLegend({ additionalInfo: 'of 100', count: 12 });

      expect(getByText('of 100')).toBeTruthy();
      expect(queryByText('(12)')).toBeNull();
    });

    test('should render given rows instead of computed columns', async () => {
      const { getByText, queryByText } = renderWithLegend({ rows: [<span key='r'>custom row</span>] });

      expect(getByText('custom row')).toBeTruthy();
      expect(queryByText('40.00%')).toBeNull();
    });

    test('should render given columns instead of computed columns', async () => {
      const { getByText, queryByText } = renderWithLegend({ columns: [<span key='c'>custom column</span>] });

      expect(getByText('custom column')).toBeTruthy();
      expect(queryByText('40.00%')).toBeNull();
    });

    test.each([['rows'], ['columns']])('should accept an empty %s array', async (key) => {
      expect(() => renderWithLegend({ [key]: [] })).not.toThrow();
    });

    test('should keep the value pie hidden with defaultChecked false and the default Circle legend', async () => {
      const { container } = renderWithLegend({ defaultChecked: false });
      const masked = scoreDonutPies(container).filter((pie) => pie.getAttribute('mask'));

      expect(scoreDonutPies(container)).toHaveLength(masked.length);
    });
  });

  describe('state transitions', () => {
    test('should update pies when value changes 40 -> 80 -> 0 -> 40', async () => {
      const { container, rerender } = renderScoreDonut({ data: { value: 40 } });

      const rerenderWith = (value: number) =>
        rerender(<Chart.ScoreDonut data={{ value }} aria-label='Score donut chart' {...SCORE_DONUT_PLOT} />);

      rerenderWith(80);
      expect(pieSweepDegrees(container, 0)).toBeCloseTo(288, 0);

      rerenderWith(0);
      expect(scoreDonutPies(container)).toHaveLength(1);

      rerenderWith(40);
      expect(scoreDonutPies(container)).toHaveLength(2);
      expect(pieSweepDegrees(container, 0)).toBeCloseTo(144, 0);
    });

    test('should render a non-toggleable Circle legend by default', async () => {
      const { queryByRole, getByText } = renderScoreDonut({ showLegend: true });

      expect(getByText('value')).toBeTruthy();
      expect(queryByRole('checkbox')).toBeNull();
    });
  });

  describe('error guessing', () => {
    test('should call onClickPie with value and other keys', async () => {
      const onClickPie = vi.fn();
      const { container } = renderScoreDonut({ onClickPie });
      const [valuePie, otherPie] = scoreDonutPies(container);

      await userEvent.click(valuePie);
      await userEvent.click(otherPie);

      expect(onClickPie.mock.calls.map(([key]) => key)).toEqual(['value', 'other']);
    });

    test('should give two charts on one page unique mask ids', async () => {
      const { container } = render(
        <>
          <Chart.ScoreDonut data={{ value: 40 }} aria-label='First' {...SCORE_DONUT_PLOT} />
          <Chart.ScoreDonut data={{ value: 60 }} aria-label='Second' {...SCORE_DONUT_PLOT} />
        </>,
      );
      const maskIds = [...container.querySelectorAll('mask')].map((mask) => mask.id);
      const references = scoreDonutPies(container)
        .map((pie) => pie.getAttribute('mask'))
        .filter(Boolean);

      expect(maskIds).toHaveLength(2);
      expect(new Set(maskIds).size).toBe(2);
      references.forEach((reference, index) => expect(reference).toBe(`url(#${maskIds[index]})`));
    });

    test('should render innerLabel inside the donut', async () => {
      const { container } = renderScoreDonut({ innerLabel: ['40%', 'Description'] });

      expect(queryByAttribute('data-ui-name', container, 'Donut.Label')?.textContent).toBe('40%Description');
    });
  });

  describe('accessibility', () => {
    test('should put role group on the root and aria-label on the plot', async () => {
      const { container } = renderScoreDonut();

      expect(container.querySelector('[role="group"]')).not.toBeNull();
      expect(container.querySelector('svg[aria-label="Score donut chart"]')).not.toBeNull();
    });

    test('should hide pies from assistive technologies', async () => {
      const { container } = renderScoreDonut();

      scoreDonutPies(container).forEach((pie) => expect(pie.closest('[aria-hidden]')).not.toBeNull());
    });
  });
});

describe('Chart.Line', () => {
  beforeEach(cleanup);

  test.concurrent('should call onClickLine and return correct data index', () => {
    const onClickHandler = vi.fn();

    const { container } = render(
      <Chart.Line
        data={ChartOptions.line.data}
        plotWidth={width}
        plotHeight={height}
        groupKey='x'
        xTicksCount={ChartOptions.line.data.length / 2}
        aria-label='Line chart'
        onClickLine={onClickHandler}
        showDots
      />,
    );

    const dots = queryAllByAttribute('data-ui-name', container, 'Line.Dots');
    expect(dots.length).toBe(ChartOptions.line.data.length);

    const dotsCoords = dots.map((dot) => ({
      x: parseFloat(dot.getAttribute('cx') || '0'),
      y: parseFloat(dot.getAttribute('cy') || '0'),
    }));

    const firstCallIndex = 0;
    const secondCallIndex = dots.length - 1;

    // Keep fireEvent: chart index resolution depends on explicit SVG coordinates.
    [firstCallIndex, secondCallIndex].forEach((index) => {
      fireEvent.click(dots[index], {
        clientX: dotsCoords[index].x,
        clientY: dotsCoords[index].y,
      });
    });

    expect(onClickHandler).toHaveBeenCalledTimes(2);
    expect(onClickHandler.mock.calls[0][0]).toBe(firstCallIndex);
    expect(onClickHandler.mock.calls[1][0]).toBe(secondCallIndex);
  });

  test.concurrent('should not throw if onClickLine is not provided', async () => {
    const { container } = render(
      <Chart.Line
        data={ChartOptions.line.data}
        plotWidth={width}
        plotHeight={height}
        groupKey='x'
        xTicksCount={ChartOptions.line.data.length / 2}
        aria-label='Line chart'
        showDots
      />,
    );

    const dots = queryAllByAttribute('data-ui-name', container, 'Line.Dots');
    expect(dots.length).toBeGreaterThan(0);

    await userEvent.click(dots[0]);
  });

  describe('axis titles', () => {
    const renderTitles = (props: Record<string, unknown>) => {
      const { container } = render(
        <Chart.Line
          data={ChartOptions.line.data}
          plotWidth={width}
          plotHeight={height}
          groupKey='x'
          aria-label='Line chart'
          {...props}
        />,
      );

      expect(queryByAttribute('data-ui-name', container, 'Plot')).not.toBeNull();

      return queryAllByAttribute('data-ui-name', container, 'Axis.Title').map((title) => title.textContent);
    };

    test.each([
      { name: 'no title props', props: {}, expected: [] },
      { name: 'empty strings', props: { xAxisTitle: '', yAxisTitle: '' }, expected: [] },
      { name: 'only a position', props: { yAxisTitlePosition: 'both' }, expected: [] },
      { name: 'only xAxisTitle', props: { xAxisTitle: 'Days' }, expected: ['Days'] },
      { name: 'only yAxisTitle', props: { yAxisTitle: 'Visits' }, expected: ['Visits'] },
      {
        name: 'both titles, Y on both sides',
        props: { xAxisTitle: 'Days', yAxisTitle: 'Visits', yAxisTitlePosition: 'both' },
        expected: ['Days', 'Visits', 'Visits'],
      },
    ])('renders the expected titles with $name', ({ props, expected }) => {
      expect(renderTitles(props)).toEqual(expected);
    });

    describe('plot size', () => {
      const CHART = { width: 500, height: 300 };
      const TITLE = { width: 20, height: 30 };

      beforeEach(() => {
        vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(CHART.width);
        vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(CHART.height);
        vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
          const isTitle = this.getAttribute('data-ui-name') === 'Axis.Title';
          return new DOMRect(0, 0, isTitle ? TITLE.width : 0, isTitle ? TITLE.height : 0);
        });
      });

      afterEach(() => {
        vi.restoreAllMocks();
      });

      test.sequential('is recalculated when the titles of a rendered chart change', async () => {
        const chart = (props: Record<string, unknown> = {}) => (
          <Chart.Line data={ChartOptions.line.data} groupKey='x' showLegend={false} aria-label='Line chart' {...props} />
        );
        const { container, rerender } = render(chart());

        const expectPlotSize = (width: number, height: number) =>
          waitFor(() => {
            const plot = queryByAttribute('data-ui-name', container, 'Plot');
            expect([plot?.getAttribute('width'), plot?.getAttribute('height')]).toEqual([String(width), String(height)]);
          });

        rerender(chart({ xAxisTitle: 'Days', yAxisTitle: 'Visits' }));
        await expectPlotSize(CHART.width - TITLE.width, CHART.height - TITLE.height);

        rerender(chart({ xAxisTitle: 'Days', yAxisTitle: 'Visits', yAxisTitlePosition: 'both' }));
        await expectPlotSize(CHART.width - TITLE.width * 2, CHART.height - TITLE.height);

        rerender(chart({ xAxisTitle: 'Days', yAxisTitle: 'Visits', yAxisTitlePosition: 'right' }));
        await expectPlotSize(CHART.width - TITLE.width, CHART.height - TITLE.height);

        rerender(chart());
        await expectPlotSize(CHART.width, CHART.height);
      });
    });
  });
});

describe('Chart.Radar', () => {
  beforeEach(cleanup);

  test.concurrent('should call onClickRadar and return correct data index', () => {
    const onClickHandler = vi.fn();

    const { container } = render(
      <Chart.Radar
        data={ChartOptions.radar.data}
        groupKey='categories'
        plotWidth={width}
        plotHeight={height}
        aria-label='Radar chart'
        onClickRadar={onClickHandler}
      />,
    );

    const radar = queryByAttribute('data-ui-name', container, 'Radar');
    expect(radar).toBeTruthy();

    // Keep fireEvent: radar segment selection depends on explicit SVG coordinates.
    fireEvent.click(radar!, { clientX: 250, clientY: 125 });
    fireEvent.click(radar!, { clientX: 375, clientY: 200 });

    expect(onClickHandler).toBeCalledTimes(2);
    expect(onClickHandler.mock.calls[0][0]).toBe(0);
    expect(onClickHandler.mock.calls[1][0]).toBe(1);
  });

  test.concurrent('should not throw if onClickRadar is not provided', () => {
    const { container } = render(
      <Chart.Radar
        data={ChartOptions.radar.data}
        groupKey='categories'
        plotWidth={width}
        plotHeight={height}
        aria-label='Radar chart'
      />,
    );

    const radar = queryByAttribute('data-ui-name', container, 'Radar');
    expect(radar).toBeTruthy();

    // Keep fireEvent: radar segment selection depends on explicit SVG coordinates.
    expect(() => fireEvent.click(radar!, { clientX: 250, clientY: 125 })).not.toThrow();
  });
});

describe('Chart.ScatterPlot', () => {
  beforeEach(cleanup);

  test.concurrent('should call onClickScatterItem and return correct data index', () => {
    const onClickHandler = vi.fn();

    const { container } = render(
      <Chart.ScatterPlot
        data={ChartOptions.scatterPlot.data}
        plotWidth={width}
        plotHeight={height}
        groupKey='x'
        aria-label='ScatterPlot chart'
        onClickScatterItem={onClickHandler}
      />,
    );

    const scatterItems = queryAllByAttribute('data-ui-name', container, 'ScatterPlot');
    expect(scatterItems.length).toBe(ChartOptions.scatterPlot.data.length);

    const scatterItemsCoords = scatterItems.map((si) => ({
      x: parseFloat(si.getAttribute('cx') || '0'),
      y: parseFloat(si.getAttribute('cy') || '0'),
    }));

    const firstCallIndex = 0;
    const secondCallIndex = scatterItems.length - 1;

    // Keep fireEvent: chart index resolution depends on explicit SVG coordinates.
    [firstCallIndex, secondCallIndex].forEach((index) => {
      fireEvent.click(scatterItems[index], {
        clientX: scatterItemsCoords[index].x,
        clientY: scatterItemsCoords[index].y,
      });
    });

    expect(onClickHandler).toHaveBeenCalledTimes(2);
    expect(onClickHandler.mock.calls[0][0]).toBe(firstCallIndex);
    expect(onClickHandler.mock.calls[1][0]).toBe(secondCallIndex);
  });

  test.concurrent('should not throw if onClickScatterItem is not provided', () => {
    const { container } = render(
      <Chart.ScatterPlot
        data={ChartOptions.scatterPlot.data}
        plotWidth={width}
        plotHeight={height}
        groupKey='x'
        aria-label='ScatterPlot chart'
      />,
    );

    const scatterItems = queryAllByAttribute('data-ui-name', container, 'ScatterPlot');
    expect(scatterItems.length).toBe(ChartOptions.scatterPlot.data.length);

    // Keep fireEvent: userEvent triggers OutsideClick internals for this SVG target in jsdom.
    expect(() => fireEvent.click(scatterItems[0])).not.toThrow();
  });
});

describe('Chart.Venn', () => {
  beforeEach(cleanup);

  test.concurrent('should call onClickVennItem and return correct data key', () => {
    const onClickHandler = vi.fn();

    const { container } = render(
      <Chart.Venn
        data={ChartOptions.venn.data}
        plotWidth={width}
        plotHeight={height}
        legendProps={{
          legendMap: ChartOptions.venn.legendMap,
        }}
        aria-label='Venn chart'
        onClickVennItem={onClickHandler}
      />,
    );

    const circles = queryAllByAttribute('data-ui-name', container, 'Venn.Circle');
    expect(circles.length).toBe(Object.keys(ChartOptions.venn.legendMap).length);

    const circlesCoords = circles.map((circle) => ({
      x: parseFloat(circle.getAttribute('cx') || '0'),
      y: parseFloat(circle.getAttribute('cy') || '0'),
    }));

    const firstCallIndex = 0;
    const secondCallIndex = circles.length - 1;

    // Keep fireEvent: chart key resolution depends on explicit SVG coordinates.
    [firstCallIndex, secondCallIndex].forEach((index) => {
      fireEvent.click(circles[index], {
        clientX: circlesCoords[index].x,
        clientY: circlesCoords[index].y,
      });
    });

    expect(onClickHandler).toHaveBeenCalledTimes(2);
    expect(onClickHandler.mock.calls[0][0]).toBe('G');
    expect(onClickHandler.mock.calls[1][0]).toBe('U');
  });

  test.concurrent('should not throw if onClickVennItem is not provided', async () => {
    const { container } = render(
      <Chart.Venn
        data={ChartOptions.venn.data}
        plotWidth={width}
        plotHeight={height}
        legendProps={{
          legendMap: ChartOptions.venn.legendMap,
        }}
        aria-label='Venn chart'
      />,
    );

    const circles = queryAllByAttribute('data-ui-name', container, 'Venn.Circle');
    expect(circles.length).toBe(Object.keys(ChartOptions.venn.legendMap).length);

    await userEvent.click(circles[0]);
  });

  describe('layout props', () => {
    const uniqIndex = Object.keys(ChartOptions.venn.legendMap).indexOf('U');
    // venn.js layout differs between runs by ~1e-6, so positions are compared to 0.01px.
    const round = (value: number) => Math.round(value * 100) / 100;

    const renderVenn = (
      props: Partial<Pick<VennChartProps, 'data' | 'legendProps' | 'minRadius' | 'orientation' | 'orientationOrder'>> = {},
    ) => {
      const { container, unmount } = render(
        <Chart.Venn
          data={ChartOptions.venn.data}
          plotWidth={width}
          plotHeight={height}
          legendProps={{ legendMap: ChartOptions.venn.legendMap }}
          aria-label='Venn chart'
          {...props}
        />,
      );
      const circles = queryAllByAttribute('data-ui-name', container, 'Venn.Circle').map((circle) => ({
        cx: round(Number(circle.getAttribute('cx'))),
        cy: round(Number(circle.getAttribute('cy'))),
        r: round(Number(circle.getAttribute('r'))),
      }));
      unmount();
      expect(circles.length, 'no Venn.Circle rendered').toBeGreaterThan(0);
      return circles;
    };

    test('Verify minRadius above the natural radius enlarges the small set', () => {
      const natural = renderVenn({ minRadius: 0 })[uniqIndex].r;
      const minRadius = Math.ceil(natural) + 20;

      const circles = renderVenn({ minRadius });

      expect(circles[uniqIndex].r).toBe(minRadius);
    });

    test('Verify minRadius below the natural radius keeps it', () => {
      const natural = renderVenn({ minRadius: 0 })[uniqIndex].r;

      const circles = renderVenn({ minRadius: natural - 1 });

      expect(natural).toBeGreaterThan(1);
      expect(circles[uniqIndex].r).toBe(natural);
    });

    test('Verify minRadius does not change large sets', () => {
      const natural = renderVenn({ minRadius: 0 });
      const smallSetRadius = natural[uniqIndex].r;

      const circles = renderVenn({ minRadius: Math.ceil(smallSetRadius) + 20 });

      circles.forEach((circle, index) => {
        if (index !== uniqIndex) expect(circle.r).toBe(natural[index].r);
      });
    });

    test('Verify set with zero size is not drawn even with minRadius', () => {
      const legendMap = { ...ChartOptions.venn.legendMap, Z: { label: 'Zero' } };

      const circles = renderVenn({
        data: { ...ChartOptions.venn.data, Z: 0 },
        legendProps: { legendMap },
        minRadius: 30,
      });

      expect(circles.length).toBe(Object.keys(ChartOptions.venn.legendMap).length);
    });

    test('Verify layout is stable for the same props', () => {
      expect(renderVenn()).toEqual(renderVenn());
    });

    test('Verify orientationOrder changes the layout', () => {
      const byDefault = renderVenn();

      const reversed = renderVenn({ orientationOrder: (c1, c2) => c1.radius - c2.radius });

      expect(reversed).not.toEqual(byDefault);
    });

    test('Verify orientation changes the layout', () => {
      const byDefault = renderVenn();

      const rotated = renderVenn({ orientation: Math.PI });

      expect(rotated).not.toEqual(byDefault);
    });
  });
});

describe('Chart.Cigarette', () => {
  beforeEach(cleanup);

  test.concurrent('should call percentFormatter and return correct formatted percent', async () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => (cb as any)());

    const percentFormatter = vi.fn((value: number) => value.toFixed(2));

    const { getByLabelText } = render(
      <Chart.Cigarette
        data={{
          Cats: 5,
          Capybaras: 11,
          Birds: 5,
        }}
        plotWidth={400}
        plotHeight={28}
        showPercentValueInTooltip={true}
        percentFormatter={percentFormatter}
        duration={200}
        aria-label='Cigarette chart'
      />,
    );

    const svg = getByLabelText('Chart');
    // Keep fireEvent: tooltip percent calculation depends on a precise SVG mouse position.
    fireEvent.mouseMove(svg, {
      clientX: 200,
      clientY: 14,
    });

    expect(percentFormatter).toHaveBeenNthCalledWith(1, (5 * 100) / 21);
    expect(percentFormatter).toHaveBeenNthCalledWith(2, (11 * 100) / 21);
    expect(percentFormatter).toHaveBeenNthCalledWith(3, (5 * 100) / 21);

    expect(percentFormatter).toHaveNthReturnedWith(1, '23.81');
    expect(percentFormatter).toHaveNthReturnedWith(2, '52.38');
    expect(percentFormatter).toHaveNthReturnedWith(3, '23.81');

    (window.requestAnimationFrame as any).mockRestore();
  });
});

describe('ChartLegend', () => {
  beforeEach(cleanup);
  afterEach(cleanup);

  test.concurrent('should support pattern, icon and info interactivity for shape=\'checkbox\'', async () => {
    const onChangeHandler = vi.fn();

    const legendItems = [{
      id: 'id1',
      label: `Line 1`,
      checked: true,
      color: `chart-palette-order`,
      additionalInfo: { label: 'Additional info' },
      icon: <Icon />,

    }];

    const { container } = render(
      <ChartLegend
        items={legendItems}
        onChangeVisibleItem={onChangeHandler}
        patterns
        aria-label='Area chart legend'
      />,
    );

    const user = userEvent.setup();

    const svg = container.querySelector('svg');
    expect(svg).not.toBe(null);
    await user.click(svg!);
    expect(onChangeHandler).toHaveBeenCalledTimes(1);

    const additionalInfo = container.querySelector('[class*="AdditionalLabel"]');
    expect(additionalInfo).not.toBeNull();
    await user.click(additionalInfo!);
    expect(onChangeHandler).toHaveBeenCalledTimes(2);

    const counter = container.querySelector('[data-ui-name="Video"]');
    expect(counter).not.toBeNull();
    await user.click(counter!);
    expect(onChangeHandler).toHaveBeenCalledTimes(3);
  });
});

describe('TextMeasurer', () => {
  test('should measure text and reuse the cached result for the same text and font size', () => {
    const measurer = new TextMeasurer();
    const appendSpy = vi.spyOn(document.body, 'appendChild');

    const first = measurer.measure('Capybara');
    const second = measurer.measure('Capybara');

    expect(second).toBe(first);
    expect(appendSpy).toHaveBeenCalledTimes(1);

    measurer.measure('Capybara', 16);
    expect(appendSpy).toHaveBeenCalledTimes(2);

    measurer.measure('Another label');
    expect(appendSpy).toHaveBeenCalledTimes(3);

    appendSpy.mockRestore();
  });

  test('should not leave the temporary svg node in the document', () => {
    const measurer = new TextMeasurer();
    const before = document.body.childElementCount;

    measurer.measure('Some tick label');

    expect(document.body.childElementCount).toBe(before);
  });
});

/**
 * `showDeltaPercentInTooltip` renders a third tooltip column with the percentage
 * change relative to the previous data point.
 *
 * The data below is shaped so that every branch of `getPercentDelta` is reachable
 * by hovering a specific bar (the chart is 500px wide and has 5 categories, so
 * each band is ~100px):
 *
 *   x=60  -> Point 0: no previous point, both deltas are `null`
 *   x=150 -> Point 1: `first` grows by 50%, `second` declines by 50%
 *   x=250 -> Point 2: both values unchanged -> delta `0`
 *   x=350 -> Point 3: `first` drops to 0 (a 100% decline), `second` grows by 20%
 *   x=440 -> Point 4: previous `first` is 0 -> `null`, `second` unchanged -> `0`
 *
 * The rendered text never carries a sign: it goes through `Math.abs`, and the direction
 * is expressed by the `trend` attribute and the DiffUp / DiffDown icon.
 */
describe('Chart tooltip percent delta', () => {
  const deltaData = [
    { category: 'Point 0', first: 100, second: 50 },
    { category: 'Point 1', first: 150, second: 25 },
    { category: 'Point 2', first: 150, second: 25 },
    { category: 'Point 3', first: 0, second: 30 },
    { category: 'Point 4', first: 75, second: 30 },
  ];

  let rafSpy: MockInstance<typeof window.requestAnimationFrame>;

  beforeEach(() => {
    cleanup();
    rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => (cb as any)());
  });

  afterEach(() => {
    rafSpy.mockRestore();
  });

  const hoverBarChart = (clientX: number, props: Record<string, unknown> = {}) => {
    const { container } = render(
      <Chart.Bar
        data={deltaData}
        groupKey='category'
        plotWidth={width}
        plotHeight={300}
        showDeltaPercentInTooltip
        showTooltip
        showTotalInTooltip={false}
        duration={0}
        aria-label='Bar chart'
        {...props}
      />,
    );

    const plot = container.querySelector('svg[data-ui-name="Plot"]');
    expect(plot).not.toBeNull();

    // Keep fireEvent: the hovered index is resolved from explicit SVG coordinates.
    fireEvent.mouseMove(plot!, { clientX, clientY: 150 });

    const tooltip = document.querySelector('[data-ui-name="Tooltip"]');
    expect(tooltip).not.toBeNull();

    return tooltip!;
  };

  const getTitle = (tooltip: Element) =>
    tooltip.querySelector('[data-ui-name="Tooltip.Title"]')?.textContent;

  const getChildrenWrapper = (tooltip: Element) =>
    tooltip.querySelector('[class*="STooltipChildrenWrapper"]')!;

  const getColumnsCount = (tooltip: Element) =>
    Array.from(getChildrenWrapper(tooltip).classList)
      .find((className) => className.includes('columnsCount'))
      ?.match(/columnsCount_(\d)/)?.[1];

  const getDeltas = (tooltip: Element) =>
    Array.from(tooltip.querySelectorAll('[class*="STooltipDeltaWrapper"]')).map((node) => ({
      trend: Array.from(node.classList)
        .find((className) => className.includes('_trend_'))
        ?.match(/_trend_(\w+?)_/)?.[1],
      text: node.textContent,
      icon: node.querySelector('svg')?.getAttribute('data-ui-name') ?? null,
    }));

  test('should not render delta cells for the first data point and fall back to two columns', () => {
    const tooltip = hoverBarChart(60);

    expect(getTitle(tooltip)).toBe('Point 0');
    expect(getColumnsCount(tooltip)).toBe('2');
    expect(getDeltas(tooltip)).toHaveLength(0);
  });

  /**
   * The percentage is rendered through `Math.abs`, so the direction is carried by the
   * trend and the icon alone and never by a minus sign in the text.
   */
  test('should render upward and downward deltas with the matching icon and no sign', () => {
    const tooltip = hoverBarChart(150);

    expect(getTitle(tooltip)).toBe('Point 1');
    expect(getColumnsCount(tooltip)).toBe('3');
    expect(getDeltas(tooltip)).toEqual([
      { trend: 'upward', text: '50%', icon: 'DiffUp' },
      { trend: 'downward', text: '50%', icon: 'DiffDown' },
    ]);
  });

  test('should not print a minus sign for a declining value', () => {
    const deltas = getDeltas(hoverBarChart(150));

    expect(deltas.map((delta) => delta.text)).not.toContain('-50%');
    deltas.forEach((delta) => expect(delta.text).not.toMatch(/^-/));
  });

  test('should render a 100% drop to zero as a downward delta without a sign', () => {
    const tooltip = hoverBarChart(350);

    expect(getTitle(tooltip)).toBe('Point 3');
    expect(getDeltas(tooltip)).toEqual([
      { trend: 'downward', text: '100%', icon: 'DiffDown' },
      { trend: 'upward', text: '20%', icon: 'DiffUp' },
    ]);
  });

  test('should mark an unchanged value as stable and render it without an icon', () => {
    const tooltip = hoverBarChart(250);
    const deltas = getDeltas(tooltip);

    expect(getTitle(tooltip)).toBe('Point 2');
    expect(deltas).toHaveLength(2);
    deltas.forEach((delta) => {
      expect(delta.trend).toBe('stable');
      expect(delta.icon).toBeNull();
    });
  });

  test('should not render delta cells at all when showDeltaPercentInTooltip is off', () => {
    const tooltip = hoverBarChart(150, { showDeltaPercentInTooltip: false });

    expect(getColumnsCount(tooltip)).toBe('2');
    expect(getDeltas(tooltip)).toHaveLength(0);
  });

  /**
   * A stable delta keeps the percent sign: `renderTooltipPercentDelta` gates the label
   * on the trend rather than on the value, so a delta of `0` cannot short-circuit into
   * a bare number.
   */
  test('should render a stable delta as "0%"', () => {
    const tooltip = hoverBarChart(250);

    expect(getDeltas(tooltip).map((delta) => delta.text)).toEqual(['0%', '0%']);
  });

  /**
   * A single resolvable delta switches the grid to three columns, and a series whose
   * delta is `null` still has to fill its third cell — `renderTooltipPercentDelta`
   * emits an empty wrapper for the `unknown` trend. At Point 4 the previous `first`
   * value is 0 -> delta `null`, while `second` is unchanged -> delta `0`, which is the
   * mixed row that would otherwise leave a hole and shift the grid.
   */
  test('should keep every row aligned when only some series have a delta', () => {
    const tooltip = hoverBarChart(440);

    expect(getTitle(tooltip)).toBe('Point 4');
    expect(getColumnsCount(tooltip)).toBe('3');
    // 2 series x 3 columns
    expect(getChildrenWrapper(tooltip).children).toHaveLength(6);
  });
});

/**
 * Without a custom `tooltipValueFormatter` the chart falls back to
 * `AbstractChart.defaultTooltipFormatter`.
 */
describe('Chart tooltip default formatting', () => {
  const formatData = [
    { time: new Date('2024-01-01T00:00:00Z'), integer: 10, fractional: 1234.5678 },
    { time: new Date('2024-03-15T00:00:00Z'), integer: 20, fractional: 0.049 },
    { time: new Date('2024-07-04T00:00:00Z'), integer: 30, fractional: 99.95 },
  ];

  let rafSpy: MockInstance<typeof window.requestAnimationFrame>;

  beforeEach(() => {
    cleanup();
    rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => (cb as any)());
  });

  afterEach(() => {
    rafSpy.mockRestore();
  });

  const hoverLineChart = (props: Record<string, unknown> = {}) => {
    const { container } = render(
      <Chart.Line
        data={formatData}
        groupKey='time'
        plotWidth={width}
        plotHeight={300}
        showTooltip
        showTotalInTooltip={false}
        duration={0}
        aria-label='Line chart'
        {...props}
      />,
    );

    const plot = container.querySelector('svg[data-ui-name="Plot"]');
    // Keep fireEvent: the hovered index is resolved from explicit SVG coordinates.
    fireEvent.mouseMove(plot!, { clientX: 250, clientY: 150 });

    const tooltip = document.querySelector('[data-ui-name="Tooltip"]');
    expect(tooltip).not.toBeNull();

    return tooltip!;
  };

  const getTitle = (tooltip: Element) =>
    tooltip.querySelector('[data-ui-name="Tooltip.Title"]')?.textContent;

  const getValues = (tooltip: Element) =>
    Array.from(tooltip.querySelectorAll('[data-ui-name="Text"]')).map((node) => node.textContent);

  /**
   * The default date format spells out both the weekday and the month, and carries no
   * time, in whatever locale is asked for.
   */
  test.each([
    ['en', 'Friday, March 15, 2024'],
    ['de', 'Freitag, 15. März 2024'],
    ['ja', '2024年3月15日金曜日'],
  ])('should format a Date group key through Intl for locale %s', (locale, expected) => {
    expect(getTitle(hoverLineChart({ locale }))).toBe(expected);
  });

  test('should print the month name in full rather than a numeric date', () => {
    const title = getTitle(hoverLineChart());

    expect(title).toContain('March');
    // A numeric date such as 3/15/2024 would mean the long format was dropped.
    expect(title).not.toMatch(/\d+\/\d+\/\d+/);
  });

  test('should drop the time from the date', () => {
    expect(getTitle(hoverLineChart())).not.toMatch(/\d{1,2}:\d{2}/);
  });

  test('should print the full weekday name in the date', () => {
    const expected = new Intl.DateTimeFormat('en', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date('2024-03-15T00:00:00Z'));

    expect(expected).toBe('Friday, March 15, 2024');
    expect(getTitle(hoverLineChart())).toBe(expected);
  });

  /**
   * The weekday is abbreviated in neither the name nor the punctuation: "Fri" or "Fri."
   * would mean `weekday: 'short'` slipped into the options.
   */
  test('should spell the weekday out rather than abbreviate it', () => {
    const title = getTitle(hoverLineChart());

    expect(title).toMatch(/^Friday, /);
    expect(title).not.toMatch(/\bFri\b\.?/);
  });

  /**
   * `locale` is documented as defaulting to `en`, and that default has to hold
   * independently of the locale the host machine happens to run under — passing
   * `undefined` straight to `Intl` would silently follow the system instead.
   */
  test('should fall back to en rather than to the runtime locale', () => {
    expect(getTitle(hoverLineChart())).toBe('Friday, March 15, 2024');
  });

  test('should take the locale from the i18n context when no prop is given', () => {
    const { container } = render(
      <I18nProvider value='de'>
        <Chart.Line
          data={formatData}
          groupKey='time'
          plotWidth={width}
          plotHeight={300}
          showTooltip
          showTotalInTooltip={false}
          duration={0}
          aria-label='Line chart'
        />
      </I18nProvider>,
    );

    const plot = container.querySelector('svg[data-ui-name="Plot"]');
    // Keep fireEvent: the hovered index is resolved from explicit SVG coordinates.
    fireEvent.mouseMove(plot!, { clientX: 250, clientY: 150 });

    const tooltip = document.querySelector('[data-ui-name="Tooltip"]');
    expect(getTitle(tooltip!)).toBe('Freitag, 15. März 2024');
  });

  test('should render integers as is and round fractional values to one decimal', () => {
    expect(getValues(hoverLineChart())).toEqual(['20', '0.0']);
  });

  /**
   * The hovered point is the middle one, so only its values matter.
   */
  const hoverValues = (first: number, second: number) =>
    getValues(
      hoverLineChart({
        data: [
          { time: new Date('2024-01-01T00:00:00Z'), first: 0, second: 0 },
          { time: new Date('2024-03-15T00:00:00Z'), first, second },
          { time: new Date('2024-07-04T00:00:00Z'), first: 5, second: 5 },
        ],
      }),
    );

  test('should round to one decimal place rather than truncate', () => {
    // 7.899934 only reaches 7.9 by rounding; truncating would leave 7.8.
    expect(hoverValues(1.739139, 7.899934)).toEqual(['1.7', '7.9']);
  });

  test('should round negative values away from zero the same way', () => {
    expect(hoverValues(-1.739139, -7.899934)).toEqual(['-1.7', '-7.9']);
  });

  /**
   * `Intl.NumberFormat` groups thousands by default, so the rounded value keeps the
   * locale's group separator rather than being printed as a bare number.
   */
  test('should round a value that carries more digits than the axis shows', () => {
    expect(hoverValues(1234.5678, 0.96)).toEqual(['1,234.6', '1.0']);
  });

  test.each([
    ['en', '1,234.6'],
    ['de', '1.234,6'],
  ])('should group the thousands the way locale %s does', (locale, expected) => {
    const values = getValues(
      hoverLineChart({
        locale,
        data: [
          { time: new Date('2024-01-01T00:00:00Z'), first: 0 },
          { time: new Date('2024-03-15T00:00:00Z'), first: 1234.5678 },
          { time: new Date('2024-07-04T00:00:00Z'), first: 5 },
        ],
      }),
    );

    expect(values).toEqual([expected]);
  });

  test('should format a numeric group key in the title as well', () => {
    const tooltip = hoverLineChart({
      groupKey: 'step',
      data: [
        { step: 0, first: 1 },
        { step: 2.56, first: 2 },
        { step: 5, first: 3 },
      ],
    });

    expect(getTitle(tooltip)).toBe('2.6');
  });

  test('should let tooltipValueFormatter override the built-in formatting', () => {
    const tooltipValueFormatter = vi.fn(() => 'formatted');

    expect(getValues(hoverLineChart({ tooltipValueFormatter }))).toEqual([
      'formatted',
      'formatted',
    ]);
    expect(tooltipValueFormatter).toHaveBeenCalled();
  });

  /**
   * The title and the values are formatted by two separate props. Each one has to stay
   * out of the other's way, otherwise a formatter written for numbers ends up rendering
   * the `Date` group key, which is how a date formatter silently turns every value into
   * "January 1, 1970".
   */
  test('should let tooltipTitleFormatter override the title', () => {
    const tooltipTitleFormatter = vi.fn(() => 'custom title');
    const tooltip = hoverLineChart({ tooltipTitleFormatter });

    expect(getTitle(tooltip)).toBe('custom title');
    expect(tooltipTitleFormatter).toHaveBeenCalledWith(new Date('2024-03-15T00:00:00Z'));
  });

  test('should hand tooltipTitleFormatter the raw group key, not the formatted date', () => {
    const received: unknown[] = [];
    hoverLineChart({
      tooltipTitleFormatter: (value: unknown) => {
        received.push(value);
        return 'x';
      },
    });

    expect(received[0]).toBeInstanceOf(Date);
  });

  test('should drop the weekday when the title formatter asks for a shorter date', () => {
    const tooltipTitleFormatter = (value: unknown) =>
      new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric' }).format(
        value as Date,
      );

    expect(getTitle(hoverLineChart({ tooltipTitleFormatter }))).toBe('March 15, 2024');
  });

  test('should not let tooltipTitleFormatter touch the series values', () => {
    const tooltip = hoverLineChart({ tooltipTitleFormatter: () => 'custom title' });

    expect(getTitle(tooltip)).toBe('custom title');
    expect(getValues(tooltip)).toEqual(['20', '0.0']);
  });

  test('should not let tooltipValueFormatter touch the title', () => {
    const tooltip = hoverLineChart({ tooltipValueFormatter: () => 'formatted' });

    expect(getTitle(tooltip)).toBe('Friday, March 15, 2024');
  });

  test('should keep the built-in title when no title formatter is given', () => {
    expect(getTitle(hoverLineChart())).toBe('Friday, March 15, 2024');
  });

  test('should run the total line through the value formatter', () => {
    const tooltip = hoverLineChart({ showTotalInTooltip: true });

    // 20 + 0.049 = 20.049 -> rounded to one decimal place.
    expect(getValues(tooltip)).toContain('20.0');
  });
});

/**
 * The one decimal place default has to hold for every chart that renders a tooltip, not
 * only for the ones built on `AbstractChart.getTooltipChildren`. Each chart type below
 * owns its `renderTooltip`, so each needs its own guard against the formatter being
 * dropped from it.
 */
describe('Chart tooltip numeric formatting across chart types', () => {
  let rafSpy: MockInstance<typeof window.requestAnimationFrame>;

  beforeEach(() => {
    cleanup();
    rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => (cb as any)());
  });

  afterEach(() => {
    rafSpy.mockRestore();
  });

  const hoverFirstShape = (chart: React.ReactElement, selector: string) => {
    const { container } = render(chart);

    const shape = container.querySelector(selector);
    expect(shape, `nothing matched "${selector}"`).not.toBeNull();

    // Keep fireEvent: these tooltips open on a raw svg mouse event, and the shapes are
    // overlapped, so userEvent's actionability checks would reject the hover.
    fireEvent.mouseMove(shape!);
    fireEvent.mouseEnter(shape!);

    return container;
  };

  test('should round the Donut tooltip value to one decimal place', () => {
    hoverFirstShape(
      <Chart.Donut
        data={{ a: 1234.5678, b: 7.899934 }}
        plotWidth={400}
        plotHeight={300}
        showTooltip
        duration={0}
        aria-label='Donut chart'
      />,
      'svg path',
    );

    const tooltip = document.querySelector('[data-ui-name="Donut.Tooltip"]');
    expect(tooltip?.textContent).toContain('1,234.6');
    expect(tooltip?.textContent).not.toContain('1234.5678');
  });

  test('should round the ScatterPlot tooltip values to one decimal place', () => {
    hoverFirstShape(
      <Chart.ScatterPlot
        data={[{ x: 1.739139, y: 7.899934 }]}
        groupKey='x'
        plotWidth={400}
        plotHeight={300}
        showTooltip
        duration={0}
        aria-label='Scatter plot'
      />,
      'svg circle',
    );

    const text = Array.from(document.querySelectorAll('[data-ui-name="ScatterPlot.Tooltip"]'))
      .map((node) => node.textContent)
      .join(' ');

    expect(text).toContain('1.7');
    expect(text).toContain('7.9');
    expect(text).not.toContain('1.739139');
    expect(text).not.toContain('7.899934');
  });
});

/**
 * The tooltip dot is drawn in the series colour on an inverted (dark) tooltip.
 * `chart-palette-order-1` is itself a dark neutral, so the only thing separating it
 * from the tooltip background is the 1px ring drawn by
 * `box-shadow: 0 0 0 1px oklch(from var(--color) calc(l + var(--lightness)) c h)`.
 * That is why `chart-palette-order-1` gets a stronger lightness offset than the rest.
 */
describe('Tooltip.Dot ring lightness', () => {
  const dotData = [
    { x: 0, y: 2 },
    { x: 1, y: 5 },
    { x: 2, y: 3 },
    { x: 3, y: 7 },
  ];

  let rafSpy: MockInstance<typeof window.requestAnimationFrame>;

  beforeEach(() => {
    cleanup();
    rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => (cb as any)());
  });

  afterEach(() => {
    rafSpy.mockRestore();
  });

  /**
   * The dot has to be read from inside a rendered Tooltip: `TooltipDotRenderContext`
   * only resets its colour index when a Tooltip provides it, so a standalone
   * `Tooltip.Dot` would inherit whatever index previous renders left behind.
   */
  const hoverAndReadDots = (ui: React.ReactElement) => {
    const { container } = render(ui);

    // Keep fireEvent: the hovered index is resolved from explicit SVG coordinates.
    fireEvent.mouseMove(container.querySelector('svg[data-ui-name="Plot"]')!, {
      clientX: 200,
      clientY: 100,
    });

    const circles = document.querySelectorAll('[class*="SDotCircle"]');
    expect(circles.length).toBeGreaterThan(0);

    // sstyled passes `color` and `lightness` down as generated custom properties.
    return Array.from(circles).map((circle) => {
      const style = circle.getAttribute('style') ?? '';

      return {
        color: style.match(/--color_\w+:\s*([^;]+)/)?.[1]?.trim(),
        lightness: style.match(/--lightness_\w+:\s*([^;]+)/)?.[1]?.trim(),
      };
    });
  };

  const hoverAndReadDot = (ui: React.ReactElement) => hoverAndReadDots(ui)[0];

  const readHighLevelDot = () =>
    hoverAndReadDot(
      <Chart.Line
        data={dotData}
        groupKey='x'
        plotWidth={400}
        plotHeight={200}
        showTooltip
        duration={0}
        aria-label='Line chart'
      />,
    );

  const readLowLevelDot = () => {
    const xScale = scaleLinear().range([40, 360]).domain([0, 3]);
    const yScale = scaleLinear().range([160, 40]).domain([0, 10]);

    return hoverAndReadDot(
      <Plot data={dotData} scale={[xScale, yScale]} width={400} height={200}>
        <HoverLine.Tooltip x='x' wMin={100}>
          {({ xIndex }: any) => ({
            children: xIndex !== null
              ? <HoverLine.Tooltip.Dot mr={4}>Line</HoverLine.Tooltip.Dot>
              : <></>,
          })}
        </HoverLine.Tooltip>
      </Plot>,
    );
  };

  test('should paint both the high and the low level dot in chart-palette-order-1', () => {
    expect(readHighLevelDot().color).toContain('chart-palette-order-1');
    cleanup();
    expect(readLowLevelDot().color).toContain('chart-palette-order-1');
  });

  test('should use the stronger ring when the chart passes the colour explicitly', () => {
    expect(readHighLevelDot().lightness).toBe('0.35');
  });

  /**
   * Only `chart-palette-order-1` needs the stronger offset. Every other palette colour
   * is light enough against the inverted tooltip to read with the default one.
   */
  test('should use the default ring for every colour but chart-palette-order-1', () => {
    const dots = hoverAndReadDots(
      <Chart.Line
        data={dotData.map((d) => ({ ...d, second: d.y * 2 }))}
        groupKey='x'
        plotWidth={400}
        plotHeight={200}
        showTooltip
        duration={0}
        aria-label='Line chart'
      />,
    );

    expect(dots).toHaveLength(2);
    expect(dots[0]).toMatchObject({ lightness: '0.35' });
    expect(dots[1].color).toContain('chart-palette-order-2');
    expect(dots[1].lightness).toBe('0.15');
  });

  /**
   * The ring offset has to follow the colour the dot is painted with, not the `color`
   * prop: `chart-palette-order-1` is a dark neutral that matches the inverted tooltip
   * background, so the 1px ring is the only thing separating the two. Looking the offset
   * up by the prop alone would drop a low-level `<Tooltip.Dot>` (which falls back to that
   * very colour) to the weaker 0.15 and make it disappear.
   */
  test('should ring the implicit colour exactly like the explicit one', () => {
    const lowLevel = readLowLevelDot();
    cleanup();
    const highLevel = readHighLevelDot();

    expect(lowLevel.lightness).toBe('0.35');
    expect(lowLevel.lightness).toBe(highLevel.lightness);
  });
});
