import { GOOD, BAD, INSIGHTFUL, HIGHLIGHT_DOT, DATA_TYPE, POTENTIAL, FORECAST } from './AbstractChart/AbstractChart.type';
import { AreaChart } from './AreaChart';
import { BarChart } from './BarChart';
import { BubbleChart } from './BubbleChart';
import { CigaretteChart } from './CigaretteChart';
import { CompactHorizontalBarChart } from './CompactHorizontalBarChart';
import { DonutChart } from './Donut/DonutChart';
import { ScoreDonutChart } from './Donut/ScoreDonutChart';
import { HistogramChart } from './HistogramChart';
import { LineChart } from './LineChart';
import { RadarChart } from './RadarChart';
import { ScatterPlotChart } from './ScatterPlotChart';
import { ScoreBarChart } from './ScoreBar/ScoreBarChart';
import { VennChart } from './VennChart';

export default {
  Line: LineChart,
  Bar: BarChart,
  Histogram: HistogramChart,
  ScatterPlot: ScatterPlotChart,
  Area: AreaChart,
  Bubble: BubbleChart,
  Donut: DonutChart,
  ScoreDonut: ScoreDonutChart,
  Venn: VennChart,
  Radar: RadarChart,
  Cigarette: CigaretteChart,
  /**
   * @deprecated. Use ScoreBar instead.
   */
  CompactHorizontalBar: CompactHorizontalBarChart,
  ScoreBar: ScoreBarChart,
};

export {
  GOOD,
  BAD,
  INSIGHTFUL,
  HIGHLIGHT_DOT,
  DATA_TYPE,
  FORECAST,
  POTENTIAL,
};
